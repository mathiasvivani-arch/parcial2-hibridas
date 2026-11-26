import { request } from "./api.js";

export const getLigas = () => request("/api/ligas");
