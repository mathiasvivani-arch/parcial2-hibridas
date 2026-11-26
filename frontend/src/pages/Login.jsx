import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Campo from "../components/Campo.jsx";
import Mensaje from "../components/Mensaje.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { validarLogin } from "../utils/validaciones.js";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [datos, setDatos] = useState({ email: "", password: "" });
    const [errores, setErrores] = useState({});
    const [errorApi, setErrorApi] = useState("");

    const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

    async function enviar(e) {
        e.preventDefault();
        const errs = validarLogin(datos);
        setErrores(errs);
        if (Object.keys(errs).length) return;
        try {
            setErrorApi("");
            await login(datos.email, datos.password);
            navigate("/admin");
        } catch (err) {
            setErrorApi(err.message);
        }
    }

    return (
        <form className="form auth" onSubmit={enviar} noValidate>
            <h1>Ingresar</h1>
            <Campo label="Email" error={errores.email}><input type="email" name="email" value={datos.email} onChange={cambiar} /></Campo>
            <Campo label="Contraseña" error={errores.password}><input type="password" name="password" value={datos.password} onChange={cambiar} /></Campo>
            <Mensaje>{errorApi}</Mensaje>
            <button type="submit">Ingresar</button>
            <p>¿No tenés cuenta? <Link to="/registro">Registrate</Link></p>
        </form>
    );
}
