const PRECIO_EXTRA = 6000;
const CANTIDAD_DESCUENTO = 3;
const PORCENTAJE_DESCUENTO = 10;

class Registro {
  constructor(cliente, item, cantidad, extra = false, fecha = new Date().toISOString()) {

    //Pasamos a 
    this.cliente = cliente;
    this.item = item;
    this.cantidad = Number(cantidad);
    this.extra = Boolean(extra);
    this.fecha = fecha || new Date().toISOString();
  }
//Lo que hacemos aqui es que con la funcion subtotal tomamos el precio del item y lo multiplicamos con cantidad para returnar el resultadado
  subtotal() {
    return this.item.precio * this.cantidad;
  }

//Aqui le decimos a la funcion que si cantidad llega a ser mayor o igual a la cantidad de descuento, vamos a redondear el porcentaje .
  descuento() {
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      return Math.round((this.subtotal() * PORCENTAJE_DESCUENTO) / 100);
    }
    return 0;
  }

  total() {
    const montoExtra = this.extra ? PRECIO_EXTRA : 0;
    return this.subtotal() - this.descuento() + montoExtra;
  }

  resumen() {
    const totalFormateado = this.total().toLocaleString("es-CR");
    const fechaFormateada = new Date(this.fecha).toLocaleDateString("es-CR");
    return `${this.cliente} · ${this.cantidad} × ${this.item.nombre} · ₡${totalFormateado} · ${fechaFormateada}`;
  }
}


