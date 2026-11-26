import { useEffect, useState, useCallback } from "react";
import ClubForm from "../components/ClubForm.jsx";
import JugadorForm from "../components/JugadorForm.jsx";
import Mensaje from "../components/Mensaje.jsx";
import { getLigas } from "../services/ligas.service.js";
import * as clubesService from "../services/clubes.service.js";
import * as jugadoresService from "../services/jugadores.service.js";

export default function Admin() {
    const [tab, setTab] = useState("jugadores");
    const [ligas, setLigas] = useState([]);
    const [clubes, setClubes] = useState([]);
    const [jugadores, setJugadores] = useState([]);
    const [editando, setEditando] = useState(null); // null | "nuevo" | objeto a editar
    const [error, setError] = useState("");

    const cargar = useCallback(async () => {
        try {
            const [l, c, j] = await Promise.all([
                getLigas(),
                clubesService.getClubes(),
                jugadoresService.getJugadores(),
            ]);
            setLigas(l);
            setClubes(c);
            setJugadores(j);
        } catch (e) {
            setError(e.message);
        }
    }, []);

    useEffect(() => { cargar(); }, [cargar]);

    function cambiarTab(nueva) {
        setTab(nueva);
        setEditando(null);
        setError("");
    }

    async function guardarClub(datos) {
        if (editando === "nuevo") await clubesService.createClub(datos);
        else await clubesService.updateClub(editando._id, datos);
        setEditando(null);
        await cargar();
    }

    async function guardarJugador(datos) {
        if (editando === "nuevo") await jugadoresService.createJugador(datos);
        else await jugadoresService.updateJugador(editando._id, datos);
        setEditando(null);
        await cargar();
    }

    async function eliminar(servicio, id, nombre) {
        if (!window.confirm(`¿Eliminar "${nombre}"?`)) return;
        try {
            setError("");
            await servicio(id);
            await cargar();
        } catch (e) {
            setError(e.message);
        }
    }

    const nombreClub = (id) => clubes.find((c) => c._id === id)?.nombre ?? "-";

    return (
        <>
            <h1>Administración</h1>
            <div className="tabs">
                <button className={tab === "jugadores" ? "activo" : ""} onClick={() => cambiarTab("jugadores")}>Jugadores</button>
                <button className={tab === "clubes" ? "activo" : ""} onClick={() => cambiarTab("clubes")}>Clubes</button>
            </div>
            <Mensaje>{error}</Mensaje>

            {editando ? (
                tab === "clubes" ? (
                    <ClubForm inicial={editando === "nuevo" ? null : editando} ligas={ligas} onGuardar={guardarClub} onCancelar={() => setEditando(null)} />
                ) : (
                    <JugadorForm inicial={editando === "nuevo" ? null : editando} clubes={clubes} onGuardar={guardarJugador} onCancelar={() => setEditando(null)} />
                )
            ) : (
                <>
                    <button onClick={() => setEditando("nuevo")}>+ Nuevo {tab === "clubes" ? "club" : "jugador"}</button>
                    <table>
                        <thead>
                            {tab === "clubes" ? (
                                <tr><th>Nombre</th><th>País</th><th>Liga</th><th></th></tr>
                            ) : (
                                <tr><th>Nombre</th><th>Club</th><th>Posición</th><th>País</th><th></th></tr>
                            )}
                        </thead>
                        <tbody>
                            {tab === "clubes"
                                ? clubes.map((c) => (
                                    <tr key={c._id}>
                                        <td>{c.nombre}</td><td>{c.pais}</td><td>{c.liga}</td>
                                        <td className="acciones">
                                            <button className="secundario" onClick={() => setEditando(c)}>Editar</button>
                                            <button className="peligro" onClick={() => eliminar(clubesService.deleteClub, c._id, c.nombre)}>Eliminar</button>
                                        </td>
                                    </tr>
                                ))
                                : jugadores.map((j) => (
                                    <tr key={j._id}>
                                        <td>{j.nombre}</td><td>{nombreClub(j.clubId)}</td><td>{j.posicion}</td><td>{j.pais}</td>
                                        <td className="acciones">
                                            <button className="secundario" onClick={() => setEditando(j)}>Editar</button>
                                            <button className="peligro" onClick={() => eliminar(jugadoresService.deleteJugador, j._id, j.nombre)}>Eliminar</button>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </>
            )}
        </>
    );
}
