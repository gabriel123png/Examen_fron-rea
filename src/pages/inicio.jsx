import { useNavigate } from 'react-router-dom';

import heroImg from '../assets/hero.png';

function Inicio() {
  const navigate = useNavigate();

  return (
    <div className="inicio">
      <h2 className="inicio__titulo">Bienvenido a FRUITS valle</h2>
      <p className="inicio__texto">
        Explora los productos de nuestro mercado de barrio en Popayán, arma tu
        canasta con servicios externos y revisa el total antes de confirmar.
      </p>

      <div className="inicio__tarjetas">
        {/* Tarjeta de la sección Vitrina */}
        <article className="tarjeta-inicio">
          <img src={heroImg} alt="Vista previa de la vitrina de productos" />
          <h3>Vitrina</h3>
          <p>Productos con fetch (FakeStoreAPI) y con Axios (DummyJSON).</p>
          <button
            type="button"
            className="btn btn--primario"
            onClick={() => navigate('/catalogo')}
          >
            Ir a Vitrina
          </button>
        </article>

        {/* Tarjeta de la sección Mis compras */}
        <article className="tarjeta-inicio">
          <img src={heroImg} alt="Vista previa de la canasta y el pedido" />
          <h3>Mis compras</h3>
          <p>Canasta global con Zustand: agregar, sumar, restar y eliminar.</p>
          <button
            type="button"
            className="btn btn--secundario"
            onClick={() => navigate('/compras')}
          >
            Ir a Mi canasta
          </button>
        </article>
      </div>
    </div>
  );
}

export default Inicio;