import { request } from "./api.js";

export function getJugadores({ liga, posicion } = {}) {
    const params = new URLSearchParams();
    if (liga) params.set("liga", liga);
    if (posicion) params.set("posicion", posicion);
    const query = params.toString();
    return request(`/api/jugadores${query ? `?${query}` : ""}`);
}
export const getJugador = (id) => request(`/api/jugadores/${id}`);
export const createJugador = (datos) => request("/api/jugadores", { method: "POST", body: datos, auth: true });
export const updateJugador = (id, datos) => request(`/api/jugadores/${id}`, { method: "PATCH", body: datos, auth: true });
export const deleteJugador = (id) => request(`/api/jugadores/${id}`, { method: "DELETE", auth: true });
