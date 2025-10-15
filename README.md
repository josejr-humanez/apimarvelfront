🕷️ Proyecto Frontend - Marvel App
📋 Descripción

Este proyecto corresponde al frontend del sistema Marvel App, una aplicación web que permite gestionar películas del universo Marvel.
Los usuarios pueden visualizar las películas, mientras que los administradores tienen acceso a funciones avanzadas como crear, editar, importar y eliminar películas.
El frontend consume datos de un API REST creada en Node.js y MySQL.

⚙️ Tecnologías utilizadas

HTML5

CSS3

JavaScript (Vanilla JS)

Bootstrap 5 (vía CDN)

Fetch API (para consumir el backend)

LocalStorage (para gestionar la sesión del usuario)

🧩 Estructura del proyecto
apimarvelfront/
│
├── css/
│   ├── login.css
│   ├── style.css
│
├── img/
│   ├── fondo1.jpg
│   ├── fondo2.jpg
│   ├── Marvel_Logo.svg
│   ├── spiderman-swing.webp
│
├── JS/
│   ├── login.js
│   ├── script.js
│
├── index.html
├── register.html
├── dashboard.html
└── README.md

🚀 Flujo general del sistema

Inicio de sesión / Registro

El usuario ingresa a index.html o register.html.

Si el inicio es exitoso, el backend devuelve un token y el rol del usuario (admin o usuario), que se guardan en localStorage.

Dashboard principal (dashboard.html)

Se cargan automáticamente todas las películas mediante la función cargarPeliculas().

Si el usuario es admin, se habilitan los botones de:

Crear nueva película

Importar películas desde la API externa de Marvel

Eliminar todas las películas

Si el usuario es usuario normal, solo puede ver la lista.

Gestión de películas

Crear: abre el modal para agregar manualmente una nueva película.

Editar: permite modificar título, año, sinopsis, género o imagen.

Eliminar todas: borra todos los registros del backend (solo admin).

Importar Marvel: hace una petición GET al endpoint /importarMarvel para traer películas desde la API externa y guardarlas en la base de datos.

Cerrar sesión

Se limpian los datos del localStorage y redirige al inicio.

🌐 Consumo del Backend

El frontend se conecta al backend mediante la constante:

const BASE_URL = "http://localhost:4000/api/peliculas";


Las principales rutas consumidas son:

Método	Endpoint	Descripción
GET	/api/peliculas	Obtiene todas las películas
POST	/api/peliculas	Crea una nueva película
PUT	/api/peliculas/:id	Edita una película existente
DELETE	/api/peliculas	Elimina todas las películas
GET	/api/peliculas/importarMarvel?cantidad=n	Importa n películas desde la API de Marvel

Cada petición (excepto GET) incluye el token JWT en los headers:

headers: {
  "Content-Type": "application/json",
  "Authorization": `Bearer ${token}`
}

🧠 Lógica principal del script.js

cargarPeliculas() → Obtiene y renderiza las películas.

abrirModalEditar() / guardarEdicion() → Modifica una película.

abrirModalCrear() / guardarCreacion() → Crea una nueva película.

importarMarvel() → Llama al backend para traer películas de la API externa.

eliminarPeliculas() → Borra todas las películas (solo admin).

cerrarSesion() → Limpia la sesión y redirige al inicio.

Cada card de película incluye un botón “✏️ Editar” solo si el rol del usuario es “admin”.

🎨 Diseño visual

El diseño se inspira en el universo Marvel, combinando colores intensos, fuentes estilo cómic y efectos dinámicos.
Incluye animaciones y un fondo temático con Spider-Man y Vengadores, además de una tipografía tipo Pixelify Sans.

👥 Roles del sistema
Rol	Permisos
Admin	Ver, crear, editar, importar y eliminar películas
Usuario	Solo puede ver películas
Invitado	No puede acceder sin iniciar sesión
🧾 Ejecución del proyecto

Clona este repositorio:

git clone https://github.com/josejr-humanez/apimarvelfront.git


Abre el archivo index.html en tu navegador.

Asegúrate de que el backend esté corriendo en localhost:4000.

Inicia sesión como admin o usuario según tus credenciales.

Interactúa con las opciones del panel de películas.

📚 Autores

👨‍💻 José Humanez
📅 Proyecto académico - Programación Web III (2025)
