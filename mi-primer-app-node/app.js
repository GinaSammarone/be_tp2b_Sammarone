// Ejercicio2: Modulo personalizado
const obtenerSaludo = require('./saludos');
const nombreusuario = "Juan";

const saludoFinal = obtenerSaludo(nombreusuario);
console.log(saludoFinal);

console.log("---------------------------------------");

// Ejercicio3: Lectura de archivo JSON
const fs = require('fs');
fs.readFile('./package.json', 'utf8', (error, data) => {
    if (error) {
        console.error("Error al leer el archivo:", error.message);
        return;
    }   
    console.log("Ejercicio3: Lectura de archivo JSON");
    console.log("Datos del archivo:", data);   
});

console.log("---------------------------------------");

// Ejercicio4: Instalar paquete externo npm install cowsay
const cowsay = require("cowsay");
const obtenerSaludoVaca = require('./saludos');
const nombreUsuario = "Juan";

console.log(cowsay.say({
    text: `Hola ${nombreUsuario}`,
    e: "oO",
    T: "U "
}));