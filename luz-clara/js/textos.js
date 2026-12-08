// textos.js - Métodos de las cadenas y plantillas
const escrito = " retrato familiar "; // con espacios de más
const servicio = escrito.trim(); // elimina los espacios en blanco que están al inicio y al final de la constante escrito
console.log(escrito.length, servicio.length); // cantidad de letras
console.log(servicio.toUpperCase()); // todo en mayúscula
console.log(servicio.includes("familiar")); // ¿contiene la palabra que dice?
console.log(servicio.slice(0, 7)); // de la letra 0 a la 6(en este caso) extrae las letras que dice el texto
console.log(`Servicio: ${servicio}`); //Inserta el contenido de la variable dentro del texto.(Servicio: retrato familiar).
