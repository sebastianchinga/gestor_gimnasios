import Rol from "../models/Rol.js"

export const crear = async (req, res) => {
    const rol = new Rol(req.body);
    try {
        const resultado = await rol.save();
        res.json(resultado);
    } catch (error) {
        res.status(400).json({msg: error});
    }
}

export const listar = async (req, res) => {
    const roles = await Rol.findAll();

    if (roles.length <= 0) {
        const error = new Error('No hay roles disponibles');
        return res.status(400).json({msg: error.message});
    }

    res.json(roles)
}