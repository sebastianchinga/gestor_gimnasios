import Rol from "../models/Rol.js"
import Usuario from "../models/Usuario.js"

const isAdmin = async (req, res, next) => {
    if (req.usuario.superadmin) {
        return next()
    }

    if (req.usuario.rol_id && !req.usuario.superadmin) {
        const user = await Usuario.findOne({
            where: { rol_id: req.usuario.rol_id }, include: [
                { model: Rol, required: true }
            ]
        })

        if (user.role.nombre === 'Administrador') {
            next()
        } else {
            return res.status(400).json({msg: 'No estás autorizado para hacer esta acción'})
        }
        
    } else {
        return res.status(400).json({msg: 'No tienes un rol asignado'})
    }
}

export default isAdmin