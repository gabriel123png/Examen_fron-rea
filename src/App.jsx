
import { Routes, Route } from 'react-router-dom';

// Layout general (estructura estática de la página)

import SectionCompras from './sections/sectionConpraas.jsx';

// Páginas (vistas que se cargan dentro de los Outlet)
import inicio from './pages/inicio.jsx';
import ProductosFetch from './pages/productoFetch.jsx';
import ProductosAxios from './pages/Productosaxios.jsx';
import Carrito from './pages/Carrito.jsx';
import Resumen from './pages/Resumen.jsx';


function App() {
  return (
    <Routes>
      {/* Ruta padre: el Layout siempre se ve; su Outlet cambia */}
      <Route path="/" element={<Layout />}>
        {/* index = lo que se muestra en "/" exactamente */}
        <Route index element={<inicio />} />

        {/* ---------- SECTION 1: CATÁLOGO ---------- */}
        <Route path="catalogo" element={<SectionCatalogo />}>
          <Route index element={<ProductosFetch />} />
          <Route path="axios" element={<sectionConpraas />} />
        </Route>

        {/* ---------- SECTION 2: COMPRAS ---------- */}
        <Route path="compras" element={<sectionConpraas />}>
          <Route index element={<Carrito />} />
          <Route path="resumen" element={<Resumen />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
