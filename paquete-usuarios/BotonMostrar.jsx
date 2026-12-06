// Componente que muestra el botón y recibe la función que debe ejecutar
function BotonMostrar({cargarUsuarios = () => {} }){
    return (
        <button onClick={cargarUsuarios}>
            Mostrar usuarios
        </button>
    )
}    

export default BotonMostrar;