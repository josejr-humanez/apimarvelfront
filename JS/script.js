const BASE_URL = "http://localhost:4000/api/peliculas";

// ==================== Cargar películas ====================
async function cargarPeliculas() {
  try {
    const response = await fetch(BASE_URL);
    if (!response.ok) throw new Error("Error al traer las películas");
    const peliculas = await response.json();

    const contenedor = document.getElementById("peliculas");
    contenedor.innerHTML = ""; // limpiar

    // 🔥 Obtener rol desde localStorage
    const usuarioGuardado = localStorage.getItem("usuario");
    let rolUsuario = "usuario";
    if (usuarioGuardado) {
      try {
        const usuario = JSON.parse(usuarioGuardado);
        rolUsuario = usuario.rol || "usuario";
      } catch (err) {
        console.error("Error leyendo usuario:", err);
      }
    }

    peliculas.forEach((p) => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${p.poster_url}" alt="${p.titulo}">
        <h3>${p.titulo} (${p.anio})</h3>
        <p>${p.sinopsis ? p.sinopsis.substring(0, 100) + "..." : "Sin sinopsis"}</p>
        ${
          rolUsuario === "admin"
            ? `
          <button class="btn-editar" 
            onclick="abrirModalEditar(${p.id_tmdb}, '${p.titulo}', '${p.anio}', '${p.sinopsis || ""}', '${p.poster_url || ""}', '${p.genero || ""}')">
            ✏️ Editar
          </button>
        `
            : ""
        }
      `;

      contenedor.appendChild(card);
    });
  } catch (err) {
    console.error(err);
    alert("Error al cargar películas desde el backend");
  }
}

// ==================== Abrir modal con datos de la película ====================
function abrirModalEditar(id, titulo, anio, sinopsis, poster, genero) {
  document.getElementById("editId").value = id;
  document.getElementById("editTitulo").value = titulo;
  document.getElementById("editAnio").value = anio;
  document.getElementById("editSinopsis").value = sinopsis;
  document.getElementById("editPoster").value = poster;
  document.getElementById("editGenero").value = genero;

  document.getElementById("modalEditar").style.display = "flex";
}

// ==================== Cerrar modal editar ====================
function cerrarModalEditar() {
  document.getElementById("modalEditar").style.display = "none";
}

// ==================== Guardar cambios ====================
async function guardarEdicion() {
  const id = document.getElementById("editId").value;
  const titulo = document.getElementById("editTitulo").value;
  const anio = document.getElementById("editAnio").value;
  const sinopsis = document.getElementById("editSinopsis").value;
  const poster = document.getElementById("editPoster").value;
  const genero = document.getElementById("editGenero").value;

  if (!titulo) {
    alert("⚠️ El título no puede estar vacío");
    return;
  }

  try {
    const token = localStorage.getItem("token");
    const usuarioGuardado = localStorage.getItem("usuario");

    if (!token || !usuarioGuardado) {
      alert("⚠️ No tienes autorización para editar");
      return;
    }

    const usuario = JSON.parse(usuarioGuardado);
    if (usuario.rol !== "admin") {
      alert("⚠️ Solo los administradores pueden editar películas");
      return;
    }

    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        titulo,
        anio: anio ? parseInt(anio) : null,
        poster_url: poster || null,
        sinopsis: sinopsis || null,
        genero: genero || null,
      }),
    });

    if (!response.ok) throw new Error("Error al editar película");
    const result = await response.json();

    alert(result.message);
    cerrarModalEditar();
    cargarPeliculas();
  } catch (err) {
    console.error(err);
    alert("Error al editar la película");
  }
}

// ==================== Abrir modal crear película ====================
function abrirModalCrear() {
  const usuarioGuardado = localStorage.getItem("usuario");
  if (!usuarioGuardado) {
    alert("⚠️ Solo los administradores pueden crear películas");
    return;
  }
  const usuario = JSON.parse(usuarioGuardado);
  if (usuario.rol !== "admin") {
    alert("⚠️ Solo los administradores pueden crear películas");
    return;
  }

  document.getElementById("crearId").value = "";
  document.getElementById("crearTitulo").value = "";
  document.getElementById("crearAnio").value = "";
  document.getElementById("crearSinopsis").value = "";
  document.getElementById("crearPoster").value = "";
  document.getElementById("crearGenero").value = "";

  document.getElementById("modalCrear").style.display = "flex";
}

// ==================== Cerrar modal crear ====================
function cerrarModalCrear() {
  document.getElementById("modalCrear").style.display = "none";
}

// ==================== Guardar creación ====================
async function guardarCreacion() {
  const id_tmdb = document.getElementById("crearId").value;
  const titulo = document.getElementById("crearTitulo").value;
  const anio = document.getElementById("crearAnio").value;
  const sinopsis = document.getElementById("crearSinopsis").value;
  const poster_url = document.getElementById("crearPoster").value;
  const genero = document.getElementById("crearGenero").value;

  if (!id_tmdb || !titulo) {
    alert("⚠️ ID TMDB y Título son obligatorios");
    return;
  }

  try {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("⚠️ No tienes autorización para crear películas");
      return;
    }

    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        id_tmdb,
        titulo,
        anio: anio ? parseInt(anio) : null,
        poster_url: poster_url || null,
        sinopsis: sinopsis || null,
        genero: genero || null,
      }),
    });

    if (!response.ok) throw new Error("Error al crear película");
    const result = await response.json();

    alert(result.message);
    cerrarModalCrear();
    cargarPeliculas();
  } catch (err) {
    console.error(err);
    alert("Error al crear la película");
  }
}

// ==================== Importar películas de Marvel ====================
async function importarMarvel() {
  const usuarioGuardado = localStorage.getItem("usuario");
  const token = localStorage.getItem("token");

  if (!usuarioGuardado || !token) {
    alert("⚠️ No tienes autorización para importar películas");
    return;
  }

  const usuario = JSON.parse(usuarioGuardado);
  if (usuario.rol !== "admin") {
    alert("⚠️ Solo los administradores pueden importar películas");
    return;
  }

  // 🔹 Tomar cantidad desde el input del HTML
  const cantidadInput = document.getElementById("cantidadPeliculas");
  const cantidad = cantidadInput ? cantidadInput.value : null;

  if (!cantidad || isNaN(cantidad) || cantidad <= 0) {
    alert("⚠️ Ingresa una cantidad válida de películas");
    return;
  }

  try {
    const response = await fetch(`${BASE_URL}/importarMarvel?cantidad=${cantidad}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) throw new Error("Error al importar películas");
    const text = await response.text();

    alert(text);
    cargarPeliculas();
  } catch (err) {
    console.error("❌ Error al importar películas:", err);
    alert("Error al importar películas de Marvel");
  }
}

