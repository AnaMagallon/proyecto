**1. Introducción**

El objetivo de este proyecto es crear una aplicación web sencilla que muestra una lista de usuarios obtenidos desde una API hecha con Node.js y un cliente en React.  
Para su desarrollo se han utilizado Figma para el diseño del prototipo, Node.js para crear la API, React para desarrollar la interfaz y npm para gestionar las dependencias y empaquetar los componentes.

**2. Diseño y prototipo en Figma**

Hemos realizado un prototipo en Figma de esta aplicación. Es un prototipo consta de dos marcos, uno que representa la página antes de pulsar el botón de *Mostrar usuarios* y otro que representa la página con los usuarios cargados.  
El prototipo es navegable y al pulsar el botón *Mostrar usuarios* navega al segundo marco. Y al pulsar el botón de recargar en este segundo marco vuelve al primero.
<figure>
  <img src="./capturas/Marco1.png" alt="Prototipo pantalla inicial">
  <figcaption><em>Captura 1: Prototipo pantalla inicial</em></figcaption>
</figure>

<figure>
  <img src="./capturas/Marco2.png" alt="Prototipo pantalla con la lista">
  <figcaption><em>Captura 2: Prototipo pantalla con la lista</em></figcaption>
</figure>

Para representar los usuarios hemos creado un componente que simula el elemento `<li>` del código. Para que represente al resultado real tiene la misma altura que el elemento `<li>`, tiene un flujo horizontal en la disposición automática para seleccionar la separación entre la imagen y el texto. El uso de un componente en vez de copiar y pegar usuarios y modificarlos después es que si se decide cambiar un elemento, como podría ser el tamaño de la imagen, se cambiará de manera automática en todos los usuarios.

<figure>
  <img src="./capturas/Componente-usuario.png" alt="Componente usuario">
  <figcaption><em>Captura 3: Componente usuario</em></figcaption>
</figure> 

Para representar la lista se han puesto todos los usuarios dentro de un marco, con flujo vertical para poder poner el espaciado de manera automática y que todos los elementos queden equiespaciados.

Como la lista completa no cabe en la vista de la pantalla es necesario que se pueda desplazar, para ello en el diseño del marco en disposición marcamos *Recortar contenido* (técnicamente no es necesario pero permite ver el prototipo de una manera más ordenada) y en la pestaña de prototipo en desplazamiento elegimos desbordamiento vertical. Como estamos simulando la barra superior nos interesa que se quede fija al desplazar en la pantalla, para ello elegimos ese elemento y dentro de prototipo en desplazamiento elegimos la opción posición fijo.  También es importante que si volvemos al primer marco y volvemos a cargar la lista, esta lista nos vuelva a aparecer arriba en caso de habernos desplazado anteriormente, para ello seleccionamos la línea que representa este flujo y en estado marcamos la opción *Restablecer la posición de desplazamiento*.

Para finalizar con el prototipo realizamos pruebas de contraste. Tenemos que instalar un plugin. Hacemos click derecho sobre una zona vacía del lienzo. En el menú que sale vamos a *Plugins > Administrar plugins*. Escribimos *Constrast* en el buscador y hacemos clic sobre él y pulsamos *Ejecutar*.

<figure>
  <img src="./capturas/Prueba-contraste.png" alt="Prueba contraste">
  <figcaption><em>Captura 4: Prueba de contraste</em></figcaption>
</figure>   

