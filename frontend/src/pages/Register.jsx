import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Campo from "../components/Campo.jsx";
import Mensaje from "../components/Mensaje.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { validarRegistro } from "../utils/validaciones.js";

export default function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [datos, setDatos] = useState({ nombre: "", email: "", password: "" });
    const [errores, setErrores] = useState({});
    const [errorApi, setErrorApi] = useState("");

    const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

    async function enviar(e) {
        e.preventDefault();
        const errs = validarRegistro(datos);
        setErrores(errs);
        if (Object.keys(errs).length) return;
        try {
            setErrorApi("");
            await register(datos);
            navigate("/admin");
        } catch (err) {
            setErrorApi(err.message);
        }
    }

    return (
        <form className="form auth" onSubmit={enviar} noValidate>
            <h1>Registrarse</h1>
            <Campo label="Nombre" error={errores.nombre}><input name="nombre" value={datos.nombre} onChange={cambiar} /></Campo>
            <Campo label="Email" error={errores.email}><input type="email" name="email" value={datos.email} onChange={cambiar} /></Campo>
            <Campo label="Contraseña" error={errores.password}><input type="password" name="password" value={datos.password} onChange={cambiar} /></Campo>
            <Mensaje>{errorApi}</Mensaje>
            <button type="submit">Crear cuenta</button>
            <p>¿Ya tenés cuenta? <Link to="/login">Ingresá</Link></p>
        </form>
    );
}
