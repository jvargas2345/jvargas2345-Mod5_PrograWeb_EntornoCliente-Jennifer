// objetos.js - Primer contacto: un vector de objetos
// Cada { } es un objeto: agrupa datos con nombre. Se leen con un punto: t.precio.
const tarifas = [ 
  { servicio: "Individual", precio: 45000 },
  { servicio: "Familiar", precio: 75000 },
 ];
 for (const t of tarifas) { // recorre los objetos
   console.log(`${t.servicio}: ${t.precio}`); // punto: su dato
 }