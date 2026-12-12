# ACTIVIDAD 04 · Consumo de API con Axios

**Estudiante:** Alegre Nahuel
**Repositorio:** https://github.com/NahuelING/DW2-ALEGRE-NAHUEL

## 1. Checklist (marca lo que cumpliste)
- [x] Axios con async/await
- [x] Mensaje "Cargando..."
- [x] 10 usuarios con nombre, email y ciudad
- [x] try/catch con mensaje de error visible

## 2. Código principal (copia tu código como texto)

### index.html
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Actividad 04 - Axios</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="container">
    <h1>Usuarios</h1>
    <p class="subtitle">Datos obtenidos desde JSONPlaceholder con Axios</p>

    <p id="estado" class="estado">Cargando...</p>
    <div id="usuarios" class="usuarios"></div>
  </main>

  <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
  <script src="app.js"></script>
</body>
</html>
```

### app.js
```javascript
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
```

### style.css
```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background: #f4f6f9;
  color: #1f2937;
  line-height: 1.5;
}

.container {
  max-width: 1100px;
  margin: 40px auto;
  padding: 0 20px;
}

h1 {
  font-size: 2rem;
  margin-bottom: 4px;
  color: #111827;
}

.subtitle {
  color: #6b7280;
  margin-bottom: 24px;
}

.estado {
  padding: 14px 18px;
  background: #e5eefc;
  color: #1d4ed8;
  border-radius: 8px;
  font-weight: 600;
  margin-bottom: 20px;
}

.estado.error {
  background: #fee2e2;
  color: #b91c1c;
}

.estado.oculto {
  display: none;
}

.usuarios {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}

.card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

.card h2 {
  font-size: 1.1rem;
  margin-bottom: 12px;
  color: #111827;
}

.card p {
  font-size: 0.95rem;
  margin-bottom: 6px;
  color: #374151;
}

.card p span {
  font-weight: 600;
  color: #111827;
}
```

## 3. Captura de pantalla del resultado

![Captura del resultado](a4-axios/captura.png)

## 4. Explicación (3 a 5 líneas): qué hace mi código y qué aprendí.

Mi código usa Axios con `async/await` para hacer una petición GET a la API de JSONPlaceholder y obtener la lista de usuarios. Mientras la petición se procesa se muestra el mensaje "Cargando..." y, cuando llegan los datos, se generan tarjetas con el nombre, email y ciudad de cada usuario. También implementé un bloque `try/catch` para capturar errores y mostrar un mensaje visible si la solicitud falla. Aprendí a consumir una API REST de forma asíncrona y a manejar estados de carga y error en la interfaz.

