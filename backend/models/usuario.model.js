export function validarUsuario(datos) {
    const errores = [];

    if (!datos.nombre || typeof datos.nombre !== "string" || !datos.nombre.trim()) {
        errores.push("El nombre es obligatorio");
    }

    if (!datos.email || typeof datos.email !== "string" || !datos.email.trim()) {
        errores.push("El email es obligatorio");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email)) {
        errores.push("El email no es válido");
    }

    if (!datos.password || typeof datos.password !== "string") {
        errores.push("La contraseña es obligatoria");
    } else if (datos.password.length < 6) {
        errores.push("La contraseña debe tener al menos 6 caracteres");
    }

    return errores;
}