// ==================== Eliminar todas las películas ====================
async function eliminarPeliculas() {
  const usuarioGuardado = localStorage.getItem("usuario");
  const token = localStorage.getItem("token");

  if (!usuarioGuardado || !token) {
    alert("⚠️ No tienes autorización para eliminar películas");
    return;
  }

  const usuario = JSON.parse(usuarioGuardado);
  if (usuario.rol !== "admin") {
    alert("⚠️ Solo los administradores pueden eliminar películas");
    return;
  }

  if (!confirm("⚠️ ¿Seguro que deseas eliminar TODAS las películas?")) {
    return;
  }

  try {
    const response = await fetch(BASE_URL, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) throw new Error("Error al eliminar películas");
    const text = await response.text();

    alert(text);
    cargarPeliculas();
  } catch (err) {
    console.error("❌ Error al eliminar películas:", err);
    alert("Error al eliminar películas");
  }
}

// ==================== Cerrar sesión ====================
function cerrarSesion() {
  if (confirm("¿Seguro que deseas cerrar sesión?")) {
    localStorage.removeItem("usuario");
    localStorage.removeItem("token");
    sessionStorage.clear();
    window.location.href = "index.html";
  }
}

// ==================== Al cargar la página ====================
window.addEventListener("DOMContentLoaded", () => {
  const usuarioGuardado = localStorage.getItem("usuario");
  const elementoNombre = document.getElementById("nombreUsuario");

  let rolUsuario = "usuario"; // por defecto
  if (usuarioGuardado) {
    try {
      const usuario = JSON.parse(usuarioGuardado);
      elementoNombre.textContent = `👋 Bienvenido, ${usuario.nombre}`;
      rolUsuario = usuario.rol;
    } catch (error) {
      console.error("Error al leer el usuario guardado:", error);
      elementoNombre.textContent = "👋 Bienvenido";
    }
  } else {
    elementoNombre.textContent = "Usuario no identificado";
  }

  if (rolUsuario !== "admin") {
    const btnEliminar = document.querySelector("button[onclick='eliminarPeliculas()']");
    const importarBox = document.querySelector(".importar-box");
    const btnCrear = document.getElementById("btnCrearPeliculas");
    if (btnEliminar) btnEliminar.style.display = "none";
    if (importarBox) importarBox.style.display = "none";
    if (btnCrear) btnCrear.style.display = "none";
  }

  cargarPeliculas();
});
