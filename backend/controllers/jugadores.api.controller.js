import { ObjectId } from "mongodb";
import * as service from "../services/jugadores.service.js";
import { getClubById } from "../services/clubes.service.js";

const CAMPOS = ["nombre", "clubId", "pais", "posicion", "imagen", "link"];

function validarJugador(body, parcial = false) {
    const errores = [];

    const extras = Object.keys(body).filter((campo) => !CAMPOS.includes(campo));
    if (extras.length) errores.push(`Campos no permitidos: ${extras.join(", ")}`);

    const aRevisar = parcial ? CAMPOS.filter((campo) => campo in body) : CAMPOS;
    const invalidos = aRevisar.filter((campo) => typeof body[campo] !== "string" || !body[campo].trim());
    if (invalidos.length) errores.push(`Campos vacíos o inválidos: ${invalidos.join(", ")}`);

    if (typeof body.imagen === "string" && !/^(https?:\/\/|\/img\/)/.test(body.imagen)) {
        errores.push("imagen debe empezar con http://, https:// o /img/");
    }

    if (typeof body.link === "string" && !/^https?:\/\//.test(body.link)) {
        errores.push("link debe empezar con http:// o https://");
    }

    if (body.clubId && !ObjectId.isValid(body.clubId)) {
        errores.push("clubId no es un id válido");
    }

    return errores;
}

export async function getJugadores(req, res) {
    const { liga, posicion } = req.query;
    const jugadores = await service.getJugadores({ liga, posicion });
    res.json(jugadores);
}

export async function getJugadorById(req, res) {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) return res.status(400).json({ error: "Id inválido" });

    const jugador = await service.getJugadorById(id);
    if (!jugador) return res.status(404).json({ error: "Jugador no encontrado" });

    res.json(jugador);
}

export async function createJugador(req, res) {
    const body = req.body ?? {};
    const errores = validarJugador(body);
    if (errores.length) return res.status(400).json({ errores });

    const club = await getClubById(body.clubId);
    if (!club) return res.status(404).json({ error: "El club no existe" });

    const jugador = await service.createJugador({ ...body, liga: club.liga });
    res.status(201).json(jugador);
}

export async function updateJugador(req, res) {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) return res.status(400).json({ error: "Id inválido" });

    const body = req.body ?? {};
    if (!Object.keys(body).length) return res.status(400).json({ error: "No se enviaron datos" });

    const errores = validarJugador(body, true);
    if (errores.length) return res.status(400).json({ errores });

    const datos = { ...body };

    if (body.clubId) {
        const club = await getClubById(body.clubId);
        if (!club) return res.status(404).json({ error: "El club no existe" });
        datos.liga = club.liga;
    }

    const jugador = await service.updateJugador(id, datos);
    if (!jugador) return res.status(404).json({ error: "Jugador no encontrado" });

    res.json(jugador);
}

export async function deleteJugador(req, res) {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) return res.status(400).json({ error: "Id inválido" });

    const eliminado = await service.deleteJugador(id);
    if (!eliminado) return res.status(404).json({ error: "Jugador no encontrado" });

    res.status(204).end();
}