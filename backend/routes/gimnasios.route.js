import { Router } from "express";
import { actualizar, cambiarEstado, crear, eliminar, encontrar, encontrarSlug, listar } from "../controllers/gimnasioController.js";
// import checkAuth from "../middlewares/authMiddleware.js";

const router = Router();

router.route('/').get(listar).post(crear); // Crear y listar gimnasios
router.get('/:slug', encontrarSlug); // Encontrar un gimnasio por slug
router.route('/:id').get(encontrar).put(actualizar).delete(eliminar); // Actualizar y eliminar gimnasio
router.put('/cambiar-estado/:id', cambiarEstado); // Cambiar estado de gimnasio


export default router