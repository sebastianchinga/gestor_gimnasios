import { Router } from "express";
import { crear, editar, eliminar, filtrar, filtrarId, listar } from "../controllers/membresiaController.js";

const router = Router();

router.route('/').get(listar).post(crear)
router.route('/:id').put(editar).delete(eliminar).get(filtrarId)
router.get('/:slug', filtrar)

export default router