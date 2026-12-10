// Días (5 elementos: índices 0 a 4)
const dia = ["Martes", "Miercoles", "Jueves", "Viernes", "Sabado"];

// Talleres (5 elementos: índices 0 a 4)
const talleres = [
  "Cocina inicial · Tartas",
  "Masa madre",
  "Cocina intermedia",
  "Pan de campo",
  "Bollería · Decoración"
];

// Impresión
for (let f = 0; f < dia.length; f++) {
  console.log(`${dia[f]}: ${talleres[f]}`);
}