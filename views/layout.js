import { LIGAS } from "../config/ligas.js";

export function escape(texto = "") {
    return String(texto)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

export function layout(titulo, contenido) {
    const menu = LIGAS.map((liga) => `<a href="/liga/${liga.slug}">${liga.nombre}</a>`).join("");

    return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escape(titulo)} | Fútbol</title>
    <style>
        body { margin: 0; font-family: system-ui, sans-serif; background: #f4f6f4; color: #1b1f1b; }
        header { background: #14532d; padding: 1rem 2rem; }
        header a { color: #fff; text-decoration: none; margin-right: 1.25rem; }
        header .logo { font-weight: 700; margin-right: 2rem; }
        main { max-width: 1100px; margin: 0 auto; padding: 2rem 1rem; }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1.25rem; }
        .card { background: #fff; border-radius: 10px; overflow: hidden; box-shadow: 0 1px 4px rgba(0, 0, 0, .1); }
        .card img { width: 100%; display: block; aspect-ratio: 16 / 9; object-fit: cover; object-position: center top; }
        .card .info { padding: 1rem; }
        .card h2 { margin: 0 0 .5rem; font-size: 1.1rem; }
        .card p { margin: .25rem 0; }
        .card p.club { display: flex; align-items: center; gap: .4rem; }
        .card img.escudo { width: 22px; height: 22px; aspect-ratio: auto; object-fit: contain; display: inline-block; }
        .liga { display: flex; flex-direction: column; align-items: center; gap: .75rem; padding: 2rem 1rem; text-align: center; font-weight: 600; color: #14532d; text-decoration: none; }
        .liga img { width: 72px; height: 72px; aspect-ratio: auto; object-fit: contain; }
    </style>
</head>
<body>
    <header><nav><a class="logo" href="/">⚽ Fútbol</a>${menu}</nav></header>
    <main>${contenido}</main>
</body>
</html>`;
}