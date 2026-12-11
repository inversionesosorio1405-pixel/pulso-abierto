
import { describe, it, expect, vi, afterEach } from 'vitest';
import { obtenerCriptomonedas } from '../services/criptoService';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Servicio de criptomonedas', () => {
  it('debe obtener y transformar los datos correctamente', async () => {
    const respuesta = {
      ok: true,
      json: async () => ({
        bitcoin: { usd: 60000 },
        ethereum: { usd: 3000 },
        solana: { usd: 150 },
      }),
    } as Response;

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuesta));

    const datos = await obtenerCriptomonedas('usd');

    expect(datos).toHaveLength(3);
    expect(datos[0].nombre).toBe('Bitcoin');
    expect(datos[0].precio).toBe(60000);
    expect(datos[1].nombre).toBe('Ethereum');
    expect(datos[2].nombre).toBe('Solana');
  });

  it('debe generar un error cuando la respuesta HTTP no es correcta', async () => {
    const respuesta = {
      ok: false,
      json: async () => ({}),
    } as Response;

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuesta));

    await expect(
      obtenerCriptomonedas('usd'),
    ).rejects.toThrow('No se pudieron obtener los precios.');
  });
});
