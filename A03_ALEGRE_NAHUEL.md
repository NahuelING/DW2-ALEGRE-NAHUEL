# ACTIVIDAD 03 · DOM, EVENTOS Y FORMULARIOS

**ESTUDIANTE:** ALEGRE NAHUEL
**REPOSITORIO:** https://github.com/NahuelING/DW2-ALEGRE-NAHUEL

## 1. CHECKLIST
- [x] Tarjetas generadas desde el array con JavaScript
- [x] Buscador con el evento input
- [x] Validación de campos vacíos con mensaje
- [x] Agrega tarjetas sin recargar la página

## 2. CÓDIGO PRINCIPAL

### app.js
```js
// Actividad 03 · DOM, eventos y formularios
// Estudiante: Alegre Nahuel

// ---------------------------------------------------------------
// 1) Array de la Actividad 02 (se renderiza como tarjetas con JS)
// ---------------------------------------------------------------
const productos = [
  { id: 1, nombre: "Teclado mecánico", categoria: "periféricos", precio: 45000, stock: 12 },
  { id: 2, nombre: "Mouse inalámbrico", categoria: "periféricos", precio: 22000, stock: 30 },
  { id: 3, nombre: "Monitor 24 pulgadas", categoria: "pantallas", precio: 185000, stock: 6 },
  { id: 4, nombre: "Auriculares USB", categoria: "audio", precio: 38000, stock: 15 },
  { id: 5, nombre: "Webcam Full HD", categoria: "audio", precio: 52000, stock: 8 },
  { id: 6, nombre: "Notebook 15 pulgadas", categoria: "computadoras", precio: 950000, stock: 4 },
  { id: 7, nombre: "Disco SSD 480 GB", categoria: "almacenamiento", precio: 61000, stock: 20 },
  { id: 8, nombre: "Impresora láser", categoria: "impresión", precio: 143000, stock: 5 },
  { id: 9, nombre: "Parlantes 2.0", categoria: "audio", precio: 29000, stock: 0 },
  { id: 10, nombre: "Hub USB-C", categoria: "accesorios", precio: 18000, stock: 25 },
];

// ---------------------------------------------------------------
// Referencias al DOM
// ---------------------------------------------------------------
const contenedor = document.getElementById("contenedor-tarjetas");
const buscador = document.getElementById("buscador");
const contador = document.getElementById("contador");
const sinResultados = document.getElementById("sin-resultados");
const formulario = document.getElementById("form-producto");
const mensajeExito = document.getElementById("mensaje-exito");

const fmt = (n) => "$" + Number(n).toLocaleString("es-AR");

// Escapa el texto del usuario para inyectarlo con seguridad en el HTML
const escapar = (txt) =>
  String(txt).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------------------------------------------------------------
// 2) Render de tarjetas desde el array (innerHTML)
// ---------------------------------------------------------------
function pintarTarjetas(lista) {
  contenedor.innerHTML = lista
    .map(
      (p) => `
      <article class="tarjeta">
        <span class="id">#${p.id}</span>
        <h3>${escapar(p.nombre)}</h3>
        <p class="categoria">${escapar(p.categoria)}</p>
        <p class="precio">${fmt(p.precio)}</p>
        <p class="stock ${p.stock > 0 ? "disponible" : "agotado"}">
          ${p.stock > 0 ? "Stock: " + p.stock : "Sin stock"}
        </p>
      </article>`
    )
    .join("");

  contador.textContent = `Mostrando ${lista.length} de ${productos.length} productos`;
  sinResultados.hidden = lista.length > 0;
}

pintarTarjetas(productos);

// ---------------------------------------------------------------
// 3) Buscador en tiempo real → evento "input"
// ---------------------------------------------------------------
buscador.addEventListener("input", () => {
  const texto = buscador.value.trim().toLowerCase();
  const filtrados = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(texto) ||
      p.categoria.toLowerCase().includes(texto)
  );
  pintarTarjetas(filtrados);
});

// ---------------------------------------------------------------
// 4) Formulario: valida campos vacíos y agrega la tarjeta
//    sin recargar la página (event submit + preventDefault)
// ---------------------------------------------------------------
const campos = [
  { id: "nombre", error: "error-nombre" },
  { id: "categoria", error: "error-categoria" },
  { id: "precio", error: "error-precio" },
  { id: "stock", error: "error-stock" },
];

// Al escribir de nuevo en un campo con error, se oculta el mensaje
campos.forEach(({ id, error }) => {
  document.getElementById(id).addEventListener("input", () => {
    document.getElementById(error).hidden = true;
    document.getElementById(id).classList.remove("invalido");
  });
});

formulario.addEventListener("submit", (e) => {
  e.preventDefault(); // evita que la página se recargue

  let valido = true;

  campos.forEach(({ id, error }) => {
    const input = document.getElementById(id);
    const vacio = input.value.trim() === "";
    document.getElementById(error).hidden = !vacio;
    input.classList.toggle("invalido", vacio);
    if (vacio) valido = false;
  });

  if (!valido) {
    mensajeExito.hidden = true;
    return; // no se agrega nada si hay campos vacíos
  }

  const nuevo = {
    id: productos.length ? productos[productos.length - 1].id + 1 : 1,
    nombre: document.getElementById("nombre").value.trim(),
    categoria: document.getElementById("categoria").value.trim(),
    precio: Number(document.getElementById("precio").value),
    stock: Number(document.getElementById("stock").value),
  };

  productos.push(nuevo); // actualiza el array
  formulario.reset();
  buscador.value = "";
  pintarTarjetas(productos); // vuelve a dibujar las tarjetas

  mensajeExito.textContent = `✓ "${nuevo.nombre}" se agregó correctamente (id #${nuevo.id}).`;
  mensajeExito.hidden = false;
});

