import { imagenUrl } from "../services/api.js";

export default function ClubCard({ club, ligaNombre }) {
    return (
        <article className="card club-card">
            <img className="escudo-grande" src={imagenUrl(club.imagen)} alt={club.nombre} />
            <div className="info">
                <h2>{club.nombre}</h2>
                <p>País: {club.pais}</p>
                {ligaNombre && <p>Liga: {ligaNombre}</p>}
                <p className="descripcion">{club.descripcion}</p>
            </div>
        </article>
    );
}
