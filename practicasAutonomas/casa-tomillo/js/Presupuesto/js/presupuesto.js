//Pedir con prompt el nombre de la persona y cuántas personas se inscriben, y calcular el presupuesto del taller de masa madre (₡105 000 por persona).

const precio = 105000;
const nombre = prompt("Ingrese su nombre: ");
const personas = prompt("Ingrese la cantidad de personas");

console.log("Hola, ", nombre);
console.log("Personas: ", personas);
console.log("Total: ", Number(personas) * precio);
console.log("¿Es un grupo de 3 o mas ? ", Number(persojennnas) >= 3);
