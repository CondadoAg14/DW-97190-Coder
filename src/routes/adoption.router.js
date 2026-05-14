import { Router } from "express"

import {
  getAdoptions,
  createAdoption
} from "../controllers/adoption.controller.js"

const router = Router()

/**
 * @swagger
 * /api/adoptions:
 *   get:
 *     summary: Obtener todas las adopciones
 *     tags:
 *       - Adoptions
 *     responses:
 *       200:
 *         description: Lista de adopciones obtenida correctamente
 */
router.get("/", getAdoptions)

/**
 * @swagger
 * /api/adoptions/{uid}/{pid}:
 *   post:
 *     summary: Crear una adopción
 *     tags:
 *       - Adoptions
 *     parameters:
 *       - in: path
 *         name: uid
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: pid
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       201:
 *         description: Adopción creada correctamente
 *       400:
 *         description: Error de validación
 */
router.post("/:uid/:pid", createAdoption)

export default router