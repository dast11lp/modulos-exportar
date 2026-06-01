class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

    calcularTotal() {
        return this.precio + (this.precio * 0.19);
    }

    aplicarDescuento(descuento) {
        return this.precio - (this.precio * descuento);
    }

    resumen() {
        return `
    Nombre:      ${this.nombre}
    Categoria:   ${this.categoria}
    Precio base; ${this.precio}
    `
    }

    tarjeta() {
        return `
    Nombre: ${this.nombre}
    Categoria: ${this.categoria}
    Precio IVA ${this.calcularTotal()}
    `
    }
}

const producto1 = new Producto("Shampoo", 8000, "Higiene Personal");
const producto2 = new Producto("Pila", 8000, "Consumo");

console.log(producto1.precio);
console.log(producto1.tarjeta());
console.log(producto1.calcularTotal());
console.log(producto1.aplicarDescuento(0.2));
console.log(producto1.precio);

console.log(producto2.precio);
console.log(producto2.tarjeta());
console.log(producto2.calcularTotal());
console.log(producto2.aplicarDescuento(0.1));
console.log(producto2.precio);



class ProductoDigital extends Producto {
    constructor(nombre, precio, licencia) {
        super(nombre, precio, "digital")
        this.licencia = licencia
    }

    calcularTotal() {
        return this.precio;
    }
}

console.log("Producto digital ------------------------------------------------");


const productoDigital = new ProductoDigital("Jedi Survivor", 120000, "De por vida")

console.log(productoDigital.calcularTotal());
console.log(producto1.tarjeta());
console.log(productoDigital.tarjeta());

export { Producto, ProductoDigital }
