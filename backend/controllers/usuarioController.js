import generarJWT from "../helpers/generarJWT.js";
import Gimnasio from "../models/Gimnasio.js";
import Membresia from "../models/Membresia.js";
import Rol from "../models/Rol.js";
import Usuario from "../models/Usuario.js";

export const login = async (req, res) => {
    const { email, password } = req.body;

    const usuario = await Usuario.findOne({
        where: { email },
        include: [{ model: Gimnasio, required: false }, { model: Rol, required: false }]
    });

    if (!usuario) {
        const error = new Error('Este usuario no existe');
        return res.status(400).json({ msg: error.message });
    }

    if (usuario.gimnasio?.id) {
        if (!usuario.gimnasio.estado) {
            const error = new Error('El gimnasio que administras está deshabilitado');
            return res.status(400).json({ msg: error.message });
        }
    }

    if (await usuario.comprobarPassword(password, usuario.password)) {
        res.json({
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            superadmin: usuario.superadmin,
            gimnasio: usuario.gimnasio ?? null,
            rol: usuario.role ?? null,
            token: generarJWT(usuario.id)
        })
    } else {
        const error = new Error('El password es incorrecto');
        return res.status(400).json({ msg: error.message });
    }
}

export const registro = async (req, res) => {
    const { email, gimnasio_id } = req.body // Destructurando email y gimnasio_id del formulario
    const user = await Usuario.findOne({ where: { email } }); // Buscar usuario por e-mail
    // Si hay un usuario retornamos una respuesta con status 400
    if (user) {
        const errror = new Error('Este usuario ya se registró')
        return res.status(400).json({ msg: errror.message })
    }

    // Instanciamos un usuario con los datos del formulario
    const usuario = new Usuario(req.body);

    if (usuario.superadmin) { // Si el usuario si es superadmin colocamos gimnasio_id como null
        usuario.gimnasio_id = null
    } else { // Si el usuario no es superadmin validamos que el gimnasio_id exista

        const gimnasio = await Gimnasio.findOne({ where: { id: gimnasio_id } });

        if (!gimnasio) { // Si no hay gimnasio retornamos un status 400
            return res.status(400).json({ msg: 'Este gimnasio no existe' })
        }
    }

    try { // Intentamos guardar el usuario y respondemos un mensaje json
        await usuario.save();
        res.json({
            nombre: usuario.nombre,
            email: usuario.email,
            superadmin: usuario.superadmin,
            // rol: usuario.rol_id,
            token: generarJWT(usuario.id)
        });
    } catch (error) { // Si falla respondemos un status 400
        res.status(400).json({ msg: error });
    }
}

export const obtenerUsuarios = async (req, res) => {
    const { slug } = req.params;

    try {
        const gimnasio = await Gimnasio.findOne({ where: { slug } });
        const usuarios = await Usuario.findAll({
            where: { gimnasio_id: gimnasio.id }, attributes: { exclude: ['createdAt', 'updatedAt', 'membresia_id', 'gimnasio_id', 'rol_id'] }, include: [
                { model: Rol, required: false },
                { model: Membresia, required: false }
            ]
        })
        res.json(usuarios)
    } catch (error) {
        res.status(400).json({ msg: error })
    }
}

export const crearAdmin = async (req, res) => {
    const { email, rol_id } = req.body;
    const [userExiste, rolExiste] = await Promise.all([
        await Usuario.findOne({ where: { email } }),
        await Rol.findOne({ where: { id: rol_id } })
    ])

    if (userExiste) {
        const error = new Error('Este usuario ya está registrado');
        return res.status(400).json({ msg: error.message });
    }

    if (!rolExiste) {
        const error = new Error('Este rol no existe');
        return res.status(400).json({ msg: error.message });
    }

    const admin = new Usuario(req.body);
    try {
        const resultado = await admin.save();
        const respuesta = await Usuario.findOne({
            where: { id: resultado.id },
            attributes: { exclude: ['createdAt', 'updatedAt', 'rol_id', 'gimnasio_id', 'membresia_id'] },
            include: [
                { model: Rol, required: true },
                { model: Membresia, required: false }
            ]
        })
        res.json(respuesta);
    } catch (error) {
        res.status(400).json({ msg: 'Hubo un error al guardar' })
    }

}

