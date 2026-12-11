
import type { Criptomoneda } from '../types/cripto';

interface RespuestaCoinGecko {
  bitcoin: { [moneda: string]: number };
  ethereum: { [moneda: string]: number };
  solana: { [moneda: string]: number };
}

const API_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=';

export async function obtenerCriptomonedas(
  moneda: string,
  signal?: AbortSignal,
): Promise<Criptomoneda[]> {
  const respuesta = await fetch(`${API_URL}${moneda}`, {
    signal,
  });

  if (!respuesta.ok) {
    throw new Error('No se pudieron obtener los precios.');
  }

  const datos: RespuestaCoinGecko = await respuesta.json();

  return [
    {
      id: 'bitcoin',
      nombre: 'Bitcoin',
      simbolo: 'BTC',
      precio: datos.bitcoin[moneda],
      imagen: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
      descripcion: 'Bitcoin es una moneda digital descentralizada que permite realizar pagos sin intermediarios.',
    },
    {
      id: 'ethereum',
      nombre: 'Ethereum',
      simbolo: 'ETH',
      precio: datos.ethereum[moneda],
      imagen: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
      descripcion: 'Ethereum es una plataforma blockchain que permite crear aplicaciones y contratos inteligentes.',
    },
    {
      id: 'solana',
      nombre: 'Solana',
      simbolo: 'SOL',
      precio: datos.solana[moneda],
      imagen: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
      descripcion: 'Solana es una blockchain diseñada para realizar transacciones rápidas y de bajo costo.',
    },
  ];
}
