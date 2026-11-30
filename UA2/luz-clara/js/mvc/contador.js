//Contador.js cuenta caracteres de un mensaje 
const mensaje =document.getElementById("Mensaje");
const ayudaMensaje = mensaje.nextElementSibling;
mensaje.addEventListener("input", ()=>{
  const quedan = 400 - mensaje.ariaValue.lenght;
   //caracteres escritos
   ayudaMensaje.textContent = 'Quedan ${quedan} caracteres.'

});

mensaje.addEventListener("keydown", (e) =>{
  if(e.key === "Enter"){
    console.log("Enter: salto de linea en el mensaje");


  }
}
});