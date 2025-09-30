import { Router } from "express";
import { actualizarUsuario, crearAdmin, crearCliente, eliminarUsuario, login, obtenerClientes, obtenerUsuarios, perfil, registro } from "../controllers/usuarioController.js";
import checkAuth from "../middlewares/authMiddleware.js";
import isAdmin from "../middlewares/isAdmin.js";

const router = Router();

router.post('/', login) // Login
router.post('/registrar', registro) // Registrar
router.get('/obtener-usuarios/:slug', obtenerUsuarios); // Obtener usuarios
router.post('/:slug/crear-admin', checkAuth, crearAdmin); // Crear un admin
router.post('/:slug/crear-cliente', checkAuth, crearCliente); // Crear un cliente
router.put('/:slug/actualizar-usuario', actualizarUsuario); // Actualizar usuario
router.delete('/:id', eliminarUsuario); // Eliminar usuario
router.get('/obtener-clientes/:id', obtenerClientes);

router.get('/perfil', checkAuth, perfil);

export default router