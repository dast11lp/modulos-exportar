import { Usuario, UsuarioVIP } from "./usuario.js";
import { Producto, ProductoDigital } from "./producto.js";


const clienteRegular = new Usuario ("Pedro","pedro@mail.com");
const administrador = new Usuario ("Jacobo","jacobo@mai.com","administrador");
const usuarioVIP = new UsuarioVIP ("Juan", "juan@mail.com", "Platinum");

const jabon = new Producto("Jabón",5000, "higiene personal");
const leche = new Producto("Leche",6000, "lacteos");

const videojuego = new Producto ("Age of Empire", 45000, "videojuego");
const spotify = new Producto ("Spotify", 45000, "musica");

console.log(clienteRegular.desactivar());
console.log(clienteRegular.resumen());

console.log(leche.aplicarDescuento(0.05));

console.log(jabon.tarjeta());
console.log(leche.tarjeta());
console.log(videojuego.tarjeta());
console.log(spotify.tarjeta());

console.log(jabon.resumen());
console.log(leche.resumen());
console.log(videojuego.resumen());
console.log(spotify.resumen());

console.log(jabon.tarjeta());
console.log(leche.tarjeta());
console.log(videojuego.tarjeta());
console.log(spotify.tarjeta());

console.log(clienteRegular.resumen());
console.log(administrador.resumen());
console.log(usuarioVIP.resumen());





