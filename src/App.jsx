import { useState } from 'react';
import './App.css'
import { Usuarios, BotonMostrar, ListaUsuarios } from 'paquete-usuarios';


function App() {

  // Estado para guardar los usuarios que devuelve la API
  const [usuarios, setUsuarios] = useState([]);

  // Estado para guardar la función de carga, inicializando el estado con una función vacía
  const [cargarUsuarios, setCargarUsuarios] = useState(() => () => {});

  return (
    <div>
      <h2>Listado de usuarios</h2>
      
      {/* Componente que realiza la petición a la API y comunica los datos al componente principal*/}
      <Usuarios alCargar = {setUsuarios} guardarCarga={setCargarUsuarios} />
      
      {/* Botón que ejecuta la función recibida mediante props*/}
      <BotonMostrar cargarUsuarios={cargarUsuarios}/>
      
      {/* Componente que recibe y muestra la lista de usuarios */}
      <ListaUsuarios usuarios={usuarios}/>
    </div>
  );
}

export default App;
