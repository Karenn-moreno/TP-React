import React from "react";
import Formulario from "./Formulario";
import "./Formulario.css";

const Soporte = ({ cambiarPagina }) => {
  return (
    <div className="soporte-contenedor">
      <h1>Centro de Soporte Apple</h1>
      <p>
        ¿Necesitás ayuda con tu producto Apple?  
        Completá el siguiente formulario y te contactaremos a la brevedad.
      </p>
      <Formulario />
    <div className="btn-soporte">
      <button 
        className="volver-btn"
        onClick={() => cambiarPagina("inicio")}
      >
        ← Volver al inicio
      </button>
      </div>
    </div>
  );
};

export default Soporte;
        