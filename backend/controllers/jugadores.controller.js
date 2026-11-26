import { LIGAS } from "../config/ligas.js";
import { getJugadores } from "../services/jugadores.service.js";
import { getClubes } from "../services/clubes.service.js";
import { homeView, ligaView, notFoundView } from "../views/jugadores.view.js";

export function home(req, res) {
    res.send(homeView());
}

export async function liga(req, res) {
    const liga = LIGAS.find((l) => l.slug === req.params.slug);
    if (!liga) return res.status(404).send(notFoundView("Esa liga no existe"));

    const [jugadores, clubes] = await Promise.all([
        getJugadores({ liga: liga.slug }),
        getClubes(),
    ]);

    const clubesPorId = Object.fromEntries(clubes.map((club) => [String(club._id), club]));

    res.send(ligaView(liga, jugadores, clubesPorId));
}