import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/database.js";

    const usuarios = db.collection("usuarios");

export async function registerUser(datos) {
    const email = datos.email.trim().toLowerCase();

    const usuarioExistente = await usuarios.findOne({ email });

    if (usuarioExistente) {
        return null;
    }

    const passwordEncriptada = await bcrypt.hash(datos.password, 10);

    const nuevoUsuario = {
    nombre: datos.nombre.trim(),
    email,
    password: passwordEncriptada
};

    const result = await usuarios.insertOne(nuevoUsuario);

    return {
        _id: result.insertedId,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email
    };
}

export async function loginUser(email, password) {
    email = email.trim().toLowerCase();
    const usuario = await usuarios.findOne({ email });

    if (!usuario) {
        return null;
    }

    const passwordCorrecta = await bcrypt.compare(
        password,
        usuario.password
    );

    if (!passwordCorrecta) {
        return null;
    }

    const token = jwt.sign(
        {
            id: usuario._id.toString(),
            email: usuario.email
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    return {
        usuario: {
            _id: usuario._id,
            nombre: usuario.nombre,
            email: usuario.email
        },
        token
    };
}
