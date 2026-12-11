
import { Link } from 'react-router-dom';
import type { Criptomoneda } from '../types/cripto';
import { useFavoritosStore } from '../store/favoritosStore';
import { formatearPrecio } from '../utils/formatearPrecio';

interface TarjetaCriptomonedaProps {
  cripto: Criptomoneda;
  moneda: string;
}

function TarjetaCriptomoneda({
  cripto,
  moneda,
}: TarjetaCriptomonedaProps) {
  const esFavorito = useFavoritosStore((state) =>
    state.favoritos.includes(cripto.id)
  );

  const alternarFavorito = useFavoritosStore(
    (state) => state.alternarFavorito
  );

  const precioFormateado = formatearPrecio(cripto.precio, moneda);

  return (
    <article className="tarjeta">
      <h3>{cripto.nombre} ({cripto.simbolo})</h3>

      <p className="precio">{precioFormateado}</p>

      <button
        type="button"
        onClick={() => alternarFavorito(cripto.id)}
        aria-pressed={esFavorito}
      >
        {esFavorito ? '★ Quitar de favoritos' : '☆ Agregar a favoritos'}
      </button>

      <p>
        <Link to={`/criptomonedas/${cripto.id}`}>
          Ver detalle
        </Link>
      </p>
    </article>
  );
}

export default TarjetaCriptomoneda;
