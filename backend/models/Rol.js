import db from "../config/db.js";
import { DataTypes } from "sequelize";

const Rol = db.define('roles', {
    nombre: {
        type: DataTypes.STRING(45),
        allowNull: false
    }
}, {
    timestamps: true
})

export default Rol;