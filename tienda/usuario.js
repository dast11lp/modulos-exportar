class Usuario {
    constructor(nombre, email, rol = "cliente") {
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;
    }

    saludo() {
        return `Saludos, mi nombre es ${this.nombre}`
    }

    desactivar() {
        this.activo = false;
        return `El usuario ${this.nombre} ha sido desactivado`;
    }

    resumen() {
        return `
    Nombre: ${this.nombre}
    Correo: ${this.email}
    Rol:    ${this.rol}
    Activa: ${this.activo}
    `
    }
}

const usuario1 = new Usuario("Carmelo", "cmelo@mail.com", "usuario");
const usuario2 = new Usuario("Carmen", "carmen@mail.com", "administrador");

console.log(usuario1.saludo());
console.log(usuario1.resumen());

console.log(usuario2.saludo());
console.log(usuario2.resumen());


class UsuarioVIP extends Usuario {
    constructor(nombre, email, membresia) {
        super(nombre, email, "cliente VIP")
        this.membresia = membresia
    }

    saludo() {
        return `Saludos, mi nombre es ${this.nombre}, mi nivel de membresía es ${this.membresia}`
    }

    beneficios() {
        return `
        ventajas de ser VIP son muchas 
        1.
        2.
        3.
        4.`
    }
}

console.log("Usuario VIP ------------------------");


const usuarioVIP1 = new UsuarioVIP("Marcos", "marcos@mail.com", "Gold") 

console.log(usuarioVIP1.resumen());
console.log(usuarioVIP1.saludo());
console.log(usuarioVIP1.desactivar());

export { Usuario, UsuarioVIP };