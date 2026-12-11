import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Criptomoneda } from '../types/cripto';
import { obtenerCriptomonedas } from '../services/criptoService';
import { useFavoritosStore } from '../store/favoritosStore';
import { formatearPrecio } from '../utils/formatearPrecio';

function Detalle() {
  const { id } = useParams<{ id: string }>();
  const esFavorito = useFavoritosStore((state) =>
  state.favoritos.includes(id ?? '')
  );

  const alternarFavorito = useFavoritosStore(
    (state) => state.alternarFavorito
  );

  const [cripto, setCripto] = useState<Criptomoneda | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function cargarDetalle() {
      try {
        const datos = await obtenerCriptomonedas('usd');
        const encontrada = datos.find((moneda) => moneda.id === id);

        setCripto(encontrada ?? null);
        } catch {
            setError(true);
        } finally {
         setCargando(false);
        }
    }

    cargarDetalle();
  }, [id]);

  if (cargando) {
    return <p>Cargando información...</p>;
  }

  if (error) {
    return (
        <section>
        <h2>No se pudo consultar la información</h2>
        <p>Ocurrió un problema al conectar con el servicio. Intenta nuevamente más tarde.</p>
        <Link to="/">Volver al inicio</Link>
        </section>
    );
  }

  if (!cripto) {
    return (
      <section>
        <h2>Criptomoneda no encontrada</h2>
        <Link to="/">Volver al inicio</Link>
      </section>
    );
  }

  return (
    <section className="detalle-cripto">
      <img
        src={cripto.imagen}
        alt={`Imagen de ${cripto.nombre}`}
        width="120"
      />

      <h2>{cripto.nombre} ({cripto.simbolo})</h2>

      <h3>
        {formatearPrecio(cripto.precio, 'usd')}
      </h3>

      <p>{cripto.descripcion}</p>
      <button
        type="button"
        onClick={() => alternarFavorito(cripto.id)}
        aria-pressed={esFavorito}
      >
        {esFavorito ? '★ Quitar de favoritos' : '☆ Agregar a favoritos'}
      </button>

      <Link to="/">Volver al inicio</Link>
    </section>
  );
}

export default Detalle;