import db from "../config/db.js";
import { DataTypes } from "sequelize";

const Gimnasio = db.define('gimnasios', {
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    slug: {
        type: DataTypes.STRING(250),
        allowNull: false
    },
    direccion: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    telefono: {
        type: DataTypes.STRING(12),
        allowNull: false
    },
    estado: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        allowNull: false
    }
}, {
    timestamps: true
})

export default Gimnasio