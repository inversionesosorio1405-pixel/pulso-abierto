
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Inicio from '../pages/inicio';
import { obtenerCriptomonedas } from '../services/criptoService';

vi.mock('../services/criptoService', () => ({
  obtenerCriptomonedas: vi.fn(),
}));

describe('Página de inicio', () => {
  it('debe mostrar las criptomonedas cuando la consulta es exitosa', async () => {
    vi.mocked(obtenerCriptomonedas).mockResolvedValue([
      {
        id: 'bitcoin',
        nombre: 'Bitcoin',
        simbolo: 'BTC',
        precio: 60000,
        imagen: 'bitcoin.png',
        descripcion: 'Moneda digital.',
      },
      {
        id: 'ethereum',
        nombre: 'Ethereum',
        simbolo: 'ETH',
        precio: 3000,
        imagen: 'ethereum.png',
        descripcion: 'Plataforma blockchain.',
      },
      {
        id: 'solana',
        nombre: 'Solana',
        simbolo: 'SOL',
        precio: 150,
        imagen: 'solana.png',
        descripcion: 'Blockchain rápida.',
      },
    ]);

    render(
      <MemoryRouter>
        <Inicio />
      </MemoryRouter>,
    );

    expect(screen.getByText('Consultando precios de criptomonedas...')).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: /Bitcoin/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Ethereum/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Solana/ })).toBeInTheDocument();
  });

  it('debe mostrar un error y permitir reintentar la consulta', async () => {
    vi.mocked(obtenerCriptomonedas).mockRejectedValue(
      new Error('Error de conexión'),
    );

    render(
      <MemoryRouter>
        <Inicio />
      </MemoryRouter>,
    );

    expect(
      await screen.findByText(/No fue posible consultar los precios/),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: /Reintentar consulta/i }),
    ).toBeInTheDocument();
  });
});

