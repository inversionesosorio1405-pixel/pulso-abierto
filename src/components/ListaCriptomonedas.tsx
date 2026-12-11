import type { Criptomoneda } from '../types/cripto';
import TarjetaCriptomoneda from './TarjetaCriptomoneda';

interface ListaCriptomonedasProps {
  criptomonedas: Criptomoneda[];
  moneda: string;
}

function ListaCriptomonedas({
  criptomonedas,
  moneda,
}: ListaCriptomonedasProps) {
  if (criptomonedas.length === 0) {
    return <p>No se encontraron criptomonedas.</p>;
  }

  return (
    <div className="tarjetas">
      {criptomonedas.map((cripto) => (
        <TarjetaCriptomoneda
          key={cripto.id}
          cripto={cripto}
          moneda={moneda}
        />
      ))}
    </div>
  );
}

export default ListaCriptomonedas;