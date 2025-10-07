import React, { useState } from 'react';
import './App.css';
import Detalle from './Detalle';
import Soporte from './Soporte';

function App() {

const [pagina, setPagina] = useState("inicio"); 
const [productoSeleccionado, setProductoSeleccionado] = useState(null); 
const [searchTerm, setSearchTerm]= useState('');
const articles =[
  {id:1, title: "iPhone",content:"El iPhone combina un diseño elegante con un potente rendimiento y una cámara avanzada para capturar cada momento con precisión."},
  {id:2, title:"MacBook", content:"La MacBook ofrece un rendimiento rápido, batería de larga duración y una pantalla Retina espectacular para trabajar o crear sin límites."},
  {id:3, title: "AirPods" , content: "Los AirPods brindan una experiencia de sonido envolvente y conexión inalámbrica fluida con todos tus dispositivos Apple."},
  {id:4, title: "Accesorios" , content: "Descubrí accesorios que complementan tu ecosistema Apple: fundas, cargadores, teclados y más."},
];

const filteredArticles = articles.filter(article => 
  article.title.toLocaleLowerCase().includes(searchTerm.toLowerCase() )|| 
article.content.toLowerCase().includes(searchTerm.toLowerCase())
);

// Función para abrir detalles
  const verDetalle = (producto) => {
    setProductoSeleccionado(producto);
    setPagina("detalle");
  };
  if (pagina === "detalle" && productoSeleccionado) {
  return <Detalle producto={productoSeleccionado} cambiarPagina={setPagina} />;
}
if (pagina === "soporte") {
  return <Soporte cambiarPagina={setPagina} />;
}
  return (
    <div className='contenedor'>
      <header >
        <img src="Imagenes/logoiPhone.png" alt="logo iphone"/>
      </header>
      <nav id='navbar'>
      <ul className='nav-links'>
        <li><a href="#">Home</a></li>
        <li><a href="#">Accessories</a></li>
        <li><a href="#" onClick={() => setPagina("soporte")}>Support</a></li>

      </ul>
      </nav>

   <main>
        
  <section className='articles'>
    <div className='search-box'> 
      <input type='text' placeholder='Buscar'
        value={searchTerm}
        onChange={(e)=> setSearchTerm(e.target.value)}/>
    </div>

    {/* Mostrar artículos solo si hay texto en el buscador */}
    {searchTerm ? (
      filteredArticles.length > 0 ? (
        filteredArticles.map(article => (
          <article key={article.id}>
            <h2>{article.title}</h2>
            <p>{article.content}</p>
          </article>
        ))
      ) : (
        <p>No se encontraron resultados</p>
      )
    ) : null}
  </section> 

  {/* Galería de productos */}
  <div className="galeria-productos">
    <div className="producto">
      <img src="/Imagenes/iphone-17pro1.jpg" alt="iphone17pro" className="imagen-producto" />
      <h3>iPhone 17 Pro</h3>
      <p>Rendimiento profesional con diseño premium.</p>
      <button className="det-btn" onClick={() => verDetalle({nombre: "iPhone 17 Pro"})}>Ver más detalles</button>
    </div>
    <div className="producto">
      <img src="/Imagenes/iphone17v.jpg" alt="iphone17vpro" className="imagen-producto" />
      <h3>iPhone 17</h3>
      <p>Diseño elegante y cámara mejorada.</p>
      <button className="det-btn" onClick={() => alert("Mostrando detalles del producto")}>Ver más detalles</button>
    </div>
    <div className="producto">
      <img src="/Imagenes/iphone-17perfil.jpg" alt="iphone17perfil" className="imagen-producto" />
      <h3>iPhone 17 Perfil</h3>
      <p>Ligero, potente y con acabados brillantes.</p>
      <button className="det-btn" onClick={() => alert("Mostrando detalles del producto")}>Ver más detalles</button>
    </div>
  </div>

  {/* Video */}
  <video src="/Videos/videoInicio.mp4" autoPlay muted loop className="video-producto" />

  {/* Bloques debajo del video */}
  <section className="contenedor-bloques">
    <div className="bloque">
      <h2>Give us the old. Save on the new.</h2>
      <p>
        With Apple Trade In, you can get a great value for your current device and apply it toward a new one.
        If your device isn’t eligible for credit, we’ll recycle it for free.
      </p>
      <a href="#">See what your device is worth ›</a>
      <img src="/Imagenes/MacBookAir.jpg" alt="Mac Trade In" />
    </div>

    <div className="bloque">
      <h2>Mac does that.</h2>
      <p>See how easy it is to switch to Mac.</p>
      <a href="#">Learn more ›</a>
      <img src="/Imagenes/MacBookAir2.jpg" alt="Mac lineup" />
    </div>
  </section>

</main>
      <footer>
        <p>&copy; 2025 Karen Moreno-Todos los derechos reservados</p>
      </footer>
    </div>
  );
}

export default App;
