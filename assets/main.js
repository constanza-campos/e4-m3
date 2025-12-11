// Captura de datos
let nombre = prompt("Ingresa tu nombre:");
let apellido = prompt("Ingresa tu apellido:");

// Procesamiento de los nombres
let inicialNombre = nombre.slice(0, 1).toLowerCase();   // primera letra del nombre
let fragmentoApellido = apellido.slice(0, 3).toLowerCase(); // primeras 3 letras del apellido

// Generación de número aleatorio de dos dígitos
let numeroAleatorio = Math.floor(Math.random() * 90) + 10; 
// Math.random() -> entre 0 y 0.99...
// *90 -> entre 0 y 89.99...
// Math.floor() -> entero entre 0 y 89
// +10 -> entero entre 10 y 99

// Ensamblaje del resultado
let nombreUsuario = inicialNombre + fragmentoApellido + numeroAleatorio;

// Muestra en consola
console.log("Tu nuevo nombre de usuario es: " + nombreUsuario);