import { layout, escape } from "./layout.js";
import { LIGAS } from "../config/ligas.js";

export function homeView() {
    const tarjetas = LIGAS.map(
        (liga) => `
        <a class="card liga" href="/liga/${liga.slug}">
            <img src="${escape(liga.imagen)}" alt="${escape(liga.nombre)}">
            <span>${liga.nombre}</span>
        </a>`
    ).join("");

    return layout("Inicio", `<h1>Ligas</h1><div class="grid">${tarjetas}</div>`);
}

export function ligaView(liga, jugadores, clubesPorId) {
    const tarjetas = jugadores.map((jugador) => {
        const club = clubesPorId[String(jugador.clubId)];
        return `
        <article class="card">
            <img src="${escape(jugador.imagen)}" alt="${escape(jugador.nombre)}">
            <div class="info">
                <h2>${escape(jugador.nombre)}</h2>
                <p class="club">
                    ${club ? `<img class="escudo" src="${escape(club.imagen)}" alt="${escape(club.nombre)}">` : ""}
                    <strong>Club:</strong> ${escape(club?.nombre ?? "Sin club")}
                </p>
                <p><strong>Posición:</strong> ${escape(jugador.posicion)}</p>
                <p><strong>País:</strong> ${escape(jugador.pais)}</p>
                <p><a href="${escape(jugador.link)}" target="_blank">Ver en Transfermarkt</a></p>
            </div>
        </article>`;
    }).join("");

    const contenido = jugadores.length
        ? `<div class="grid">${tarjetas}</div>`
        : "<p>No hay jugadores en esta liga.</p>";

    return layout(liga.nombre, `<h1>${liga.nombre}</h1>${contenido}`);
}

export function notFoundView(mensaje) {
    return layout("No encontrado", `<h1>404</h1><p>${escape(mensaje)}</p><p><a href="/">Volver al inicio</a></p>`);
}