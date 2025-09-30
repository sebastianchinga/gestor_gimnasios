import { Router } from "express";
import { crear, listar } from "../controllers/rolController.js";

const router = Router();

router.route('/').get(listar).post(crear);


export default router