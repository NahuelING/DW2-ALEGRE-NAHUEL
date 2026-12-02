# ACTIVIDAD 01 · JAVASCRIPT MODERNO ES6+

**ESTUDIANTE:** ALEGRE NAHUEL
**REPOSITORIO:** https://github.com/NahuelING/DW2-ALEGRE-NAHUEL

## CHECKLIST
- [x] Repositorio público DW2-ALEGRE-NAHUEL
- [x] const / let
- [x] 2 o más arrow functions
- [x] Template literals
- [x] Destructuring de un objeto
- [x] Spread para unir dos arrays

## CÓDIGO PRINCIPAL
```js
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
```

## CAPTURA
![Captura](https://github.com/NahuelING/DW2-ALEGRE-NAHUEL/blob/main/a1-es6/captura.png?raw=true)

## EXPLICACIÓN (3 A 5 LÍNEAS)
Mi código define los datos de un estudiante con `const` y usa `let` para una variable que puede cambiar.
Con destructuring extraigo nombre, apellido, universidad y notas del objeto en una sola línea.
Uso arrow functions para saludar, calcular el promedio y duplicar las notas, y template literals para armar los mensajes.
Con el operador spread uno dos arrays de tecnologías en uno solo y muestro todo con `console.log`.
Aprendí que la sintaxis ES6+ hace el código más corto, legible y fácil de mantener.
