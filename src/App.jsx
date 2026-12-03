
import { Routes, Route } from 'react-router-dom';

// Layout general (estructura estática de la página)

import sectionConpraas from './sections/sectionConpraas.jsx';

// Páginas (vistas que se cargan dentro de los Outlet)
import inicio from './pages/inicio.jsx';
import ProductosFetch from './pages/productoFetch.jsx';
import Productosaxios from './pages/Productosaxios.jsx';
import Carrito from './pages/Carrito.jsx';
import Resumen from './pages/Resumen.jsx';


function App() {
  return (
    <Routes>
      {/* Ruta padre: el Layout siempre se ve; su Outlet cambia */}
      <Route path="/" element={<Layout />}>
        {/* index = lo que se muestra en "/" exactamente */}
        <Route inicio element={<inicio />} />

        {/* ---------- SECTION 1: CATÁLOGO ---------- */}
        <Route path="catalogo" element={<SectionCatalogo />}>
          <Route index element={<ProductosFetch />} />
          <Route path="axios" element={<Productosaxios />} />
        </Route>

        {/* ---------- SECTION 2: COMPRAS ---------- */}
        <Route path="compras" element={<sectionConpraas/>}>
          <Route index element={<Carrito />} />
          <Route path="resumen" element={<Resumen />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
