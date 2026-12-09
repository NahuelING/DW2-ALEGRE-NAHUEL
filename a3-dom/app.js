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
