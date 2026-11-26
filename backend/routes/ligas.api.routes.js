import { Router } from "express";
import { LIGAS } from "../config/ligas.js";

const router = Router();

// Listado público de ligas
router.get("/", (req, res) => res.json(LIGAS));

export default router;
