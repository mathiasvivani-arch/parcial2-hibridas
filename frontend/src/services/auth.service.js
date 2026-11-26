import { request } from "./api.js";

export const register = (datos) => request("/api/auth/register", { method: "POST", body: datos });
export const login = (datos) => request("/api/auth/login", { method: "POST", body: datos });
