const USER_URL = "http://localhost:4000/api/usuarios";

// ===== Login =====
async function loginUsuario(e) {
  e.preventDefault(); // Evita recargar la página

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const response = await fetch(`${USER_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

   if (data.token) {
  // ✅ Guardar token y usuario (con rol incluido)
  localStorage.setItem("token", data.token);
  localStorage.setItem("usuario", JSON.stringify(data.usuario));

  alert(`Bienvenido, ${data.usuario.nombre} 🦸‍♂️ (${data.usuario.rol})`);
  window.location.href = "dashboard.html"; // cambia a la vista que quieras
} else {
  alert(data.error || "❌ Error en login");
}

  } catch (err) {
    console.error(err);
    alert("❌ Error al iniciar sesión");
  }
}

// Vincular al formulario
document.getElementById("loginForm").addEventListener("submit", loginUsuario);
    