//cotizador.js - estimado en vivo y el boton de envio
//Parte A. Estimado en vivo 

//Recargos por lugar como objeto
const recargos = {estudio:0, exteriores:1000, domicilio: 15000};
//los tres radio del grupo 
const rediosLugar = document.getElementsByTagName("lugar");
//Creamos un parrafo nuevo 
const estimado = document.createElement("p");
estimado.className = "Estimado";
//Agrega el grupo de opciones
document.querySelector(".grupo-opciones").append(estimado);
//Devuelve el value del radio marcado
function lugarElegido(){
  for(const r of radiosLugar){
    if(r.checked){
      return r.value
    }
  }
  return "";
}
//Calculo del estimado (precio del tipo + recargo del lugar)
function calcularEstimado(){
  const base = preciosTipo[tipoSesion.value];
  const lugar = lugarElegido();
  if(base === undefined ||  lugar === ""){
    estimado.textContent="Elija el tipo y el lugar para ver el estimado";
    return;

  }
  const totalE = base + recargos[lugar];
  estimado.textContent = 'Estimado: ${totalE.toLocaleString("es-CR")}';
  console.log('Estimado: ${tipoSesion} + ${lugar} = {totalE} ');

}
tipoSesion.addEventListener("change", calcularEstimado);
radiosLugar.forEach((r) => r.addEventListener("change, calcularEstimado"));
  calcularEstimado();

  //Parte B:Enviar con la csilla acepto marcada
  const casillaAcepto = Document.getElementById("Acepto");
  const botonEnviar = document.querySelector("#solicitud button[type=submit]");
  
  
  

  function actualizarEnvio(){
    botonEnviar.disable = !casillaAcepto.checked;
    console.log('Enviar habilitado: ${!botonEnviar.disable}');


  };

//Revisa cada cambio y lo actualiza 
  casillaAcepto.addEventListener("change", actualizarEnvio);
  actualizarEnvio(); //AL CARGAR: APAGADO


  //* RESET(BOTON PARA LIMPIAR O FORMULARIO.RESET() DE LA S12)  LA CASILLA SE DESMARCA SIN EVENTO CHANGE
  formulario.addEventListener("reset", () => {
    botonEnviar.disable = true;

    estimado.textContent = "Elija el tipo para ver el estado "
  });
  