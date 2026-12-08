//Constante inicial
const nivel = "Inicial";
//Constante cupos
const cupos = 6;

//IF -ELSE- ELSE IF
if (cupos === 0) {
  console.error("Taller lleno");
} else if (cupos <= 2) {
  console.warn("Ultimos cupos");
} else {
  console.log("Hay cupos disponibles");
}

//Ternario ?= verdadero := falso
const disponibles = cupos === 1 ? "Queda un cupo" : "Quedan ${cupos} cupos";
console.log("Disponibles");

//Switch
switch (nivel) {
  case "Inicial":
    console.log("No necesita experiencia");
    break;

  case "Intermedio":
    console.log("Requiere el nivel inicial");
    break;

  default:
    console.log("Consulte con la escuela");
}
