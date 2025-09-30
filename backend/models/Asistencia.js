import db from "../config/db.js";
import { DataTypes } from "sequelize";
import Usuario from "./Usuario.js";

const Asistencia = db.define('asistencias', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    usuario_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            key: 'id',
            model: Usuario
        }
    },
    fecha: {
        type: DataTypes.DATE,
        allowNull: false
    },
    hora_entrada: {
        type: DataTypes.TIME,
        allowNull: false
    },
    hora_salida: {
        type: DataTypes.TIME,
        allowNull: true
    }
}, {
    timestamps: false,
})

export default Asistencia