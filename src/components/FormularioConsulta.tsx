import { useState, type FormEvent } from 'react';
import { z } from 'zod';

const esquemaConsulta = z.object({
  texto: z.string().trim().min(3, 'Escribe al menos 3 caracteres.'),
  moneda: z.enum(['usd', 'eur', 'clp']),
});

interface FormularioConsultaProps {
  onConsultar: (texto: string, moneda: string) => void;
  cargando: boolean;
}

function FormularioConsulta({
  onConsultar,
  cargando,
}: FormularioConsultaProps) {
  const [texto, setTexto] = useState('');
  const [moneda, setMoneda] = useState('usd');
  const [errorTexto, setErrorTexto] = useState('');
  const [errorMoneda, setErrorMoneda] = useState('');

  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const resultado = esquemaConsulta.safeParse({
      texto,
      moneda,
    });

    if (!resultado.success) {
      const problemaTexto = resultado.error.issues.find(
        (error) => error.path[0] === 'texto',
      );

      const problemaMoneda = resultado.error.issues.find(
        (error) => error.path[0] === 'moneda',
      );

      setErrorTexto(problemaTexto?.message ?? '');
      setErrorMoneda(problemaMoneda?.message ?? '');

      return;
    }

    setErrorTexto('');
    setErrorMoneda('');

    onConsultar(resultado.data.texto, resultado.data.moneda);
  }

 return (
  <form onSubmit={manejarEnvio} noValidate className="formulario-consulta">
    <div className="campo-formulario">
      <label htmlFor="busqueda">Buscar criptomoneda:</label>

      <input
        id="busqueda"
        type="text"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        placeholder="Ejemplo: Bitcoin"
        aria-describedby="error-busqueda"
      />

      {errorTexto && (
        <p id="error-busqueda" className="mensaje-error" role="alert">
          {errorTexto}
        </p>
      )}
    </div>

    <div className="campo-formulario">
      <label htmlFor="moneda">Moneda de consulta:</label>

      <select
        id="moneda"
        value={moneda}
        onChange={(evento) => setMoneda(evento.target.value)}
      >
        <option value="usd">Dólar estadounidense (USD)</option>
        <option value="eur">Euro (EUR)</option>
        <option value="clp">Peso chileno (CLP)</option>
      </select>

      {errorMoneda && (
        <p className="mensaje-error" role="alert">
          {errorMoneda}
        </p>
      )}
    </div>

    <button type="submit" disabled={cargando}>
      {cargando ? 'Consultando...' : 'Consultar precios'}
    </button>
  </form>
);
}

export default FormularioConsulta;