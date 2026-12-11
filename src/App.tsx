import { Routes, Route } from 'react-router-dom';
import Inicio from './pages/inicio';
import Detalle from './pages/Detalle';
import NoEncontrado from './pages/NoEncontrado';

function App() {
  return (
    <>
      <header>
        <h1>Pulso Abierto</h1>
        <p>
          Consulta información pública del mercado de criptomonedas.
        </p>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
           <Route path="/criptomonedas/:id" element={<Detalle />} />
           <Route path="*" element={<NoEncontrado />} />
        </Routes>
      </main>

      <footer>
        <p>Fuente de datos: CoinGecko API.</p>
        <p>Proyecto académico: Pulso Abierto.</p>
      </footer>
    </>
  );
}

export default App;