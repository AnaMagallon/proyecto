import './ListaUsuarios.css'

// Componente que recibe la lista de usuarios mediante props
function ListaUsuarios({usuarios = []}){
    return (
        <ul>
        {/* Recorremos el array de usuarios para mostrar cada uno */}
        {usuarios.map(u => (
          <li key={u.id}>
            <img src={u.urlImagen} alt={u.nombre} width="50" />
            {u.nombre} {u.apellidos} - {u.fechaNacimiento} - {u.email}
          </li>
        ))}
      </ul>
    )
}

export default ListaUsuarios;