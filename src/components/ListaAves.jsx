// src/components/ListaAves.jsx
import React, { useState, useEffect } from 'react';
import './ListaAves.css'; 

// URL de la API de Xeno-Canto
const API_URL = 'https://xeno-canto.org/api/3/recordings?query=cnt:guatemala&key=89a98a80bd1f3a71cd379a65245f32272b90be5e';

function ListaAves() {
  const [aves, setAves] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Hook para la llamada a la API al cargar el componente
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Error al obtener los datos de la API');
        }
        const data = await response.json();
        
        
        setAves(data.recordings || []); 
      } catch (err) {
        console.error('Fallo la carga de datos:', err);
        setError('No se pudieron cargar los datos de las aves. Intenta de nuevo.');
      } finally {
        setCargando(false);
      }
    }

    fetchData();
  }, []); // 
  if (cargando) {
    return <div className="lista-container">Cargando datos de aves...</div>;
  }

  if (error) {
    return <div className="lista-container error">{error}</div>;
  }

  if (aves.length === 0) {
    return <div className="lista-container">No se encontraron grabaciones de aves de Guatemala.</div>;
  }
  
  // Componente de tarjeta de ave
  const AveCard = ({ ave }) => {
    // URL completa para reproducir el audio
    const audioUrl = `https:${ave.file}`;
    
    return (
      <div className="ave-card">
        {}
        <div className="image-placeholder">
          

[Image of X]

        </div>

        <div className="ave-info">
          <p><strong>Familia:</strong> {ave.gen || 'N/A'}</p>
          <p><strong>Nombre:</strong> {ave.sp || 'N/A'}</p>
          <p><strong>Ubicación:</strong> {ave.loc || 'N/A'}</p>
          <p><strong>Descubridor:</strong> {ave.rec || 'N/A'}</p>
          
          <div className="audio-section">
            {}
            <p className="reproducir-label">Reproducir Sonido (Opcional)</p>
            {}
            <audio controls src={audioUrl}>
              Tu navegador no soporta el elemento de audio.
            </audio>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="lista-container">
      <h1>Aves de Guatemala</h1>
      <div className="aves-list">
        {aves.map((ave) => (
         
          <AveCard 
            key={ave.id || `${ave.gen}-${ave.sp}-${ave.rec}`} 
            ave={ave} 
          />
        ))}
      </div>
    </div>
  );
}

export default ListaAves;