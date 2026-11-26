
import { ObjectId } from "mongodb";
import * as service from "../services/clubes.service.js";
import { getJugadoresByClub } from "../services/jugadores.service.js";
import { LIGAS as LISTA_LIGAS } from "../config/ligas.js";

const LIGAS = LISTA_LIGAS.map((liga) => liga.slug);
const CAMPOS = ["nombre", "imagen", "pais", "liga", "descripcion"];

function validarClub(body, parcial = false) {
    const errores = [];

    const extras = Object.keys(body).filter((campo) => !CAMPOS.includes(campo));
    if (extras.length) errores.push(`Campos no permitidos: ${extras.join(", ")}`);

    const aRevisar = parcial ? CAMPOS.filter((campo) => campo in body) : CAMPOS;

    const invalidos = aRevisar.filter(
        (campo) => typeof body[campo] !== "string" || !body[campo].trim()
    );

    if (invalidos.length) {
        errores.push(`Campos vacíos o inválidos: ${invalidos.join(", ")}`);
    }

    if (typeof body.imagen === "string" && !/^(https?:\/\/|\/img\/)/.test(body.imagen)) {
        errores.push("imagen debe empezar con http://, https:// o /img/");
    }

    if (body.liga && !LIGAS.includes(body.liga)) {
        errores.push(`La liga debe ser una de: ${LIGAS.join(", ")}`);
    }

    return errores;
}

export async function getClubes(req, res) {
    const clubes = await service.getClubes();
    res.json(clubes);
}

export async function getClubById(req, res) {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
        return res.status(400).json({ error: "Id inválido" });
    }

    const club = await service.getClubById(id);

    if (!club) {
        return res.status(404).json({ error: "Club no encontrado" });
    }

    res.json(club);
}

export async function createClub(req, res) {
    const body = req.body ?? {};
    const errores = validarClub(body);

    if (errores.length) {
        return res.status(400).json({ errores });
    }

    const club = await service.createClub(body);
    res.status(201).json(club);
}

export async function updateClub(req, res) {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
        return res.status(400).json({ error: "Id inválido" });
    }

    const body = req.body ?? {};

    if (!Object.keys(body).length) {
        return res.status(400).json({ error: "No se enviaron datos" });
    }

    const errores = validarClub(body, true);

    if (errores.length) {
        return res.status(400).json({ errores });
    }

    const club = await service.updateClub(id, body);

    if (!club) {
        return res.status(404).json({ error: "Club no encontrado" });
    }

    res.json(club);
}

export async function deleteClub(req, res) {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
        return res.status(400).json({ error: "Id inválido" });
    }

    const eliminado = await service.deleteClub(id);

    if (!eliminado) {
        return res.status(404).json({ error: "Club no encontrado" });
    }

    res.status(204).end();
}

export async function getJugadoresDelClub(req, res) {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
        return res.status(400).json({ error: "Id inválido" });
    }

    const club = await service.getClubById(id);

    if (!club) {
        return res.status(404).json({ error: "Club no encontrado" });
    }

    const jugadores = await getJugadoresByClub(id);
    res.json(jugadores);
}
