import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import Usuario from '../models/Usuario.js';
dotenv.config()

const checkAuth = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(" ")[1];
            const { id } = await jwt.verify(token, process.env.JWT_PALABRA_SECRETA);
            req.usuario = await Usuario.findByPk(id);
            return next();
        } catch (error) {
            return res.status(400).json({ msg: 'Hubo un error con el token' })
        }
    }

    if (!token) {
        return res.status(400).json({ msg: 'Token inexistente' });
    }

    next()

}

export default checkAuth