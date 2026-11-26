import { useEffect, useState } from "react";
import ClubCard from "../components/ClubCard.jsx";
import Mensaje from "../components/Mensaje.jsx";
import { getLigas } from "../services/ligas.service.js";
import { getClubes } from "../services/clubes.service.js";

export default function Clubes() {
    const [clubes, setClubes] = useState([]);
    const [ligas, setLigas] = useState([]);
    const [liga, setLiga] = useState("");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        Promise.all([getLigas(), getClubes()])
            .then(([ligasLista, clubesLista]) => {
                setLigas(ligasLista);
                setClubes(clubesLista);
            })
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
    }, []);

    if (cargando) return <p>Cargando...</p>;
    if (error) return <Mensaje>{error}</Mensaje>;

    const visibles = liga ? clubes.filter((c) => c.liga === liga) : clubes;
    const nombreLiga = (slug) => ligas.find((l) => l.slug === slug)?.nombre;

    return (
        <>
            <h1>Clubes</h1>
            <div className="filtro">
                <label>Liga: </label>
                <select value={liga} onChange={(e) => setLiga(e.target.value)}>
                    <option value="">Todas</option>
                    {ligas.map((l) => <option key={l.slug} value={l.slug}>{l.nombre}</option>)}
                </select>
            </div>
            {visibles.length === 0 && <p>No hay clubes para mostrar.</p>}
            <div className="grid">
                {visibles.map((c) => <ClubCard key={c._id} club={c} ligaNombre={nombreLiga(c.liga)} />)}
            </div>
        </>
    );
}
