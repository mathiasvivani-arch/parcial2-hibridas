import { request } from "./api.js";

export const getClubes = () => request("/api/clubes");
export const getClub = (id) => request(`/api/clubes/${id}`);
export const getJugadoresDelClub = (id) => request(`/api/clubes/${id}/jugadores`);
export const createClub = (datos) => request("/api/clubes", { method: "POST", body: datos, auth: true });
export const updateClub = (id, datos) => request(`/api/clubes/${id}`, { method: "PUT", body: datos, auth: true });
export const deleteClub = (id) => request(`/api/clubes/${id}`, { method: "DELETE", auth: true });
