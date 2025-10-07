import './Detalle.css';
const Detalle = ({ producto, cambiarPagina }) => {
    return (
        <div>
            <h1>Detalles de {producto?.nombre}</h1>

            <main className="contenedor-Detalle">
                <section className="descripcion">
                    <img src="/Imagenes/iphone-17pro1.jpg" alt="iphone17pro" className="imagen-producto-detalle" />
                    <h2>{producto?.nombre} – Innovación que se siente</h2>
                    <ul className="caracteristicas">
                        <li>Pantalla Super Retina XDR de 6,1” con ProMotion para una experiencia fluida.</li>
                        <li>Chip A16 Bionic: rendimiento potente y eficiente para todo lo que hagas.</li>
                        <li>Sistema de cámaras Pro con modo Noche, fotografía macro y grabación en 4K.</li>
                        <li>Seguridad y privacidad al máximo con Face ID y encriptación avanzada.</li>
                        <li>Diseño en acero inoxidable y Ceramic Shield, resistente y premium.</li>
                        <p>From $1099 or $45.79/mo</p>
                    </ul>
                <div className="botones">
                    <button className="btn-volver" onClick={() => cambiarPagina("inicio")}>
                        Volver al inicio
                    </button>
                        <button className="btn-comprar" onClick={() => alert("Redirigiendo a la pagina de compra..")}>
                            Comprar
                        </button>
                </div>
                </section>
            </main>
        </div>
    );
};

export default Detalle;