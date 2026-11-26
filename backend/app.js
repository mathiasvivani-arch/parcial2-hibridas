import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import { connectDB } from "./config/database.js";
import authRoutes from "./routes/auth.routes.js";
import clubesApiRoutes from "./routes/clubes.api.routes.js";
import jugadoresApiRoutes from "./routes/jugadores.api.routes.js";
import ligasApiRoutes from "./routes/ligas.api.routes.js";

const app = express();
const PORT = process.env.PORT || 3333;

const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(cors());
app.use(express.json());

// Imágenes estáticas (escudos, jugadores, ligas)
app.use("/img", express.static(path.join(__dirname, "../img")));

app.use("/api/auth", authRoutes);
app.use("/api/ligas", ligasApiRoutes);
app.use("/api/clubes", clubesApiRoutes);
app.use("/api/jugadores", jugadoresApiRoutes);

// 404 en JSON
app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

// Manejo de errores (JSON mal formado, errores inesperados)
app.use((err, req, res, next) => {
    console.error(err);
    const status = err.status || 500;
    res.status(status).json({ error: status === 500 ? "Error interno del servidor" : err.message });
});

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Servidor iniciado en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Error al conectar con MongoDB:", error);
    });
