import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import JugadorCard from "../components/JugadorCard.jsx";
import Mensaje from "../components/Mensaje.jsx";
import { getLigas } from "../services/ligas.service.js";
import { getClubes } from "../services/clubes.service.js";
import { getJugadores } from "../services/jugadores.service.js";
import { POSICIONES } from "../utils/validaciones.js";

export default function Liga() {
    const { slug } = useParams();
    const [liga, setLiga] = useState(null);
    const [jugadores, setJugadores] = useState([]);
    const [clubes, setClubes] = useState({});
    const [posicion, setPosicion] = useState("");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        setCargando(true);
        setError("");
        Promise.all([getLigas(), getClubes(), getJugadores({ liga: slug, posicion })])
            .then(([ligas, clubesLista, jugadoresLista]) => {
                setLiga(ligas.find((l) => l.slug === slug) || null);
                setClubes(Object.fromEntries(clubesLista.map((c) => [c._id, c])));
                setJugadores(jugadoresLista);
            })
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
    }, [slug, posicion]);

    if (cargando) return <p>Cargando...</p>;
    if (error) return <Mensaje>{error}</Mensaje>;
    if (!liga) return <Mensaje>Esa liga no existe</Mensaje>;

    return (
        <>
            <h1>{liga.nombre}</h1>
            <div className="filtro">
                <label>Posición: </label>
                <select value={posicion} onChange={(e) => setPosicion(e.target.value)}>
                    <option value="">Todas</option>
                    {POSICIONES.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
            </div>
            {jugadores.length === 0 && <p>No hay jugadores para mostrar.</p>}
            <div className="grid">
                {jugadores.map((j) => <JugadorCard key={j._id} jugador={j} club={clubes[j.clubId]} />)}
            </div>
        </>
    );
}
