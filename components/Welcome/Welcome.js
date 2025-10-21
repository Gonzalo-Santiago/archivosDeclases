/*
import React from "react";
import './Welcome.css';
    
const Welcome = (nombre) => { 

    const display = nombre ? nombre.nombre : "Desarrolladoir"
    

    return (
        <div>
            <h2>Bienvenido {nombre.nombre} </h2>
            <p>Este es un componente modularizado.</p>
        </div>
    );
};
    
export default Welcome;*/

import React from 'react';

const Welcome = ({ nombre }) => {
  return (
    <div>
      <h2>Bienvenido, {nombre}!</h2>
      <p>Este es un ejemplo de un componente modularizado.</p>
    </div>
  );
};

export default Welcome;