//Pedimos primero el dia

try {
  const dia = prompt("Ingrese el dia que desea saber si esta abierto: ")
    .trim()
    .toLowerCase();
  switch (dia) {
    case "domingo":
    case "lunes":
      console.log("Casa tomillo esta cerrado");
      break;
    default:
      console.log("Horario: Martes a sabado de 8:00 am a 6:00 pm");
  }
} catch (error) {
  console.warn("Ocurrio un error: ", error.message);
} finally {
  console.log("Casa tomillo . Barrio Amon");
}
