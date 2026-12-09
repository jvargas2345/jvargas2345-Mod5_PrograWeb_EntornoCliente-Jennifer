
//Escribir el vector con un objeto por cada uno de los talleres, con los datos de la tabla. 
const talleres=[
  {Nombre:"Cocina de la casa · Inicial", precio: 68000},
  {Nombre:"Cocina de la casa · Intermedio" ,precio: 72000},
  {Nombre:"Panadería · Masa madre", precio: 95000},
  {Nombre: "Panadería · Pan de campo", precio: 70000},
  {Nombre: "Panadería · Bollería",  precio:88000},
  {Nombre: "Repostería · Tartas", precio: 82000},
  {Nombre: "Repostería · Decoración", precio: 58000  },
];


//Acumulador va sumando los precios
let suma = 0;
//Contador va contando cuantos cumplen ciertas condiciones
let caros=0;
//Empieza asumiendo que el primero es el mas caro
let masCaros= talleres[0] ;


//Recorreremos cada taller directamente con for of
for (const taller of talleres){
  //Mostrar el taller y su precio formateado con separadores locales
  console.log(`${taller.Nombre}, ${taller.precio.toLocaleString("es-CR")}`);//El separador es-CR

  //Acumulamos el precio en la variable suma
  suma+= taller.precio;

// Si el precio pasa de 80000 (estrictamente mayor), aumentamos el contador caros
  if (taller.precio > 80000){
    caros ++;
  }

  // Si el precio de este taller es mayor que el precio guardado en masCaro, actualizamos masCaro
  if(taller.precio > masCaros.precio){
    masCaros= taller;
  };


};


// 4. Cálculos posteriores al ciclo:
// - cantidad: total de elementos en el vector usando .length
// - promedio: suma total dividida entre la cantidad, redondeada al entero más cercano
const cantidad = talleres.length;
const promedio = Math.round(suma / cantidad);

// 5. Mostramos los resultados finales en consola
console.log(`Cantidad de talleres: ${cantidad}`);
console.log(`Promedio: ₡${promedio.toLocaleString("es-CR")}`);
console.log(`Talleres que pasan de ₡80 000: ${caros}`);
console.log(`Taller más caro: ${masCaros.Nombre}`);










