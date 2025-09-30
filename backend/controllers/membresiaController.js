import Gimnasio from "../models/Gimnasio.js";
import Membresia from "../models/Membresia.js"

export const crear = async (req, res) => {
    const { gimnasio_id } = req.body
    const membresia = new Membresia(req.body);

    const resultado = await Gimnasio.findByPk(gimnasio_id);
    if (!resultado) {
        const error = new Error('Este gimnasio no existe');
        return res.status(400).json({ msg: error.message })
    }

    try {
        const membresiaSaved = await membresia.save();
        res.json(membresiaSaved);
    } catch (error) {
        res.status(400).json({ msg: 'No se pudo guardar la membresia' })
    }
}

export const listar = async (req, res) => {
    try {
        const membresias = await Membresia.findAll();
        res.json(membresias)
    } catch (error) {
        res.status(400).json({ msg: 'Hubo un error' })
    }

}

export const editar = async (req, res) => {
    const { nombre, duracion, precio } = req.body;
    const { id } = req.params;
    const membresia = await Membresia.findOne({ where: { id } });

    if (!membresia) {
        const error = new Error('Esta membresia no existe');
        return res.status(400).json({ msg: error.message })
    }

    membresia.nombre = nombre || membresia.nombre;
    membresia.duracion = duracion || membresia.duracion;
    membresia.precio = precio || membresia.precio;

    try {
        const membresiaUpdated = await membresia.save();
        res.json(membresiaUpdated);
    } catch (e) {
        const error = new Error('Hubo un error al editar');
        res.status(400).json({ msg: error.message })
    }

}

export const eliminar = async (req, res) => {
    const { id } = req.params;
    const membresia = await Membresia.findOne({ where: { id } });

    if (!membresia) {
        const error = new Error('Esta membresia no existe');
        return res.status(400).json({ msg: error.message })
    }

    try {
        await membresia.destroy();
        res.json({ msg: 'Membresia eliminada' })
    } catch (e) {
        const error = new Error('Hubo un error al elimninar');
        res.status(400).json({ msg: error.message })
    }
}

export const filtrar = async (req, res) => {
    const { slug } = req.params;
    const gimnasio = await Gimnasio.findOne({ where: { slug } });
    
    if (!gimnasio) {
        return res.status(400).json({msg: 'Este gimnasio no existe'})
    }
    
    if (!gimnasio.estado) {
        return res.status(400).json({msg: 'Este gimnasio está desactivado'})
    }

    const membresias = await Membresia.findAll({where: {gimnasio_id: gimnasio.id}});
    res.json(membresias);
}

export const filtrarId = async (req, res) => {
    const {id} = req.params;
    const membresias = await Membresia.findAll({where: {gimnasio_id: id}});
    res.json(membresias);
}