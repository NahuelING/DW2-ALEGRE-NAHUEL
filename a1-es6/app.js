// Actividad 01 · JavaScript moderno ES6+
// Estudiante: Alegre Nahuel

// 1) const / let
const curso = "DW2";
let actividad = 1;
actividad = actividad + 0; // let permite reasignar, const no

// 2) Objeto y destructuring
const estudiante = {
  nombre: "Nahuel",
  apellido: "Alegre",
  universidad: "UPDS",
  notas: [85, 92, 78],
};

const { nombre, apellido, universidad, notas } = estudiante;

// 3) Arrow functions
const saludar = (nom, ape) => `Hola, soy ${nom} ${ape}`;

const calcularPromedio = (lista) =>
  lista.reduce((suma, nota) => suma + nota, 0) / lista.length;

const duplicar = (numeros) => numeros.map((n) => n * 2);

// 4) Spread para unir dos arrays
const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "PHP", "MariaDB"];
const tecnologias = [...frontend, ...backend];

// 5) Mostrar resultados con console.log (usando template literals)
console.log(`=== ${curso} · Actividad 0${actividad} ===`);
console.log(saludar(nombre, apellido));
console.log(`Universidad: ${universidad}`);
console.log(`Notas: ${notas.join(", ")}`);
console.log(`Promedio: ${calcularPromedio(notas).toFixed(2)}`);
console.log(`Notas duplicadas: ${duplicar(notas).join(", ")}`);
console.log(`Tecnologías (${tecnologias.length}): ${tecnologias.join(" | ")}`);
console.log("Array unido con spread:", tecnologias);
