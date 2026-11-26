import { useState } from "react";
import Campo from "./Campo.jsx";
import Mensaje from "./Mensaje.jsx";
import { validarClub } from "../utils/validaciones.js";

const VACIO = { nombre: "", pais: "", liga: "", imagen: "", descripcion: "" };

function pick({ nombre, pais, liga, imagen, descripcion }) {
    return { nombre, pais, liga, imagen, descripcion };
}

export default function ClubForm({ inicial, ligas, onGuardar, onCancelar }) {
    const [datos, setDatos] = useState(inicial ? { ...VACIO, ...pick(inicial) } : VACIO);
    const [errores, setErrores] = useState({});
    const [errorApi, setErrorApi] = useState("");

    const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

    async function enviar(e) {
        e.preventDefault();
        const errs = validarClub(datos);
        setErrores(errs);
        if (Object.keys(errs).length) return;
        try {
            setErrorApi("");
            await onGuardar(datos);
        } catch (err) {
            setErrorApi(err.message);
        }
    }

    return (
        <form className="form" onSubmit={enviar} noValidate>
            <h3>{inicial ? "Editar club" : "Nuevo club"}</h3>
            <Campo label="Nombre" error={errores.nombre}><input name="nombre" value={datos.nombre} onChange={cambiar} /></Campo>
            <Campo label="País" error={errores.pais}><input name="pais" value={datos.pais} onChange={cambiar} /></Campo>
            <Campo label="Liga" error={errores.liga}>
                <select name="liga" value={datos.liga} onChange={cambiar}>
                    <option value="">Seleccionar...</option>
                    {ligas.map((l) => <option key={l.slug} value={l.slug}>{l.nombre}</option>)}
                </select>
            </Campo>
            <Campo label="Imagen (ej: /img/city.webp)" error={errores.imagen}><input name="imagen" value={datos.imagen} onChange={cambiar} /></Campo>
            <Campo label="Descripción" error={errores.descripcion}><textarea name="descripcion" rows="3" value={datos.descripcion} onChange={cambiar} /></Campo>
            <Mensaje>{errorApi}</Mensaje>
            <div className="acciones">
                <button type="submit">Guardar</button>
                {onCancelar && <button type="button" className="secundario" onClick={onCancelar}>Cancelar</button>}
            </div>
        </form>
    );
}
