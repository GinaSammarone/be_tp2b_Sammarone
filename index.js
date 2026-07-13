console.log("Hola Mundo");
console.log("---------------------------------------");

//Ejercicio 1: Calculadora Master
const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => a / b;

function  Calculadora (num1, num2, operacionCallback)  {
switch (operacionCallback.name) {
    case "sumar":
        return operacionCallback(num1, num2);
        break;
    case "restar":
        return operacionCallback(num1, num2);
        break;
    case "multiplicar":
        return operacionCallback(num1, num2);
        break;  
    case "dividir":
        return operacionCallback(num1, num2);
        break;  
    default:
        console.log("Operacion no valida");
        break;
}
}
console.log("Ejercicio 1: Calculadora Master");
console.log("Suma", Calculadora(10, 5, sumar));
console.log("Resta", Calculadora(10, 5, restar));
console.log("Multiplicación", Calculadora(10, 5, multiplicar));
console.log("División", Calculadora(10, 5, dividir));

console.log("---------------------------------------");

//Ejercicio 2: Contador de Privacidad
function ContadorPrivado(montoInicial) {
    let contador = montoInicial;
    return {
        incrementar: function() {
            contador++;
        },
        decrementar: function() {
            contador--;
        },
        obtenerValor: function() {
            return contador;
        }
    };
}
console.log("Ejercicio 2: Contador de Privacidad");
const miContador = ContadorPrivado(10);
console.log("Valor inicial:", miContador.obtenerValor());
miContador.incrementar();
console.log("Valor incrementado:", miContador.obtenerValor());
miContador.decrementar();
console.log("Valor decrementado:", miContador.obtenerValor());
console.log(miContador.montoInicial); // undefined, ya que montoInicial es privado

console.log("---------------------------------------");

//Ejercicio 3: Mapeo de datos
const usuarios = [
    { nombre: "Juan", email: "juan@example.com", edad: 25 },
    { nombre: "Ana", email: "ana@example.com", edad: 35 },
    { nombre: "María", email: "maria@example.com", edad: 30 },
    { nombre: "Pedro", email: "pedro@example.com", edad: 20 }
];
const emailsMayusculas = usuarios.map(usuario => usuario.email.toUpperCase());
console.log("Ejercicio 3: Mapeo de datos");
console.log("Emails en mayúsculas:", emailsMayusculas);

console.log("---------------------------------------");

//Ejercicio 4: La trampa de this
const persona = {   
    nombre: "Juan",
    saludo: function() {
        return `Hola, mi nombre es ${this.nombre}`;
    },

    saludoArrow: () => {
        return `Hola, mi nombre es ${this.nombre}`;
    }
};
console.log("Ejercicio 4: La trampa de this");
console.log("Saludo con function:", persona.saludo());
console.log("Saludo con arrow function:", persona.saludoArrow());


console.log("---------------------------------------");