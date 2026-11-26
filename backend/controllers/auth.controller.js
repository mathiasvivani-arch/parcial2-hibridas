import * as authService from "../services/auth.service.js";
import { validarUsuario } from "../models/usuario.model.js";

// REGISTRO DE USUARIOS
export async function register(req, res) {
    try {
        const datos = req.body ?? {};
        const errores = validarUsuario(datos);

        if (errores.length) {
            return res.status(400).json({ errores });
        }

        const usuario = await authService.registerUser({
            nombre: datos.nombre.trim(),
            email: datos.email.trim().toLowerCase(),
            password: datos.password
        });

        if (!usuario) {
            return res.status(409).json({
                error: "El email ya está registrado"
            });
        }

        res.status(201).json({
            mensaje: "Usuario registrado correctamente",
            usuario
        });

    } catch (error) {
        res.status(500).json({
            error: "Error al registrar el usuario"
        });
    }
}

// INICIO DE SESIÓN
export async function login(req, res) {
    try {
        const { email, password } = req.body ?? {};

        if (!email || !password) {
            return res.status(400).json({
                error: "Email y contraseña son obligatorios"
            });
        }

        const resultado = await authService.loginUser(
            email.trim().toLowerCase(),
            password
        );

        if (!resultado) {
            return res.status(401).json({
                error: "Email o contraseña incorrectos"
            });
        }

        res.json(resultado);

    } catch (error) {
        res.status(500).json({
            error: "Error al iniciar sesión"
        });
    }
}