export const crearCliente = async (req, res) => {
    const { email, rol_id, membresia_id } = req.body;
    const [usuarioExiste, rolExiste, membresiaExiste] = await Promise.all([
        await Usuario.findOne({ where: { email } }),
        await Rol.findOne({ where: { id: rol_id } }),
        await Membresia.findOne({ where: { id: membresia_id } })
    ])

    if (usuarioExiste) {
        const error = new Error('Este usuario ya está registrado');
        return res.status(400).json({ msg: error.message });
    }

    if (!rolExiste) {
        const error = new Error('Este rol no existe');
        return res.status(400).json({ msg: error.message });
    }

    if (!membresiaExiste) {
        const error = new Error('Esta membresia no existe');
        return res.status(400).json({ msg: error.message });
    }

    const cliente = new Usuario(req.body);
    try {
        const clienteGuardado = await cliente.save();
        const resultado = await Usuario.findOne({
            where: { id: clienteGuardado.id },
            attributes: { exclude: ['createdAt', 'updatedAt', 'rol_id', 'gimnasio_id', 'membresia_id'] },
            include: [
                { model: Rol, required: true },
                { model: Membresia, required: false }
            ]
        })
        res.json(resultado)
    } catch (error) {
        res.status(400).json({ msg: 'Hubo un error al guardar' })
    }
}

export const actualizarUsuario = async (req, res) => {
    const { id, nombre, email, password, gimnasio_id, rol_id, membresia_id } = req.body;
    const user = await Usuario.findOne({ where: { id } });

    user.nombre = nombre || user.nombre;
    user.email = email || user.email;
    user.password = password || user.password;
    user.gimnasio_id = gimnasio_id || user.gimnasio_id;
    user.rol_id = rol_id || user.rol_id;

    if (user.rol_id === 1) {
        user.membresia_id = null;
    } else {
        user.membresia_id = membresia_id || user.membresia_id
    }

    try {
        const userUpdated = await user.save();
        const resultado = await Usuario.findOne({
            where: { id: userUpdated.id },
            attributes: { exclude: ['createdAt', 'updatedAt', 'gimnasio_id', 'rol_id', 'membresia_id'] },
            include: [
                { model: Rol, required: true },
                { model: Membresia, required: false }
            ]
        })
        res.json(resultado)
    } catch (error) {
        res.status(400).json({ msg: 'Hubo un error al actualizar' })
    }
}

export const eliminarUsuario = async (req, res) => {
    const { id } = req.params;
    const user = await Usuario.findOne({ where: { id } });

    if (!user) {
        const error = new Error('Este usuario no existe');
        return res.status(400).json({ msg: error.message })
    }

    try {
        await user.destroy();
        res.json({ msg: 'Usuario eliminado' })
    } catch (error) {
        res.status(400).json({ msg: 'Hubo un error al eliminar' })
    }
}

export const obtenerClientes = async (req, res) => {
    const { id } = req.params;
    try {
        const clientes = await Usuario.findAll({
            where: { gimnasio_id: id, rol_id: 2 },
            attributes: { exclude: ['createdAt', 'updatedAt', 'gimnasio_id', 'rol_id', 'membresia_id'] },
            include: [
                { model: Rol, required: true },
                { model: Membresia, required: true }
            ]
        });
        res.json(clientes);
    } catch (error) {

    }
}

export const perfil = async (req, res) => {
    const { usuario } = req;

    const resultado = await Usuario.findOne({
        where: { id: usuario.id }, attributes: { exclude: ['gimnasio_id', 'rol_id', 'membresia_id', 'createdAt', 'updatedAt', 'password'] }, include: [
            {
                model: Gimnasio,
                required: false
            },
            {
                model: Rol,
                required: false
            }
        ]
    });
    res.json(resultado);

}