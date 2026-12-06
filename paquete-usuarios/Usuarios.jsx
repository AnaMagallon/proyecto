// Importas useState y useEffect para gestionar el estado y los efectos
import { useState, useEffect } from 'react';

// Componente encargado de cargar los usuarios y comunicar los datos al componente principal
function Usuarios({ alCargar = () => {}, guardarCarga = () => {}}) {
  // Aquí vas a guardar la lista de usuarios que llega de la API
  const [usuarios, setUsuarios] = useState([]);

  // Función que se ejecuta cuando pulsas el botón
  function cargarUsuarios() {
    // Petición GET a la API en Node.js
    fetch('http://localhost:3000/api/usuarios')
      .then(res => res.json())
      .then(datos => setUsuarios(datos));
  }

  // [usuarios] significa que ejecuta este efecto cuando cambia el valor de usuarios
    useEffect(() => {
        alCargar(usuarios);
    }, [usuarios]);

    // [] significa que este efecto se ejecuta cuando el componente aparece por primera vez
    useEffect(() => {
        guardarCarga(() => cargarUsuarios);
    }, []);

    // Este componente no muestra contenido visual, únicamente gestiona la carga de datos
    return null;
}

export default Usuarios;