import './Detalle.css';
const Detalle = ({ producto, cambiarPagina }) => {
  if (!producto) return <p>No se encontró el producto.</p>;

  // Descripciones específicas según el producto
  const detallesPorProducto = {
    "iPhone 17 Pro": {
      imagen: "/Imagenes/iphone-17pro1.jpg",
      titulo: "Innovación que se siente",
      caracteristicas: [
        "Pantalla Super Retina XDR de 6,1” con ProMotion para una experiencia fluida.",
        "Chip A16 Bionic: rendimiento potente y eficiente para todo lo que hagas.",
        "Sistema de cámaras Pro con modo Noche, fotografía macro y grabación en 4K.",
        "Seguridad y privacidad al máximo con Face ID y encriptación avanzada.",
        "Diseño en acero inoxidable y Ceramic Shield, resistente y premium."
      ],
      precio: "From $1099 or $45.79/mo"
    },
    "iPhone17": {
      imagen: "/Imagenes/iphone17v.jpg",
      titulo: "Ligereza que potencia tus ideas",
      caracteristicas: [
        "Chip M3 ultrarrápido con eficiencia energética impresionante.",
        "Pantalla Liquid Retina de 13,6 pulgadas con colores vibrantes.",
        "Hasta 18 horas de batería para trabajar todo el día.",
        "Diseño delgado, silencioso y sin ventiladores.",
        "Ideal para trabajo, estudio y creatividad en movimiento."
      ],
      precio: "From $1299 or $52.99/mo"
    },
    "iPhone16": {
      imagen: "/Imagenes/iphone16.jpg",
      titulo: "Aventura sin límites",
      caracteristicas: [
        "170 g; grosor ~7.8 mm",
        "Aluminio, vidrio trasero infusionado de color; frente con Ceramic Shield",
        "OLED “Super Retina XDR”, 6.1″ (pro por modelo Plus 6.7″) sin marco; resolución ≈ 2556×1179 píxeles en modelo base; 460 ppi; no ProMotion (es decir, refresco estándar, 60 Hz en modelo base)",
        "Procesador A18 (“3 nm”); CPU de 6 núcleos (2 de rendimiento + 4 de eficiencia); GPU con 5 núcleos; Neural Engine de 16 núcleos ",
        "Doble cámara: principal de 48 MP (wide) + ultra-wide de 12 MP; estabilización de imagen óptica (sensor-shift) en la cámara principal"
      ],
      precio: "From $799 or $33.29/mo"
    }
  };

  // Busca los datos según el producto seleccionado
  const info = detallesPorProducto[producto.nombre];

  if (!info) {
    return (
      <div>
        <h1>Detalles no disponibles</h1>
        <button className="btn-volver" onClick={() => cambiarPagina("inicio")}>
          Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>Detalles de {producto.nombre}</h1>

      <main className="contenedor-Detalle">
        <section className="descripcion">
          <img
            src={info.imagen}
            alt={producto.nombre}
            className="imagen-producto-detalle"
          />
          <h2>{producto.nombre} – {info.titulo}</h2>

          <ul className="caracteristicas">
            {info.caracteristicas.map((texto, index) => (
              <li key={index}>{texto}</li>
            ))}
            <p>{info.precio}</p>
          </ul>

          <div className="botones">
            <button className="btn-volver" onClick={() => cambiarPagina("inicio")}>
              Volver al inicio
            </button>
            <button
              className="btn-comprar"
              onClick={() => alert("Redirigiendo a la página de compra...")}
            >
              Comprar
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Detalle;