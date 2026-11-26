// Cliente HTTP base: único lugar donde se usa fetch.
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3333";

export function getToken() {
    return localStorage.getItem("token");
}

export async function request(path, { method = "GET", body, auth = false } = {}) {
    const headers = {};
    if (body) headers["Content-Type"] = "application/json";
    if (auth) {
        const token = getToken();
        if (token) headers.Authorization = `Bearer ${token}`;
    }

    let res;
    try {
        res = await fetch(`${API_URL}${path}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
        });
    } catch {
        throw new Error("No se pudo conectar con el servidor");
    }

    if (res.status === 204) return null;

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        const mensaje = data.errores?.join(". ") || data.error || "Error en la solicitud";
        const error = new Error(mensaje);
        error.status = res.status;
        throw error;
    }

    return data;
}

// Las imágenes del backend vienen como /img/xxx.webp
export function imagenUrl(ruta = "") {
    return ruta.startsWith("/") ? `${API_URL}${ruta}` : ruta;
}
