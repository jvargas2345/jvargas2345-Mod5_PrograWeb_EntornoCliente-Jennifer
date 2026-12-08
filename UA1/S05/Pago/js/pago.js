//Constante para total de personas
const total_persona = 105000;

//Cuanto se esta pagando y cantidad de personas
const pago_persona = Number(prompt("¿Cuanto paga la persona? : "));
const cantidad = Number(prompt("¿Cuanta cantidad de personas son? : "));

//Calculos
const total = total_persona * cantidad;
const vuelto = pago_persona - total;

//Imprecion

//cantidad de personas
console.log("Personas: ", cantidad);
//Cuanto se tiene que pagar21
console.log("A pagar", total.toLocaleString("es-CR"));
//Pago en total
console.log("pago: ", pago_persona.toFixed(2));
//Vueltoz
console.log("Vuelto: ", vuelto.toFixed(2));
