import { useState } from "react";
import Campo from "./Campo.jsx";
import Mensaje from "./Mensaje.jsx";
import { validarJugador, POSICIONES } from "../utils/validaciones.js";

const VACIO = { nombre: "", pais: "", clubId: "", posicion: "", imagen: "", link: "" };

function pick({ nombre, pais, clubId, posicion, imagen, link }) {
    return { nombre, pais, clubId: String(clubId), posicion, imagen, link };
}

export default function JugadorForm({ inicial, clubes, onGuardar, onCancelar }) {
    const [datos, setDatos] = useState(inicial ? { ...VACIO, ...pick(inicial) } : VACIO);
    const [errores, setErrores] = useState({});
    const [errorApi, setErrorApi] = useState("");

    const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

    async function enviar(e) {
        e.preventDefault();
        const errs = validarJugador(datos);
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
            <h3>{inicial ? "Editar jugador" : "Nuevo jugador"}</h3>
            <Campo label="Nombre" error={errores.nombre}><input name="nombre" value={datos.nombre} onChange={cambiar} /></Campo>
            <Campo label="País" error={errores.pais}><input name="pais" value={datos.pais} onChange={cambiar} /></Campo>
            <Campo label="Club" error={errores.clubId}>
                <select name="clubId" value={datos.clubId} onChange={cambiar}>
                    <option value="">Seleccionar...</option>
                    {clubes.map((c) => <option key={c._id} value={c._id}>{c.nombre}</option>)}
                </select>
            </Campo>
            <Campo label="Posición" error={errores.posicion}>
                <select name="posicion" value={datos.posicion} onChange={cambiar}>
                    <option value="">Seleccionar...</option>
                    {POSICIONES.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
            </Campo>
            <Campo label="Imagen (ej: /img/haaland.webp)" error={errores.imagen}><input name="imagen" value={datos.imagen} onChange={cambiar} /></Campo>
            <Campo label="Link (Transfermarkt)" error={errores.link}><input name="link" value={datos.link} onChange={cambiar} /></Campo>
            <Mensaje>{errorApi}</Mensaje>
            <div className="acciones">
                <button type="submit">Guardar</button>
                {onCancelar && <button type="button" className="secundario" onClick={onCancelar}>Cancelar</button>}
            </div>
        </form>
    );
}
