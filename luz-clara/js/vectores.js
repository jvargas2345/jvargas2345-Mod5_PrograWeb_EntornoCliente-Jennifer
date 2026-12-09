//Vectores.js - Un vector (array) guarda varios valores en orden 
const servicios = ["Retrato", "Familiar", "Eventos"];//Corchetes con informacion
console.log(servicios[0]);//Posicion 0: El primero( Retrato en este caso)
console.log(servicios, length);//Cantidad de elementos que tiene el vector y length los cuenta
servicios.push("Perfil");//Agrega uno o más elementos al final de un arreglo y devuelve la nueva longitud total del arreglo.
console.log(servicios.join(", ")); // une todo en un texto y los separa por comas
const ultimo = servicios.pop(); // quita el último elemento del arreglo
console.log(ultimo, servicios.length); //imprime en consola primero lo que se eliminó (ultimo) y luego cuántos elementos quedaron en servicios (.length).
