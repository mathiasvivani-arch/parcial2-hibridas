import { createContext, useContext, useState } from "react";
import * as authService from "../services/auth.service.js";

const AuthContext = createContext(null);

function leerUsuario() {
    try {
        return JSON.parse(localStorage.getItem("usuario"));
    } catch {
        return null;
    }
}

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(leerUsuario);

    async function login(email, password) {
        const { usuario, token } = await authService.login({ email, password });
        localStorage.setItem("token", token);
        localStorage.setItem("usuario", JSON.stringify(usuario));
        setUsuario(usuario);
    }

    async function register(datos) {
        await authService.register(datos);
        await login(datos.email, datos.password);
    }

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        setUsuario(null);
    }

    return (
        <AuthContext.Provider value={{ usuario, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
