
interface EstadoConsultaProps {
  estado: 'inicial' | 'cargando' | 'resultado' | 'vacio' | 'error';
  mensaje: string;
  onReintentar: () => void;
}

function EstadoConsulta({
  estado,
  mensaje,
  onReintentar,
}: EstadoConsultaProps) {
  return (
    <div role="status" aria-live="polite">
      <p>{mensaje}</p>

      {estado === 'error' && (
        <button type="button" onClick={onReintentar}>
          Reintentar consulta
        </button>
      )}
    </div>
  );
}

export default EstadoConsulta;
