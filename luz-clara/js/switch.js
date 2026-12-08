//Switch - elegir entre varios dias
const dia = "sabado"; //dia de la sesion

switch (
  dia //Comparar dia con cada case
) {
  case "sabado":
    console.log("tarifa de fin de semana ");
    break;
  case "domingo":
    console.log("Estudio cerrado");
    break;
  default:
    console.log("Tarifa normal"); //Ninguna conincidio
}
