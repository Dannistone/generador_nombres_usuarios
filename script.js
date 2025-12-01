// Captura de datos
let nombre = prompt("Ingresa tu nombre:");
let apellido = prompt("Ingresa tu apellido:");

// Procesamiento del nombre y apellido
let inicialNombre = nombre.slice(0, 1).toLowerCase();
let tresLetrasApellido = apellido.slice(0, 3).toLowerCase();

// Generación del número aleatorio de dos cifras
let numeroAleatorio = Math.floor(Math.random() * 90) + 10;

// Ensamblaje del nombre de usuario
let nombreUsuario = inicialNombre + tresLetrasApellido + numeroAleatorio;

// Mostrar resultado
console.log("Tu nuevo nombre de usuario es: " + nombreUsuario);
