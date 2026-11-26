import { useEffect, useState } from "react";
import LigaCard from "../components/LigaCard.jsx";
import Mensaje from "../components/Mensaje.jsx";
import { getLigas } from "../services/ligas.service.js";

export default function Home() {
    const [ligas, setLigas] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        getLigas().then(setLigas).catch((e) => setError(e.message));
    }, []);

    return (
        <>
            <h1>Elegí una liga</h1>
            <Mensaje>{error}</Mensaje>
            <div className="grid">
                {ligas.map((l) => <LigaCard key={l.slug} liga={l} />)}
            </div>
        </>
    );
}
