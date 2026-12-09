// saltar.js - continue salta una vuelta; break termina el ciclo
const servicios = ["Retrato", "Familiar", "Eventos", "Perfil"];
for (const s of servicios) { //recorre el arreglo elemento por elemento; en cada vuelta, s toma el valor del elemento actual.
  if (s === "Familiar") continue; // si s es "Familiar", no ejecuta el console.log(s) de abajo y salta a la siguiente vuelta ("Eventos").
  // 
  if (s === "Perfil") break; // si s es "Perfil", rompe el bucle por completo (por lo que "Perfil" tampoco se imprime).
     console.log(s);//imprime el valor de s solo cuando no se activó continue ni break antes.
    }
    console.log("Fuera del ciclo")