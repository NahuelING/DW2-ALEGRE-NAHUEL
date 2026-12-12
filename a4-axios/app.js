const estado = document.getElementById("estado");
const contenedorUsuarios = document.getElementById("usuarios");

async function obtenerUsuarios() {
  try {
    estado.textContent = "Cargando...";
    estado.className = "estado";

    const respuesta = await axios.get("https://jsonplaceholder.typicode.com/users");
    const usuarios = respuesta.data;

    mostrarUsuarios(usuarios);
    estado.classList.add("oculto");
  } catch (error) {
    estado.textContent = "Ocurrió un error al cargar los usuarios. Intenta nuevamente.";
    estado.className = "estado error";
    console.error("Error al obtener usuarios:", error);
  }
}

function mostrarUsuarios(usuarios) {
  contenedorUsuarios.innerHTML = "";

  usuarios.forEach((usuario) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "card";

    tarjeta.innerHTML = `
      <h2>${usuario.name}</h2>
      <p><span>Email:</span> ${usuario.email}</p>
      <p><span>Ciudad:</span> ${usuario.address.city}</p>
    `;

    contenedorUsuarios.appendChild(tarjeta);
  });
}

obtenerUsuarios();
