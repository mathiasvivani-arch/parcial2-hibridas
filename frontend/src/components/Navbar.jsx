import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
    const { usuario, logout } = useAuth();
    const navigate = useNavigate();

    function salir() {
        logout();
        navigate("/");
    }

    return (
        <header className="navbar">
            <Link className="logo" to="/">⚽ Fútbol</Link>
            <nav>
                <NavLink to="/" end>Ligas</NavLink>
                <NavLink to="/clubes">Clubes</NavLink>
                {usuario ? (
                    <>
                        <NavLink to="/admin">Administrar</NavLink>
                        <span className="saludo">Hola, {usuario.nombre}</span>
                        <button className="btn-link" onClick={salir}>Salir</button>
                    </>
                ) : (
                    <>
                        <NavLink to="/login">Ingresar</NavLink>
                        <NavLink to="/registro">Registrarse</NavLink>
                    </>
                )}
            </nav>
        </header>
    );
}
