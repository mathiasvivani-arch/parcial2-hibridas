import { Router } from "express";
import * as controller from "../controllers/jugadores.api.controller.js";
import { verificarToken } from "../middleware/auth.middleware.js";

const router = Router();

// Consultas públicas
router.get("/", controller.getJugadores);
router.get("/:id", controller.getJugadorById);

// Operaciones protegidas con JWT
router.post("/", verificarToken, controller.createJugador);
router.patch("/:id", verificarToken, controller.updateJugador);
router.delete("/:id", verificarToken, controller.deleteJugador);

export default router;
