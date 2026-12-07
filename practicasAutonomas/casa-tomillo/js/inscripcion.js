//alcular en su Casa Tomillo cuánto pagan dos personas que se inscriben al taller de Panadería: masa madre y cuántos cupos quedan, con los datos de la tabla de cursos.html

const Nombre_taller = "Panaderia : Masamadre";
const precio_taller = 900;
const Matricula_persona = 10000;
const persona_inscribir = 2;
let cupos_grupo = 8;

let precio_persona = precio_taller + Matricula_persona;
let total = precio_persona * persona_inscribir;
cupos_grupo -= persona_inscribir;

console.log("Taller: ", Nombre_taller);
console.log("precio por persona: ", precio_persona);
console.log("Total para 2 personas: ", precio_persona * persona_inscribir);
console.log("Cupos libres: ", persona_inscribir <= cupos_grupo);
console.log("¿Menos de 250 000 y con cupos ?", cupos_grupo > 0);
