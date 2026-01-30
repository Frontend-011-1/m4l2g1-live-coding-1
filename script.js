/* 
  =======================================================
  Live Coding 1: Varibales, Operadores y Tipos de Dato
  =======================================================
*/

// 1. Declaración de variables
console.log(
  '%c--- 1. Variables: let, const y var ---',
  'color: white; background-color: teal; padding: 6px; border-radius:5px',
);

/* 
  'var' es la forma antigua de declarar variables
  Tiene alcance de función o global, lo que puede causar problemas inesperados
*/

var nombre = 'Juanin';
console.log('Variable con VAR: ' + nombre);
nombre = 'Pepillo';
console.log('Nombre actualizado con VAR: ' + nombre);

/* 
  'let' es la forma moderna: Permite reasignar el valor
  Usémosla cuando estemos SEGUROS de que el valor cambiará
*/
let edad = 25;
console.log(`Edad inicial (let): ${edad}`); // operador de incremento

/* edad = 26; */ // Reasignando el valor
/* edad++ */ /* operador de incremento con postfijo, primero muestra el valor, después ejecuta la operación */
// console.log(`Edad actualizada (let): ${edad++}`);
console.log(
  `Edad actualizada (let): ${++edad}`,
); /* incremento con prefijo, primero ejecuta operación luego muestra el valor */

/* 
  'const' es para valores CONSTANTES
  No se puede reasignar, es la opción más segura por defecto
*/
const CURSO = 'Front End 011-1';
console.log(`Nuestro curso es: ${CURSO}`);

// CURSO = 'Diseño UX/UI'; // TypeError
// console.log('palabra'); // Esta linea no se ejecutará, el programa se rompió

// 2. CONCATENACIÓN DE STRINGS
console.log(
  '%c--- 2. Concatenación de texto ---',
  'color: white; background-color: teal; padding: 6px; border-radius:5px',
);

let saludo = 'Hola';
let persona = 'Tulio';

// Método 1: Usando el operador '+' (concatenación tradicional)
// OJO: tener cuidado con los espacios, puntuaciones, etc
let mensajeTradicional = saludo + ' ' + persona + ', bienvenido al curso.';
console.log('Con operador +', mensajeTradicional);

const app = document.getElementById('app');
const h2 = document.createElement('h2');

h2.textContent = mensajeTradicional;
app.appendChild(h2);

// Método 2: Template Literals (usando comillas invertidas ` `)
let mensajeModerno = `${saludo} ${persona}, bienvenido al curso.`;
console.log('Con template literals', mensajeModerno);

const nuevoH2 = document.createElement('h2');
nuevoH2.textContent = mensajeModerno;
app.appendChild(nuevoH2);

// 2. OPERACIONES MATEMÁTICAS Y PRECEDENCIA
console.log(
  '%c--- 3. Operaciones matemáticas y precedencia ---',
  'color: white; background-color: teal; padding: 6px; border-radius:5px',
);

let costoCurso = 1000;
let descuento = 200;
let impuesto = 50;

// Operación básica
let totalSimple = costoCurso - descuento + impuesto;
console.log(`Total simple: ${totalSimple}`);

let operacionConfusa = 10 + 5 * 2;
console.log(`Precedencia (10 + 5 * 2): ${operacionConfusa}`);

let operacionOrdenada = (10 + 5) * 2;
console.log(`Precedencia controlada ((10 + 5) * 2) ${operacionOrdenada}`);

// 4. INCREMENTO Y DECREMENTO
console.log(
  '%c--- 4. Incremento (postfix vs prefix) ---',
  'color: white; background-color: teal; padding: 6px; border-radius:5px',
);

let puntaje = 10;

// x++ Postfijo: Usa el valor y luego incrementa
console.log(`Valor original de puntaje: ${puntaje}`);
console.log(`Usando puntaje++ (imprime y luego suma) ${puntaje++}`);
console.log(`Valor actualizado del puntaje: ${puntaje}`);

// ++x Prefijo: Incrementa primero y luego usa el valor
let vidas = 7;
console.log(`Valor original de vidas: ${vidas}`);
console.log(`Usando ++vidas (suma y luego imprime) ${++vidas}`);

// 5. CONVERSIÓN DE TIPOS (COERCIÓN)
console.log(
  '%c--- 5. Conversión de tipos ---',
  'color: white; background-color: teal; padding: 6px; border-radius:5px',
);

// Coerción Implícita (Automática)
// JS va a intentar adivinar qué quieres hacer
let numeroString = '10';
let numeroReal = 5;

// Al sumar un string + number, JS convierte el numero a string y CONCATENA
let resultadoSuma = numeroString + numeroReal;
console.log(`"10" + 5 resulta en: ${resultadoSuma}`);
console.log(`Tipo de dato resultadoSuma: ${typeof resultadoSuma}`);

// Al multiplicar JS convierte el string a número (si es que se puede) y multiplica
let resultadoMultiplicacion = numeroString * numeroReal;
console.log(`"10" * 5 resulta en: ${resultadoMultiplicacion}`);
console.log(
  `Tipo de dato resultadoMultiplicacion: ${typeof resultadoMultiplicacion}`,
);

// Coerción EXPLÍCITA (Manual/Intencionada)
let valorIngresado = '100'; // Podría venir de un input HTML o de un Prompt
let valorConvertido = Number(valorIngresado); // convertir a número
let totalExplicita = valorConvertido + 50;
console.log(`Suma con conversión explícita (100 + 50): ${totalExplicita}`);

// Conversión a string
let codigo = 999;
let codigoString = String(codigo);
console.log(`Número convertido a String: ${codigoString}`);
console.log(typeof codigoString);
