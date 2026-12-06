import http from 'http';

const usuarios = [
  {
    id: 1,
    nombre: 'Adrián Homero',
    apellidos: 'Celestrín Corrales',
    urlImagen: 'https://i.pinimg.com/originals/9d/fd/64/9dfd64655126fdf9bfac80cab8b3f1e8.jpg',
    fechaNacimiento: '2002-10-19',
    email: 'adrianh@gmail.com'
  },
  {
    id: 2,
    nombre: 'Manuel',
    apellidos: 'Loren Ferrer',
    urlImagen: 'https://i.pinimg.com/474x/4f/31/88/4f3188257a9f646c0d178bf4e0ae0d65.jpg',
    fechaNacimiento: '2006-10-17',
    email: 'manuel@gmail.com'
  },
  {
    id: 3,
    nombre: 'Ana Magallón',
    apellidos: 'Picazo Seral',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzIfPQq6DQ3KtOnTBoGkhWK5wzfp3oZsFhLl8GlsOtZg&s=10',
    fechaNacimiento: '1998-01-04',
    email: 'ana@gmail.com'
  },
  {
    id: 4,
    nombre: 'Adrián',
    apellidos: 'Pueyo Bernardini',
    urlImagen: 'https://i.pinimg.com/474x/c3/9b/99/c39b99e10239dc0ac7ac5f49f2a14527.jpg',
    fechaNacimiento: '1999-11-10',
    email: 'adrianp@gmail.com'
  },
  {
    id: 5,
    nombre: 'Héctor',
    apellidos: 'Reyes Medina',
    urlImagen: 'https://i.pinimg.com/474x/53/13/84/531384297c9798e26555621b3b32fb97.jpg',
    fechaNacimiento: '2004-08-21',
    email: 'hector@gmail.com'
  },
  {
    id: 6,
    nombre: 'Adrián Alejandro',
    apellidos: 'Rodríguez Machado',
    urlImagen: 'https://i.pinimg.com/474x/58/8e/97/588e97018318b4bf3acd16eb846f2faa.jpg',
    fechaNacimiento: '2003-12-09',
    email: 'adrianr@gmail.com'
  },
  {
    id: 7,
    nombre: 'Laura',
    apellidos: 'Royo Latorre',
    urlImagen: 'https://i.pinimg.com/474x/7d/6e/a8/7d6ea8bf0d482a0713009e857e547270.jpg',
    fechaNacimiento: '1997-07-09',
    email: 'laura@gmail.com'
  },
  {
    id: 8,
    nombre: 'Daniel',
    apellidos: 'Sánchez Bartolomé',
    urlImagen: 'https://i.pinimg.com/474x/ed/e9/6d/ede96deecff2f1f25f482f4e6bc67b82.jpg',
    fechaNacimiento: '1993-04-30',
    email: 'daniel@gmail.com'
  },
  {
    id: 9,
    nombre: 'Marcos',
    apellidos: 'Villagómez Escano',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf_4sWfg29JxDbJAzyAhKlE1wIMSatllBGslrNfg75Ig&s=10',
    fechaNacimiento: '2002-06-21',
    email: 'marcos@gmail.com'
  },
  {
    id: 10,
    nombre: 'Artem',
    apellidos: 'Zimin Litvak',
    urlImagen: 'https://i.pinimg.com/474x/8f/5b/9c/8f5b9c5aff9d719444d35b38564ba28e.jpg',
    fechaNacimiento: '2007-10-27',
    email: 'artem@gmail.com'
  }
];

// Crea el servidor HTTP con soporte básico para CORS
const server = http.createServer((req, res) => {
  // Permite las peticiones desde el frontend en el puerto 5173
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/api/usuarios') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(usuarios));
  } else {
    res.writeHead(404);
    res.end('No encontrado');
  }
});

// El servidor escucha en el puerto 3000
server.listen(3000, () => {
  console.log('Servidor API muy sencillo en http://localhost:3000');
});