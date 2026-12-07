# ACTIVIDAD 02 · OBJETOS, ARRAYS Y JSON

**ESTUDIANTE:** ALEGRE NAHUEL
**REPOSITORIO:** https://github.com/NahuelING/DW2-ALEGRE-NAHUEL

## CHECKLIST
- [x] Array de 8 o más objetos con 4 o más propiedades
- [x] filter
- [x] map
- [x] reduce (total o promedio)
- [x] localStorage con JSON.stringify y JSON.parse

## CÓDIGO PRINCIPAL
```js
// Actividad 02 · Objetos, arrays y JSON
// Estudiante: Alegre Nahuel

// ---------------------------------------------------------------
// 1) Array de objetos: 10 productos con 5 propiedades cada uno
//    (id, nombre, categoria, precio, stock)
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
// 2) filter: subconjunto -> productos de "audio" con stock disponible
// ---------------------------------------------------------------
const audioEnStock = productos.filter((p) => p.categoria === "audio" && p.stock > 0);

// ---------------------------------------------------------------
// 3) map: transformar -> copia de cada producto con precio final (IVA 21 %)
// ---------------------------------------------------------------
const productosConIVA = productos.map((p) => ({
  ...p,
  precioFinal: Math.round(p.precio * 1.21),
}));

// ---------------------------------------------------------------
// 4) reduce: total (valor del inventario) y promedio de precios
// ---------------------------------------------------------------
const valorInventario = productos.reduce((acc, p) => acc + p.precio * p.stock, 0);
const precioPromedio = productos.reduce((acc, p) => acc + p.precio, 0) / productos.length;

// ---------------------------------------------------------------
// 5) localStorage: guardar con JSON.stringify y leer con JSON.parse
// ---------------------------------------------------------------
localStorage.setItem("productos_a2", JSON.stringify(productos));
const productosLeidos = JSON.parse(localStorage.getItem("productos_a2"));

// ---------------------------------------------------------------
// Mostrar los resultados en pantalla (captura) y en la consola
// ---------------------------------------------------------------
const fmt = (n) => "$" + Math.round(n).toLocaleString("es-AR");

const tabla = (columnas, filas) =>
  `<table><tr>${columnas.map((c) => `<th>${c}</th>`).join("")}</tr>${filas.join("")}</table>`;

const filaProducto = (p) =>
  `<tr><td>${p.id}</td><td>${p.nombre}</td><td>${p.categoria}</td>` +
  `<td class="num">${fmt(p.precio)}</td><td class="num">${p.stock}</td></tr>`;

document.getElementById("tabla-original").innerHTML = tabla(
  ["ID", "Nombre", "Categoría", "Precio", "Stock"],
  productos.map(filaProducto)
);

document.getElementById("tabla-filter").innerHTML = tabla(
  ["ID", "Nombre", "Categoría", "Precio", "Stock"],
  audioEnStock.map(filaProducto)
);

document.getElementById("tabla-map").innerHTML = tabla(
  ["ID", "Nombre", "Precio", "Precio final (IVA 21 %)"],
  productosConIVA.map(
    (p) =>
      `<tr><td>${p.id}</td><td>${p.nombre}</td>` +
      `<td class="num">${fmt(p.precio)}</td><td class="num">${fmt(p.precioFinal)}</td></tr>`
  )
);

document.getElementById("cards-reduce").innerHTML = `
  <div class="card">
    <div class="label">reduce → total: valor del inventario (precio × stock)</div>
    <div class="value">${fmt(valorInventario)}</div>
  </div>
  <div class="card">
    <div class="label">reduce → promedio: precio por producto</div>
    <div class="value">${fmt(precioPromedio)}</div>
  </div>`;

const jsonGuardado = localStorage.getItem("productos_a2");
document.getElementById("json-guardado").textContent =
  jsonGuardado.length > 320 ? jsonGuardado.slice(0, 320) + " …" : jsonGuardado;

document.getElementById("verificacion").textContent =
  `✓ JSON.stringify guardó ${productos.length} objetos en localStorage · ` +
  `JSON.parse los volvió a leer: ${productosLeidos.length} objetos recuperados correctamente`;

// Resultados también en la consola
console.log("Array original:", productos);
console.log("filter (audio con stock):", audioEnStock);
console.log("map (precio con IVA 21 %):", productosConIVA);
console.log("reduce → valor del inventario:", fmt(valorInventario));
console.log("reduce → precio promedio:", fmt(precioPromedio));
console.log("localStorage leído con JSON.parse:", productosLeidos);
```

## CAPTURA
![Captura](https://github.com/NahuelING/DW2-ALEGRE-NAHUEL/blob/main/a2-datos/captura.png?raw=true)

## EXPLICACIÓN (3 A 5 LÍNEAS)
Mi código modela el stock de una tienda de tecnología: un array de 10 objetos con 5 propiedades cada uno (id, nombre, categoría, precio y stock).
Con filter selecciono solo los productos de la categoría audio que tienen stock disponible, y con map transformo cada producto agregando su precio final con IVA 21 %, sin modificar el array original.
Con reduce calculo dos valores: el total del valor del inventario (precio × stock) y el precio promedio de los 10 productos.
Guardo el array en localStorage con JSON.stringify y lo vuelvo a leer con JSON.parse para comprobar que los datos se persisten y se recuperan como objetos.
Aprendí a modelar información con objetos y arrays, y a usar JSON como formato de guardado y transporte de datos en el navegador.
