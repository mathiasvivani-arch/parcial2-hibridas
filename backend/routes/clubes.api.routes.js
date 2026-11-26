import { Router } from "express";
import * as controller from "../controllers/clubes.api.controller.js";
import { verificarToken } from "../middleware/auth.middleware.js";

const router = Router();

// Consultas públicas
router.get("/", controller.getClubes);
router.get("/:id", controller.getClubById);
router.get("/:id/jugadores", controller.getJugadoresDelClub);

// Operaciones protegidas con JWT
router.post("/", verificarToken, controller.createClub);
router.put("/:id", verificarToken, controller.updateClub);
router.delete("/:id", verificarToken, controller.deleteClub);

export default router;