Enlace al prototipo de Figma: [https://www.figma.com/design/oLXDrgRfOzxfYCp9Zyokyk/Proyecto?node-id=0-1&t=XLwHYKIDwzoXSJ82-1](https://www.figma.com/design/oLXDrgRfOzxfYCp9Zyokyk/Proyecto?node-id=0-1&t=XLwHYKIDwzoXSJ82-1)

Enlace al modo presentación de Figma: [https://www.figma.com/proto/oLXDrgRfOzxfYCp9Zyokyk/Proyecto?node-id=1-2&p=f&t=aLEREJHmqKf86BeC-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1](https://www.figma.com/proto/oLXDrgRfOzxfYCp9Zyokyk/Proyecto?node-id=1-2&p=f&t=aLEREJHmqKf86BeC-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1)

**3.**  **Desarrollo de la API con Node.js**

Para crear la API, hemos creado una carpeta dentro del proyecto llamada *api*. Dentro de esta carpeta hemos creado el archivo  api.js con el código proporcionado en la tarea, modificando los valores para que los datos de los usuarios correspondan a los compañeros de clase.

Desde la terminal dentro de esta carpeta ejecutamos

   ```bash
npm init -y
   ```

Esto crea automáticamente un archivo de configuración básico llamado package.json, al que hemos cambiado la línea de type para que sea *"type": "module"*.

Para arrancar el servidor desde la terminal ejecutamos

   ```bash
node api.js
   ```

También hemos configurado CORS para permitir que el cliente React, que se ejecuta en el puerto 5173, pueda realizar peticiones a la API, que funciona en el puerto 3000.

Para comprobar que funciona correctamente escribimos http://localhost:3000/api/usuarios en el navegador y nos saldrá la lista de usuarios.

<figure>
  <img src="./capturas/Comprobación-api.png" alt="Comprobación API">
  <figcaption><em>Captura 5: Comprobación de los valores de la API</em></figcaption>
</figure>   


**4. Desarrollo del cliente con React**

A partir del código proporcionado hemos dividido el código en 3 componentes.

1. Componente para la función de carga

    Usuarios.jsx, se encarga de realizar la petición a la API y gestionar los datos obtenidos. Para ello utiliza `fetch()` para realizar una petición GET y `useState` para almacenar la lista de usuarios recibida.  
    Al recibir los datos se utiliza setUsuarios() para actualizar el estado con la información obtenida. Además se ha empleado useEffect para comunicar al componente principal los cambios en la lista de usuarios y registrar la función de carga.  
    El hook useState permite guardar información que puede cambiar durante la ejecución de la aplicación y actualizar automáticamente la interfaz cuando cambia su valor.  
    Por otro lado, useEffect permite ejecutar acciones cuando se producen determinados cambios o cuando se monta un componente. En este caso se utiliza para comunicar la lista de usuarios al componente principal y para registrar la función de carga que utilizará el botón.

2. Componente para el botón de acción

    BotonMostrar.jsx, muestra un botón con el texto *Mostrar usuarios.* Recibe mediante props la función cargarUsuarios desde el componente principal y la asocia al evento onClick del botón. De esta manera, al pulsar el botón se realiza la petición a la API.  

3. Componente para la lista de usuarios

    ListaUsuarios.jsx, recibe una lista de usuarios mediante props y utiliza el método map() para recorrer el array y generar un elemento de `<li>` por usuario.  
    Para cada usuario se muestra su imagen, nombre, apellidos y fecha de nacimiento. Además, se utiliza la propiedad key={u.id} para identificar de forma única cada elemento de la lista, lo que permite a React gestionar correctamente los elementos cuando se actualizan.

Por último tenemos el componente principal App.jsx desde el que importamos y utilizamos los componentes anteriores.

Mediante `useState` se gestionan los usuarios recibidos y la función de carga. A través de las props se comunican los componentes, permitiendo que el botón ejecute la petición y que la lista muestre los datos obtenidos.

<figure>
  <img src="./capturas/Pantalla1.png" alt="Pantalla inicial">
  <figcaption><em>Captura 6: Pantalla inicial</em></figcaption>
</figure>

<figure>
  <img src="./capturas/Pantalla2.png" alt="Pantalla con la lista">
  <figcaption><em>Captura 7: Pantalla con la lista</em></figcaption>
</figure>  

**5. Empaquetado de los componentes**

El objetivo del empaquetado es conseguir que los componentes sean reutilizables para otros proyectos sin necesidad de copiar todo el código. Para este empaquetado es necesario meter los archivos jsx y css en una carpeta, que hemos llamado *paquete-usuarios*.

Dentro de esta carpeta creamos un archivo *package.json*  con las propiedades *name* (el nombre del paquete), *version* (versión del paquete), t*ype* (indica que se emplea el sistema de módulos ES Modules que permite utilizar *import* y *export*) y *main* (que indica que archivo principal desde el que se accede a los componentes exportados).  
También creamos un archivo *index.js* para exportar los componentes.

Una vez están todos los archivos en la carpeta generamos el paquete desde la terminal dentro de la carpeta *paquete-usuarios* con el comando
   ```bash
npm pack
   ```

Esto crea un archivo comprimido con extensión .tgz que contiene los archivos necesarios para instalar el paquete.

Para instalar el paquete en un proyecto escribimos en la terminal dentro de la carpeta del proyecto el comando  
   ```bash
npm install ./paquete-usuarios/paquete-usuarios-1.0.0.tgz
   ```

Para finalizar, tenemos que importar los componentes desde el componente principal, por lo que escribimos *import { Usuarios, BotonMostrar, ListaUsuarios } from 'paquete-usuarios'*; en la parte superior del archivo App.jsx.

**6\. Modificación: campo email**

Se ha añadido un campo *email* a cada usuario de la API. Para ello lo primero es modificarel archivo *api.js* y añadimos el campo *email* a cada usuario.  
Después es necesario reiniciar el servidor de Node.js, si la api ya está arrancada tenemos que ir a la terminal en la que está funcionando y volver a arrancarlo con

   ```bash
node api.js
   ```

Si no está arrancada la iniciamos desde la terminal en la carpeta que contiene el archivo *api.js* también con *node api.js*

Podemos comprobar que la API nos devuelve los datos actualizados consultando http://localhost:3000/api/usuarios 
<figure>
  <img src="./capturas/Api-modificado.png" alt="Comprobación API email">
  <figcaption><em>Captura 8: Comprobación de los datos de la API tras añadir el email</em></figcaption>
</figure>  
  

Lo siguiente es modificar ListaUsuarios.jsx para que muestre el nuevo dato. Cambiamos *{u.nombre} {u.apellidos} - {u.fechaNacimiento}* por *{u.nombre} {u.apellidos} - {u.fechaNacimiento} - {u.email}*

Ahora nuestro componente ya está preparado para mostrar el nuevo campo que recibe desde la API.

Como ListaUsuarios.jsx forma parte de un paquete es necesario actualizar dicho paquete. Para ello modificamos la versión en package.json por "version": "1.0.1" para identificar la nueva versión del paquete, y ejecutamos 
   ```bash
npm pack
   ```

Esto generará un nuevo archivo paquete-usuarios-1.0.1.tgz.  
Tenemos que instalar la nueva versión desde la terminal en la carpeta del proyecto con el comando
 ```bash
npm install ./paquete-usuarios/paquete-usuarios-1.0.1.tgz
   ```

Después de instalar la nueva versión del paquete, reiniciamos el servidor de desarrollo de React para que cargue los cambios

Para finalizar comprobamos desde http://localhost:5173 que los usuarios aparecen con el email.
<figure>
  <img src="./capturas/Comprobacion-cambio.png" alt="Comprobación email">
  <figcaption><em>Captura 9: Comprobación de la pantalla con la lista de usuarios tras añadir el email</em></figcaption>
</figure>  
  

**7. Instalación y ejecución del proyecto**

Para ejecutar  el proyecto es necesario tener instalado Node.js, npm, git y un navegador web.

Para clonar y ejecutar este proyecto en tu equipo local, sigue estos pasos:

1. Clona el repositorio:

   ```bash
   git clone https://github.com/AnaMagallon/proyecto
   ```
2. Accede a la carpeta del proyecto:
   ```bash
   cd proyecto
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```

4. Accedemos a la carpeta api
   ```bash
   cd api
   ```

5. Arranca la API
   ```bash
   node api.js
   ```

6.  Si ha funcionado correctamente, aparecerá un mensaje indicando que el servidor está escuchando en el puerto 3000. La Api estará disponible en: http://localhost:3000/api/usuarios

7. Arranca el servidor de desarrollo desde otra terminal
   ```bash
   cd proyecto
   npm run dev
   ```

8. Abre en tu navegador la dirección local que indique la terminal (habitualmente \`http://localhost:5173\`).