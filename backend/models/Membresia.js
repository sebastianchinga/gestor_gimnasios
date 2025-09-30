import db from "../config/db.js";
import { DataTypes } from "sequelize";
import Gimnasio from "./Gimnasio.js";

const Membresia = db.define('membresias', {
    nombre: {
        type: DataTypes.STRING(45),
        allowNull: false
    },
    duracion: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    precio: {
        type: DataTypes.DECIMAL(6, 2),
        allowNull: false
    },
    gimnasio_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Gimnasio,
            key: 'id'
        }
    }
}, {
    timestamps: true
})

export default Membresia