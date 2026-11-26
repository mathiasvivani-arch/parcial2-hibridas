import { Router } from "express";
import * as controller from "../controllers/jugadores.controller.js";

const router = Router();

router.get("/", controller.home);
router.get("/liga/:slug", controller.liga);

export default router;