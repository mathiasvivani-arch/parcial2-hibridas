import { imagenUrl } from "../services/api.js";

export default function JugadorCard({ jugador, club }) {
    return (
        <article className="card">
            <img className="foto" src={imagenUrl(jugador.imagen)} alt={jugador.nombre} />
            <div className="info">
                <h2>{jugador.nombre}</h2>
                {club && (
                    <p className="club">
                        <img className="escudo" src={imagenUrl(club.imagen)} alt="" />
                        {club.nombre}
                    </p>
                )}
                <p>País: {jugador.pais}</p>
                <p>Posición: {jugador.posicion}</p>
                <a href={jugador.link} target="_blank" rel="noreferrer">Ver en Transfermarkt</a>
            </div>
        </article>
    );
}
