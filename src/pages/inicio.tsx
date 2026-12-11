import { useEffect, useState } from 'react';
import type { Criptomoneda } from '../types/cripto';
import { obtenerCriptomonedas } from '../services/criptoService';
import EstadoConsulta from '../components/EstadoConsulta';
import ListaCriptomonedas from '../components/ListaCriptomonedas';
import FormularioConsulta from '../components/FormularioConsulta';

function Inicio() {
  const [criptomonedas, setCriptomonedas] = useState<Criptomoneda[]>([]);
  const [moneda, setMoneda] = useState('usd');
  

  const [estado, setEstado] = useState<
    'inicial' | 'cargando' | 'resultado' | 'vacio' | 'error'
  >('cargando');

  const [mensaje, setMensaje] = useState('Cargando precios...');
  const [intento, setIntento] = useState(0);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
        const controlador = new AbortController();
        let tiempoAgotado = false;

        const temporizador = window.setTimeout(() => {
            tiempoAgotado = true;
            controlador.abort();
        }, 15000);

        async function cargarPrecios() {
            try {
            setEstado('cargando');
            setMensaje('Consultando precios de criptomonedas...');

            const datos = await obtenerCriptomonedas(
                moneda,
                controlador.signal,
            );

            setCriptomonedas(datos);
            setEstado(datos.length > 0 ? 'resultado' : 'vacio');
            setMensaje(
                datos.length > 0
                ? 'Precios actualizados correctamente.'
                : 'No se encontraron criptomonedas.',
            );
            } catch {
            if (controlador.signal.aborted && !tiempoAgotado) {
                return;
            }

            setEstado('error');
            setMensaje(
                tiempoAgotado
                ? 'La consulta tardó demasiado. Intenta nuevamente.'
                : 'No fue posible consultar los precios. Intenta nuevamente.',
            );
            } finally {
            window.clearTimeout(temporizador);
            }
        }

        cargarPrecios();

        return () => {
            window.clearTimeout(temporizador);
            controlador.abort();
        };
    }, [moneda, intento]);

  function manejarConsulta(texto: string, nuevaMoneda: string) {
     setBusqueda(texto);
     setMoneda(nuevaMoneda);
  }

  
  const criptomonedasFiltradas = criptomonedas.filter((cripto) =>
  cripto.nombre.toLowerCase().includes(busqueda.toLowerCase()),
  );

  return (
    <>
      <section>
        <h2>Mercado de criptomonedas</h2>
        <p>Consulta los precios actuales de Bitcoin, Ethereum y Solana.</p>
      </section>

      <section>
        <FormularioConsulta
            onConsultar={manejarConsulta}
            cargando={estado === 'cargando'}
        />
      </section>

      <section>
        <EstadoConsulta
          estado={estado}
          mensaje={mensaje}
          onReintentar={() => setIntento((anterior) => anterior + 1)}
        />

        {estado === 'resultado' && (
          <ListaCriptomonedas
            criptomonedas={criptomonedasFiltradas}
            moneda={moneda}
          />
        )}
      </section>
    </>
  );
}

export default Inicio;