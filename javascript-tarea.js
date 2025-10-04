// VARIABLES
const colorFavorito = "azul";
console.log(colorFavorito);

let promedioNotas = 8.7;
let aprobado = true;

const anioActual = 2025;
const anioNacimiento = 1995;
let edad = anioActual - anioNacimiento;
console.log("Edad:", edad);

let comidasFavoritas = ["pizza", "sushi", "gallo pinto"];
console.log(comidasFavoritas);

let valorNulo = null;
console.log(typeof valorNulo); // "object"

let lugarNacimiento = "Heredia";
console.log(`Nací en ${lugarNacimiento}`);

let nombre = "Christopher";
let pais = "Costa Rica";
console.log(`Hola, soy ${nombre}, tengo ${edad} años y vivo en ${pais}.`);

let pi = parseFloat("3.1416");
console.log(pi);

let a = 4;
let b = "6";
console.log("Sin parsear:", a + b); // "46"
console.log("Con parseo:", a + parseInt(b)); // 10

// OPERADORES DE ASIGNACIÓN
a = 10;
b = 5;
a += b;
console.log("a += b:", a);

let x = 8;
x -= 3;
console.log("x -= 3:", x);

let precio = 15;
precio *= 2;
console.log("precio *= 2:", precio);

let total = 100;
total /= 4;
console.log("total /= 4:", total);

let residuo = 17;
residuo %= 5;
console.log("residuo %= 5:", residuo);

let contador = 0;
contador += 1;
contador += 1;
contador += 1;
console.log("contador:", contador);

let dinero = 1000;
dinero -= 200;
console.log("dinero:", dinero);

let altura = 1.5;
altura *= 3;
console.log("altura:", altura);

x = 10;
x += 5;
x *= 2;
x -= 4;
console.log("resultado final:", x);

let mensaje = "Hola";
mensaje += ", ¿cómo estás?";
console.log(mensaje);

// CONTROL IF ELSE
let numero = -5;
if (numero > 0) {
  console.log("Positivo");
} else if (numero < 0) {
  console.log("Negativo");
} else {
  console.log("Cero");
}

let valor = 50;
if (valor >= 1 && valor <= 100) {
  console.log("Está entre 1 y 100");
}

edad = 30;
if (edad <= 12) {
  console.log("Niño");
} else if (edad <= 17) {
  console.log("Adolescente");
} else if (edad <= 64) {
  console.log("Adulto");
} else {
  console.log("Adulto mayor");
}

numero = 9;
if (numero % 3 === 0) {
  console.log("Divisible entre 3");
}

a = 10;
b = 25;
let c = 15;
if (a > b && a > c) {
  console.log("a es mayor");
} else if (b > c) {
  console.log("b es mayor");
} else {
  console.log("c es mayor");
}

let contrasena = "segura123";
if (contrasena.length >= 8) {
  console.log("Contraseña válida");
}

let nota = 85;
if (nota >= 90) {
  console.log("A");
} else if (nota >= 80) {
  console.log("B");
} else if (nota >= 70) {
  console.log("C");
} else if (nota >= 60) {
  console.log("D");
} else {
  console.log("F");
}

edad = 17;
if (edad >= 18) {
  console.log("Puede ingresar");
} else {
  console.log("Acceso denegado");
}

let tieneLicencia = true;
edad = 20;
if (tieneLicencia && edad >= 18) {
  console.log("Puede conducir");
} else {
  console.log("No puede conducir");
}

x = 5;
let y = "5";
if (x === y) {
  console.log("Estríctamente iguales");
} else if (x == y) {
  console.log("Iguales en valor");
} else {
  console.log("Diferentes");
}

// CONTROL SWITCH
let mes = 4;
switch (mes) {
  case 1: console.log("Enero"); break;
  case 2: console.log("Febrero"); break;
  case 3: console.log("Marzo"); break;
  case 4: console.log("Abril"); break;
  case 5: console.log("Mayo"); break;
  case 6: console.log("Junio"); break;
  case 7: console.log("Julio"); break;
  case 8: console.log("Agosto"); break;
  case 9: console.log("Septiembre"); break;
  case 10: console.log("Octubre"); break;
  case 11: console.log("Noviembre"); break;
  case 12: console.log("Diciembre"); break;
  default: console.log("Mes inválido");
}

let opcion = 2;
switch (opcion) {
  case 1: console.log("Pizza"); break;
  case 2: console.log("Hamburguesa"); break;
  case 3: console.log("Ensalada"); break;
  default: console.log("Opción inválida");
}

let dia = 6;
switch (dia) {
  case 1:
  case 2:
  case 3:
  case 4:
  case 5:
    console.log("Día laboral");
    break;
  case 6:
  case 7:
    console.log("Fin de semana");
    break;
  default:
    console.log("Día inválido");
}

let tipoUsuario = "editor";
switch (tipoUsuario) {
  case "admin": console.log("Bienvenido administrador"); break;
  case "editor": console.log("Hola editor, puedes modificar contenido"); break;
  case "invitado": console.log("Bienvenido invitado, acceso limitado"); break;
  default: console.log("Tipo de usuario desconocido");
}

let numeroSwitch = 20;
switch (numeroSwitch) {
  case 10: console.log("Es 10"); break;
  case 20: console.log("Es 20"); break;
  case 30: console.log("Es 30"); break;
  default: console.log("Número diferente");
}

let categoria = "ropa";
switch (categoria) {
  case "ropa": console.log("Categoría: Ropa"); break;
  case "calzado": console.log("Categoría: Calzado"); break;
  case "electrónica": console.log("Categoría: Electrónica"); break;
  default: console.log("Categoría desconocida");
}

let letra = "e";
switch (letra) {
  case "a":
  case "e":
  case "i":
  case "o":
  case "u":
    console.log("Es vocal");
    break;
  default:
    console.log("Es consonante");
}

let continente = 3;
switch (continente) {
  case 1: console.log("América"); break;
  case 2: console.log("Europa"); break;
  case 3: console.log("Asia"); break;
  case 4: console.log("África"); break;
  case 5: console.log("Oceanía"); break;
  default: console.log("Continente inválido");
}

let semaforo = "rojo";
switch (semaforo) {
  case "rojo": console.log("Detente"); break;
  case "amarillo": console.log("Precaución"); break;
  case "verde": console.log("Avanza"); break;
  default: console.log("Color inválido");
}

let clima = "nublado";
switch (clima) {
  case "soleado": console.log("Usa protector solar"); break;
  case "lluvioso": console.log("Lleva paraguas"); break;
  case "nublado": console.log("Puede refrescar, lleva abrigo"); break;
  default: console.log("Clima desconocido");
}