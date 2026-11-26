// Validaciones del frontend (replican las reglas del backend)
export const POSICIONES = ["arquero", "defensor", "mediocampista", "delantero"];

const vacio = (v) => typeof v !== "string" || !v.trim();
const urlImagen = /^(https?:\/\/|\/img\/)/;

export function validarRegistro({ nombre, email, password }) {
    const e = {};
    if (vacio(nombre)) e.nombre = "El nombre es obligatorio";
    if (vacio(email)) e.email = "El email es obligatorio";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "El email no es válido";
    if (!password) e.password = "La contraseña es obligatoria";
    else if (password.length < 6) e.password = "Debe tener al menos 6 caracteres";
    return e;
}

export function validarLogin({ email, password }) {
    const e = {};
    if (vacio(email)) e.email = "El email es obligatorio";
    if (!password) e.password = "La contraseña es obligatoria";
    return e;
}

export function validarClub(c) {
    const e = {};
    ["nombre", "pais", "descripcion"].forEach((k) => {
        if (vacio(c[k])) e[k] = "Campo obligatorio";
    });
    if (vacio(c.liga)) e.liga = "Elegí una liga";
    if (vacio(c.imagen)) e.imagen = "Campo obligatorio";
    else if (!urlImagen.test(c.imagen)) e.imagen = "Debe empezar con http://, https:// o /img/";
    return e;
}

export function validarJugador(j) {
    const e = {};
    ["nombre", "pais"].forEach((k) => {
        if (vacio(j[k])) e[k] = "Campo obligatorio";
    });
    if (vacio(j.clubId)) e.clubId = "Elegí un club";
    if (vacio(j.posicion)) e.posicion = "Elegí una posición";
    if (vacio(j.imagen)) e.imagen = "Campo obligatorio";
    else if (!urlImagen.test(j.imagen)) e.imagen = "Debe empezar con http://, https:// o /img/";
    if (vacio(j.link)) e.link = "Campo obligatorio";
    else if (!/^https?:\/\//.test(j.link)) e.link = "Debe empezar con http:// o https://";
    return e;
}