```

### index.html
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Actividad 03 · DOM, eventos y formularios</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="encabezado">
    <h1>ACTIVIDAD 03 · DOM, eventos y formularios</h1>
    <p class="sub">Estudiante: ALEGRE NAHUEL · Curso: DW2 · carpeta a3-dom</p>
  </header>

  <!-- Buscador: filtra en tiempo real con el evento input -->
  <section class="panel">
    <h2><span class="tag">1</span>Buscador de productos</h2>
    <label class="etiqueta" for="buscador">Escribí para filtrar por nombre o categoría:</label>
    <input type="search" id="buscador" placeholder="Ej.: audio, mouse, SSD…" autocomplete="off">
    <p class="contador" id="contador"></p>
    <div class="tarjetas" id="contenedor-tarjetas"></div>
    <p class="vacio" id="sin-resultados" hidden>No se encontraron productos que coincidan con la búsqueda.</p>
  </section>

  <!-- Formulario: valida campos vacíos y agrega tarjeta sin recargar -->
  <section class="panel">
    <h2><span class="tag">2</span>Agregar un producto nuevo</h2>
    <form id="form-producto" novalidate>
      <div class="campo">
        <label for="nombre">Nombre *</label>
        <input type="text" id="nombre" name="nombre" placeholder="Ej.: Pad gráfico">
        <span class="error" id="error-nombre" hidden>El campo "Nombre" es obligatorio.</span>
      </div>

      <div class="campo">
        <label for="categoria">Categoría *</label>
        <input type="text" id="categoria" name="categoria" placeholder="Ej.: accesorios">
        <span class="error" id="error-categoria" hidden>El campo "Categoría" es obligatorio.</span>
      </div>

      <div class="campo">
        <label for="precio">Precio *</label>
        <input type="number" id="precio" name="precio" min="0" step="1" placeholder="Ej.: 35000">
        <span class="error" id="error-precio" hidden>El campo "Precio" es obligatorio.</span>
      </div>

      <div class="campo">
        <label for="stock">Stock *</label>
        <input type="number" id="stock" name="stock" min="0" step="1" placeholder="Ej.: 10">
        <span class="error" id="error-stock" hidden>El campo "Stock" es obligatorio.</span>
      </div>

      <button type="submit">Agregar producto</button>
      <p class="mensaje-exito" id="mensaje-exito" hidden></p>
    </form>
  </section>

  <script src="app.js"></script>
</body>
</html>

```

