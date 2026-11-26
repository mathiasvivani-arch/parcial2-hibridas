import db from "./config/database.js";

const link = (nombre) =>
    `https://www.transfermarkt.com/schnellsuche/ergebnis/schnellsuche?query=${encodeURIComponent(nombre)}`;

const clubes = [
    { nombre: "Manchester City", liga: "premier", pais: "Inglaterra", descripcion: "Club de Mánchester, dominador de la Premier League en los últimos años.", imagen: "/img/city.webp" },
    { nombre: "Liverpool", liga: "premier", pais: "Inglaterra", descripcion: "Club histórico de Inglaterra, famoso por Anfield y su himno You'll Never Walk Alone.", imagen: "/img/liv.png" },
    { nombre: "Real Madrid", liga: "laliga", pais: "España", descripcion: "El club con más Champions League de la historia.", imagen: "/img/real.svg" },
    { nombre: "Barcelona", liga: "laliga", pais: "España", descripcion: "Club catalán conocido por su escuela La Masía.", imagen: "/img/barca.png" },
    { nombre: "Inter", liga: "seriea", pais: "Italia", descripcion: "Club de Milán, uno de los grandes de la Serie A.", imagen: "/img/inter.webp" },
    { nombre: "Bayern Múnich", liga: "bundesliga", pais: "Alemania", descripcion: "El club más ganador de la Bundesliga.", imagen: "/img/bayer.png" },
    { nombre: "Boca Juniors", liga: "argentina", pais: "Argentina", descripcion: "Club de La Boca, Buenos Aires. Juega en La Bombonera.", imagen: "/img/boca.webp" },
    { nombre: "River Plate", liga: "argentina", pais: "Argentina", descripcion: "Club de Núñez, Buenos Aires. Juega en el Monumental.", imagen: "/img/river.webp" },
    { nombre: "Racing Club", liga: "argentina", pais: "Argentina", descripcion: "Club de Avellaneda, conocido como La Academia.", imagen: "/img/racing.webp" },
];

const jugadores = [
    { nombre: "Erling Haaland", club: "Manchester City", pais: "Noruega", posicion: "delantero", imagen: "/img/haaland.webp" },
    { nombre: "Rodri", club: "Manchester City", pais: "España", posicion: "mediocampista", imagen: "/img/rodri.webp" },
    { nombre: "Alexis Mac Allister", club: "Liverpool", pais: "Argentina", posicion: "mediocampista", imagen: "/img/macallister.webp" },
    { nombre: "Virgil van Dijk", club: "Liverpool", pais: "Países Bajos", posicion: "defensor", imagen: "/img/vandijk.webp" },
    { nombre: "Kylian Mbappé", club: "Real Madrid", pais: "Francia", posicion: "delantero", imagen: "/img/mbappe.webp" },
    { nombre: "Thibaut Courtois", club: "Real Madrid", pais: "Bélgica", posicion: "arquero", imagen: "/img/courtois.webp" },
    { nombre: "Lamine Yamal", club: "Barcelona", pais: "España", posicion: "delantero", imagen: "/img/yamal.webp" },
    { nombre: "Pedri", club: "Barcelona", pais: "España", posicion: "mediocampista", imagen: "/img/pedri.webp" },
    { nombre: "Lautaro Martínez", club: "Inter", pais: "Argentina", posicion: "delantero", imagen: "/img/martinez.webp" },
    { nombre: "Nicolò Barella", club: "Inter", pais: "Italia", posicion: "mediocampista", imagen: "/img/barella.webp" },
    { nombre: "Harry Kane", club: "Bayern Múnich", pais: "Inglaterra", posicion: "delantero", imagen: "/img/kane.webp" },
    { nombre: "Jamal Musiala", club: "Bayern Múnich", pais: "Alemania", posicion: "mediocampista", imagen: "/img/musiala.webp" },
    { nombre: "Leandro Paredes", club: "Boca Juniors", pais: "Argentina", posicion: "mediocampista", imagen: "/img/paredes.jpg" },
    { nombre: "Thiago Almada", club: "River Plate", pais: "Argentina", posicion: "mediocampista", imagen: "/img/almadagallina.jpg" },
];

await db.collection("jugadores").deleteMany({});
await db.collection("clubes").deleteMany({});

const { insertedIds } = await db.collection("clubes").insertMany(clubes);

const clubPorNombre = {};
clubes.forEach((club, i) => (clubPorNombre[club.nombre] = { _id: insertedIds[i], liga: club.liga }));

await db.collection("jugadores").insertMany(
    jugadores.map(({ club, ...jugador }) => ({
        ...jugador,
        clubId: clubPorNombre[club]._id,
        liga: clubPorNombre[club].liga,
        link: link(jugador.nombre),
    }))
);

console.log(`Cargados ${clubes.length} clubes y ${jugadores.length} jugadores`);
process.exit(0);