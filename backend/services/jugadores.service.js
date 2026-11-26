import { ObjectId } from "mongodb";
import db from "../config/database.js";

const jugadores = db.collection("jugadores");

export async function getJugadores(filtros = {}) {
    const query = {};

    if (filtros.liga) query.liga = filtros.liga;
    if (filtros.posicion) query.posicion = filtros.posicion;

    return jugadores.find(query).toArray();
}

export async function getJugadorById(id) {
    return jugadores.findOne({ _id: new ObjectId(id) });
}

export async function getJugadoresByClub(clubId) {
    return jugadores.find({ clubId: new ObjectId(clubId) }).toArray();
}

export async function createJugador(jugador) {
    const nuevo = { ...jugador, clubId: new ObjectId(jugador.clubId) };
    const result = await jugadores.insertOne(nuevo);
    return { ...nuevo, _id: result.insertedId };
}

export async function updateJugador(id, datos) {
    if (datos.clubId) datos.clubId = new ObjectId(datos.clubId);

    return jugadores.findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: datos },
        { returnDocument: "after" }
    );
}

export async function deleteJugador(id) {
    const result = await jugadores.deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
}