
import { Routes, Route } from 'react-router-dom';

import ProductosFetch from './pages/ProductosFetch.jsx';
import ProductosAxios from './pages/ProductosAxios.jsx';


function App() {
  return (
    <Routes>



      <Route index element={<ProductosFetch />} />
      <Route path="axios" element={<ProductosAxios />} />





    </Routes>
  );
}

export default App;
