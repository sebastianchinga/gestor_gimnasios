import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import db from './config/db.js';
import usuariosRouter from './routes/usuarios.route.js';
import gimnasiosRouter from './routes/gimnasios.route.js';
import rolesRouter from './routes/roles.route.js';
import Asistencia from './models/Asistencia.js';
import Gimnasio from './models/Gimnasio.js';
import Usuario from './models/Usuario.js';
import Rol from './models/Rol.js';
import Membresia from './models/Membresia.js';
import './models/asociaciones.js';
import membresiaRouter from './routes/membresias.route.js';

dotenv.config()

const app = express();

app.use(express.json());

db.authenticate().then(() => console.log('DB conectada')).catch(error => console.log(error));
db.sync().then(() => console.log('Tablas creadas')).catch(e => console.log(e))

const urlPermitidos = [process.env.URL_BACKEND];
const corsOptions = {
    origin: function(origin, callback) {
        if (!origin || urlPermitidos.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error('No permitido por CORS'))
        }
    },
    credentials: true
}


app.use(cors(corsOptions));

app.use('/api/usuarios', usuariosRouter);
app.use('/api/gimnasios', gimnasiosRouter);
app.use('/api/roles', rolesRouter);
app.use('/api/membresias', membresiaRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('Servidor corriendo en', `http://localhost:${PORT}`)
})