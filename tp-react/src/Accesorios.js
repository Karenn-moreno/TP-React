import React, { useState } from 'react';
import './Accesorios.css';

export default function GaleriaAccesorios({ accesorios = [],cambiarPagina }) {
  const [destacado, setDestacado] = useState(null);

  return (
    <section className="galeria-contenedor">
      <header className="galeria-encabezado">
        <h2>Accesorios</h2>
        <p>Encuentra los complementos perfectos para tu dispositivo</p>
      </header>

      <div className="galeria-grid">
        {accesorios.slice(0, 4).map((item) => (
          <article
            key={item.id}
            className={`tarjeta ${destacado === item.id ? 'activa' : ''}`}
            onMouseEnter={() => setDestacado(item.id)}
            onMouseLeave={() => setDestacado(null)}
          >
            <div className="tarjeta-contenido">
              <div className="tarjeta-imagen">
                <img src={item.imagen} alt={item.nombre} />
              </div>
              <h3>{item.nombre}</h3>
              <p>{item.descripcion}</p>
              <div className="tarjeta-inferior">
                <span className="precio">{item.precio}</span>
                <div className="botones">
                  <button className="btn-ver" onClick={() => alert(`Ver: ${item.nombre}`)}>Ver</button>
                  <button className="btn-comprar" onClick={() => alert(`Añadido al carrito: ${item.nombre}`)}>Comprar</button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="galeria-footer">
        
         <button className="btn-volver" onClick={() => cambiarPagina('inicio')}>Volver a la página principal</button> 
      </div>
    </section>
  );
}