### styles.css
```css
/* Actividad 03 · DOM, eventos y formularios */
* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: "Segoe UI", Arial, sans-serif;
  background: #eef1f5;
  color: #1c2733;
  padding: 22px;
  width: 1400px;
}

.encabezado { margin-bottom: 16px; }
h1 { font-size: 22px; margin-bottom: 4px; }
.sub { color: #5b6b7c; font-size: 13px; }

.panel {
  background: #fff;
  border: 1px solid #dbe2ea;
  border-radius: 8px;
  padding: 16px 18px;
  margin-bottom: 14px;
}

h2 { font-size: 15px; margin-bottom: 12px; color: #0b4f8a; }

.tag {
  display: inline-block;
  background: #0b4f8a;
  color: #fff;
  font-size: 11px;
  padding: 2px 9px;
  border-radius: 10px;
  margin-right: 7px;
  vertical-align: middle;
}

/* --- Buscador --- */
.etiqueta { display: block; font-size: 13px; color: #5b6b7c; margin-bottom: 6px; }

#buscador {
  width: 340px;
  padding: 9px 12px;
  font-size: 14px;
  border: 1px solid #c3cdd9;
  border-radius: 6px;
  outline: none;
}
#buscador:focus { border-color: #0b4f8a; box-shadow: 0 0 0 3px rgba(11, 79, 138, .15); }

.contador { font-size: 12px; color: #5b6b7c; margin: 10px 0 8px; }

/* --- Tarjetas --- */
.tarjetas {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

.tarjeta {
  background: #f2f6fa;
  border: 1px solid #dbe2ea;
  border-radius: 8px;
  padding: 12px 14px;
  position: relative;
}
.tarjeta .id {
  position: absolute;
  top: 10px;
  right: 12px;
  font-size: 11px;
  color: #8a99ab;
}
.tarjeta h3 { font-size: 14.5px; margin-bottom: 4px; padding-right: 26px; }
.tarjeta .categoria {
  display: inline-block;
  background: #e2eaf3;
  color: #0b4f8a;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
  margin-bottom: 8px;
}
.tarjeta .precio { font-size: 18px; font-weight: 700; color: #0b4f8a; }
.tarjeta .stock { font-size: 12px; margin-top: 4px; }
.stock.disponible { color: #15803d; }
.stock.agotado { color: #b91c1c; font-weight: 600; }

.vacio {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 13px;
  padding: 10px 12px;
  border-radius: 6px;
}

/* --- Formulario --- */
#form-producto { display: flex; flex-wrap: wrap; gap: 14px; align-items: flex-start; }
.campo { display: flex; flex-direction: column; gap: 5px; }
.campo label { font-size: 12.5px; color: #5b6b7c; }
.campo input {
  padding: 9px 11px;
  font-size: 14px;
  border: 1px solid #c3cdd9;
  border-radius: 6px;
  outline: none;
  width: 240px;
}
.campo input:focus { border-color: #0b4f8a; box-shadow: 0 0 0 3px rgba(11, 79, 138, .15); }
.campo input.invalido { border-color: #dc2626; background: #fef2f2; }

.error { font-size: 12px; color: #dc2626; font-weight: 600; }

button {
  margin-top: 20px;
  padding: 10px 22px;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  background: #0b4f8a;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
button:hover { background: #093f6e; }

.mensaje-exito {
  width: 100%;
  margin-top: 10px;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #15803d;
  font-size: 13.5px;
  font-weight: 600;
  padding: 10px 12px;
  border-radius: 6px;
}

```

## 3. CAPTURA
![Captura](https://github.com/NahuelING/DW2-ALEGRE-NAHUEL/blob/main/a3-dom/captura.png?raw=true)

## 4. EXPLICACIÓN (3 A 5 LÍNEAS)
Mi código toma el array de 10 productos de la Actividad 02 y lo convierte en tarjetas con .map() e innerHTML, sin escribir una sola tarjeta a mano en el HTML.
El buscador escucha el evento input en cada tecla, filtra por nombre o categoría y vuelve a pintar el contenedor con los resultados.
El formulario usa preventDefault en el evento submit, recorre sus campos, muestra un mensaje visible en cada uno que esté vacío y solo si todo está completo agrega el objeto al array y repinta las tarjetas.
Aprendí a separar los datos de la presentación, a escuchar eventos del DOM (input, submit y input por campo) y a actualizar la interfaz sin recargar la página.
También aprendí a escapar el texto que ingresa el usuario antes de insertarlo con innerHTML, para no romper la estructura del HTML.