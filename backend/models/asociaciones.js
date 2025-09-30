import Gimnasio from "./Gimnasio.js";
import Membresia from "./Membresia.js";
import Usuario from "./Usuario.js";
import Rol from "./Rol.js";
import Asistencia from "./Asistencia.js";

// Gimnasio - Membresia: Uno a muchos
Gimnasio.hasMany(Membresia, {foreignKey: 'gimnasio_id', onDelete: 'CASCADE', onUpdate: 'CASCADE'});
Membresia.belongsTo(Gimnasio, {foreignKey: 'gimnasio_id', onDelete: 'CASCADE', onUpdate: 'CASCADE'});

// Usuario - Gimnasio: Uno a muchos
Gimnasio.hasMany(Usuario, {foreignKey: 'gimnasio_id', onDelete: 'CASCADE', onUpdate: 'CASCADE'});
Usuario.belongsTo(Gimnasio, {foreignKey: 'gimnasio_id', onDelete: 'CASCADE', onUpdate: 'CASCADE'});

// Usuario - Rol: Uno a muchos
Rol.hasMany(Usuario, {foreignKey: 'rol_id', onDelete: 'CASCADE', onUpdate: 'CASCADE'});
Usuario.belongsTo(Rol, {foreignKey: 'rol_id', onDelete: 'CASCADE', onUpdate: 'CASCADE'});

// Usuario - Asistencias: Uno a muchos
Usuario.hasMany(Asistencia, {foreignKey: 'usuario_id', onDelete: 'CASCADE', onUpdate: 'CASCADE'});
Asistencia.belongsTo(Usuario, {foreignKey: 'usuario_id', onDelete: 'CASCADE', onUpdate: 'CASCADE'});

// Usuario - Membresias: Uno a muchos
Membresia.hasMany(Usuario, {foreignKey: 'membresia_id', onDelete: 'CASCADE', onUpdate: 'CASCADE'});
Usuario.belongsTo(Membresia, {foreignKey: 'membresia_id', onDelete: 'CASCADE', onUpdate: 'CASCADE'});