import { Link } from "react-router-dom";
import { imagenUrl } from "../services/api.js";

export default function LigaCard({ liga }) {
    return (
        <Link className="card liga" to={`/liga/${liga.slug}`}>
            <img src={imagenUrl(liga.imagen)} alt={liga.nombre} />
            <span>{liga.nombre}</span>
        </Link>
    );
}
