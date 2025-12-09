// src/components/Inicio.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Inicio.css'; 

function Inicio() {
  // Hook para la navegación
  const navigate = useNavigate();

  // Estado para guardar los datos del formulario 
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [carnet, setCarnet] = useState('');

  const handleCargar = () => {
    // Validación 
    if (nombreCompleto.trim() === '' || carnet.trim() === '') {
      alert('Por favor, ingresa tu Nombre Completo y Número de Carnet.');
      return;
    }

    
    navigate('/aves');
  };

  return (
    <div className="inicio-container">
      <h1>Inicio</h1>
      <div className="input-group">
        <label htmlFor="nombre">COLOCAR NOMBRE COMPLETO</label>
        <input
          id="nombre"
          type="text"
          value={nombreCompleto}
          onChange={(e) => setNombreCompleto(e.target.value)}
          placeholder="Javier Martínez"
        />
      </div>

      <div className="input-group">
        <label htmlFor="carnet">NÚMERO DE CARNET</label>
        <input
          id="carnet"
          type="text"
          value={carnet}
          onChange={(e) => setCarnet(e.target.value)}
          placeholder="24003544"
        />
      </div>

      <button onClick={handleCargar} className="cargar-btn">
        Cargar
      </button>

      {}
    </div>
  );
}

export default Inicio;