// app.js - Escuela de música Do Re Mi (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.

// ---------- Elementos de la página (YA ESTÁN LISTOS)
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");

// ---------- Datos
const CLAVE_REGISTROS = "do-re-mi.registros";
const CLAVE_UBICACION = "do-re-mi.ubicacion";
let catalogo = [];      // se llena con el JSON
let registros = [];     // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// switch: devuelve el nombre visible de cada categoría
function nombreCategoria(categoria) {
  switch (categoria) {
    case "guitarra":
      return "Guitarra";
    case "piano":
      return "Piano";
    case "canto":
      return "Canto";
    default:
      return categoria;
  }
}


// ---------- 1. Catálogo
function mostrarCatalogo() {
  // a) elegidos = catalogo.filter(…) según filtro.value ("todos" o categoría)
  // b) destacado = catalogo.find(…) con x.destacado
  // c) vaciar la lista (innerHTML = "") y recorrer elegidos con for…of:
  //    crear un <li> con: nombre · categoría · precio
  //    si NO está disponible: classList.add("agotado") y agregar " (agotado)"
  //    si es el destacado: classList.add("destacado") y prepend;
  //    si no, append
  // d) disponibles = elegidos.filter(…); suma con reduce; promedio redondeado
  // e) resumen: "N disponibles · promedio ₡X"

  const valorFiltro = filtro ? filtro.value : "todos";
  const elegidos =
    valorFiltro === "todos"
      ? catalogo
      : catalogo.filter((clase) => clase.categoria === valorFiltro);

  const destacado = elegidos.find((clase) => clase.destacado === true);

  listaCatalogo.innerHTML = "";

  for (const clase of elegidos) {
    const li = document.createElement("li");
    const catTexto = nombreCategoria(clase.categoria);
    const sufijoAgotado = clase.disponible ? "" : " (agotado)";
    li.textContent = `${clase.nombre} · ${catTexto} · ${colones(clase.precio)}${sufijoAgotado}`;

    if (!clase.disponible) {
      li.classList.add("agotado");
    }

    if (destacado && clase.codigo === destacado.codigo) {
      li.classList.add("destacado");
      const marca = document.createElement("span");
      marca.textContent = " ★ Recomendado";
      li.appendChild(marca);
      listaCatalogo.prepend(li);
    } else {
      listaCatalogo.append(li);
    }
  }

  const disponibles = elegidos.filter((clase) => clase.disponible);
  const suma = disponibles.reduce((acc, clase) => acc + clase.precio, 0);
  const promedio =
    disponibles.length > 0 ? Math.round(suma / disponibles.length) : 0;

  resumenCatalogo.textContent = `${disponibles.length} disponibles · promedio ${colones(promedio)}`;
}




function llenarSelect() {
  selItem.innerHTML = "";
  const disponibles = catalogo.filter((clase) => clase.disponible);

  for (const clase of disponibles) {
    const option = document.createElement("option");
    option.value = clase.codigo;
    option.textContent = `${clase.nombre} (${colones(clase.precio)})`;
    selItem.append(option);
  }

}

// ---------- 2. Formulario
function registroDelFormulario() {
  const item = catalogo.find((clase) => clase.codigo === selItem.value) || catalogo[0];
  const nombreLimpio = cliente.value.trim();
  const cantNum = Number(cantidad.value);
  return new Registro(nombreLimpio, item, cantNum, extra.checked);
}

function revisarFormulario() {
  // nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  // classList.toggle("error", …) en el nombre si escribió algo muy corto
  // enviar.disabled = … (apagado si algo no está bien)
  // estimado: "Total estimado: ₡…" con registroDelFormulario().total()

  const nombreLimpio = cliente.value.trim();
  const nombreOk = nombreLimpio.length >= 3;
  const cantidadOk = Number(cantidad.value) >= 1;

  const mostrarErrorNombre = nombreLimpio.length > 0 && !nombreOk;
  cliente.classList.toggle("error", mostrarErrorNombre);

  enviar.disabled = !(nombreOk && cantidadOk);

  if (catalogo.length > 0 && selItem.value) {
    const regTemp = registroDelFormulario();
    estimado.textContent = `Total estimado: ${colones(regTemp.total())}`;
  } else {
    estimado.textContent = `Total estimado: ${colones(0)}`;
  }
}


// Pista: addEventListener "input" en cliente y cantidad;
// "change" en item, extra y filtro

cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);
extra.addEventListener("change", revisarFormulario);
selItem.addEventListener("change", revisarFormulario);
filtro.addEventListener("change", revisarFormulario);



// ---------- 3. Historial
function mostrarRegistros() {
  // Vaciar la lista y crear un <li> por registro con r.resumen()
}

function guardarRegistros() {
  // localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))
}

function cargarRegistros() {
  // getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)
}

// Pista: evento "submit" del formulario: preventDefault, crear, push,
// guardar, mostrar, reset y revisarFormulario()

// ---------- 4. Geolocalización
function mostrarUbicacion(u) {
  // "Ubicación guardada: lat, lng · fecha"
}

// Pista: click en #ubicar: revisar "geolocation" in navigator,
// getCurrentPosition(éxito, error). En el éxito: objeto { lat, lng, fecha },
// setItem con JSON.stringify y mostrarUbicacion. En el error: el mensaje.

// ---------- Inicio
// a) Si hay ubicación guardada, mostrarla
// b) cargarRegistros() y mostrarRegistros()
// c) fetch("data/clases.json") → respuesta.json() →
//    catalogo = datos.clases;
//    mostrarCatalogo(); llenarSelect(); revisarFormulario();
