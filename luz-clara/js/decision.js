//Decisiones.js - if, else. y else if
const horas = 2; //DURACION DE LA SESION
if (horas <= 1) {
  console.log("Sesion corta"); //¿Una hora o menis?
} else if (horas <= 3) {
  console.log("Sesion media"); //Si  no: ¿Tres horas o menos?
} else {
  console.log("Sesion Larga"); //En cualquier otro caso
}
console.log("Fin de la decision"); //Se ejecuta siempre
