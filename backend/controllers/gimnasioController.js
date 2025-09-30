import Gimnasio from "../models/Gimnasio.js"
import Rol from "../models/Rol.js";
import Usuario from "../models/Usuario.js";

export const crear = async (req, res) => {
    const gimnasio = new Gimnasio(req.body);

    try {
        const resultado = await gimnasio.save();
        res.json(resultado);
    } catch (error) {
        res.status(400).json({ msg: error });
    }
}

export const listar = async (req, res) => {
    const gimnasios = await Gimnasio.findAll();
    if (gimnasios.length < 0) {
        const error = new Error('No hay gimnasios disponibles');
        return res.status(400).json({ msg: error.message })
    }
    res.json(gimnasios);
}

export const encontrar = async (req, res) => {
    const { id } = req.params;
    const gimnasio = await Gimnasio.findOne({ where: { id } });

    if (!gimnasio) {
        const error = new Error('Este gimnasio no existe');
        return res.status(400).json({ msg: error.message })
    }

    res.json(gimnasio);
}

export const actualizar = async (req, res) => {
    const { nombre, direccion, telefono } = req.body
    const { id } = req.params;
    const gimnasio = await Gimnasio.findOne({ where: { id } });

    if (!gimnasio) {
        const error = new Error('Este gimnasio no existe');
        return res.status(400).json({ msg: error.message })
    }

    // Actualizando los campos
    gimnasio.nombre = nombre || gimnasio.nombre;
    gimnasio.direccion = direccion || gimnasio.direccion;
    gimnasio.telefono = telefono || gimnasio.telefono;

    try {
        const resultado = await gimnasio.save();
        res.json(resultado);
    } catch (error) {
        res.status(400).json({ msg: error });
    }
}

export const eliminar = async (req, res) => {
    const { id } = req.params;
    const gimnasio = await Gimnasio.findOne({ where: { id } });

    if (!gimnasio) {
        const error = new Error('Este gimnasio no existe');
        return res.status(400).json({ msg: error.message })
    }

    try {
        await gimnasio.destroy();
        res.json({ msg: 'Gimnasio eliminado' })
    } catch (error) {
        res.status(400).json({ msg: error });
    }
}

export const cambiarEstado = async (req, res) => {
    const { id } = req.params;
    const gimnasio = await Gimnasio.findOne({ where: { id } });

    if (!gimnasio) {
        const error = new Error('Este gimnasio no existe');
        return res.status(400).json({ msg: error.message })
    }

    gimnasio.estado = !gimnasio.estado;
    try {
        const resultado = await gimnasio.save();
        res.json(resultado);
    } catch (error) {
        res.status(400).json({ msg: error });
    }
}

export const encontrarSlug = async (req, res) => {
    const { slug } = req.params;
    const gimnasio = await Gimnasio.findOne({where: {slug}, attributes: {exclude: ['createdAt', 'updatedAt']}});
    res.json(gimnasio);
}