import db from "../config/db.js";
import bcrypt from 'bcrypt'
import { DataTypes } from "sequelize";
import Gimnasio from "./Gimnasio.js";
import Rol from "./Rol.js";
import Membresia from "./Membresia.js";

const Usuario = db.define('usuarios', {
    nombre: {
        type: DataTypes.STRING(45),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(45),
        unique: true,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING(60),
        allowNull: false
    },
    superadmin: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    gimnasio_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: Gimnasio,
            key: 'id'
        }
    },
    rol_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: Rol,
            key: 'id'
        }
    },
    membresia_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: Membresia,
            key: 'id'
        }
    }
}, {
    timestamps: true
})

Usuario.beforeCreate(async (user) => {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
})

Usuario.prototype.comprobarPassword = async (passwordForm, passwordHash) => {
    return await bcrypt.compare(passwordForm, passwordHash);
}

export default Usuario