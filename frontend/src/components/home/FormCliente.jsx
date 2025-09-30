import { useEffect, useState } from "react";
import useModal from "../../hooks/useModal"
import useAuth from "../../hooks/useAuth";
import clienteAxios from "../../config/axios";
import Alerta from "../Alerta";

const FormCliente = ({ agregarCliente, clienteEdit }) => {

    // Hooks
    const { cerrarModal, modal } = useModal();
    const { auth } = useAuth();

    // Campos a enviar
    const [id, setId] = useState(null);
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [gimnasio_id, setGimnasioId] = useState(auth.gimnasio?.id);
    const [rol_id, setRolId] = useState(2);
    const [membresia_id, setMembresiaId] = useState('');

    // Rellenar las membresias
    const [membresias, setMembresias] = useState([]);

    // Alerta
    const [alerta, setAlerta] = useState({});

    useEffect(() => {
        const setearGimnasio = async () => {
            setGimnasioId(auth.gimnasio.id)
        }

        const obtenerMembresias = async () => {
            try {
                const { data } = await clienteAxios.get(`/membresias/${auth.gimnasio.id}`);
                setMembresias(data);
            } catch (error) {
                setMembresias([])
            }
        }

        setearGimnasio();
        obtenerMembresias()
    }, [])

    useEffect(() => {
        if (clienteEdit) {
            setId(clienteEdit.id)
            setNombre(clienteEdit.nombre ?? '')
            setEmail(clienteEdit.email ?? '')
            setPassword(clienteEdit.password ?? '')
            setMembresiaId(clienteEdit.membresia?.id ?? '')
        }
    }, [clienteEdit])

    useEffect(() => {
        if (!modal) {
            setId(null);
            setNombre('');
            setEmail('');
            setPassword('');
            setMembresiaId('');
        }
    }, [modal])

    const handleSubmit = async (e) => {
        e.preventDefault();

        if ([nombre, email, password, membresia_id].includes("")) {
            setAlerta({
                msg: 'Completa los campos',
                error: true
            })
        }

        const token = localStorage.getItem('token');
        if (!token) return;
        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        }



        if (id) {
            try {
                const { data } = await clienteAxios.put(`/usuarios/${auth.gimnasio?.slug}/actualizar-usuario`, { id, nombre, email, password, gimnasio_id, rol_id, membresia_id });
                agregarCliente(prew => prew.map(p => p.id === data.id ? data : p))
            } catch (error) {
                console.log(error.response.data);

            }
        } else {
            try {
                const { data } = await clienteAxios.post(`/usuarios/${auth.gimnasio.slug}/crear-cliente`, { nombre, email, password, gimnasio_id, rol_id, membresia_id }, config)
                agregarCliente(prew => [...prew, data])

            } catch (error) {
                console.log(error.response);
            }
        }

        cerrarModal();
        setId(null);
        setNombre('');
        setEmail('');
        setPassword('');
        setMembresiaId('');
    }

    const { msg } = alerta;

    return (
        <form onSubmit={handleSubmit} className="p-6">
            {msg && <Alerta alerta={alerta} />}
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nombre Completo
                    </label>
                    <input
                        value={nombre}
                        onChange={e => setNombre(e.target.value)}
                        type="text"
                        id="clientName"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                    </label>
                    <input
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        type="email"
                        id="clientEmail"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
                {!id && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            type="password"
                            id="clientEmail"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                )}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Membresía
                    </label>
                    <select
                        value={membresia_id}
                        onChange={e => setMembresiaId(e.target.value)}
                        id="clientMembership"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">Seleccionar membresía</option>
                        {membresias.map(membresia => (
                            <option key={membresia.id} value={membresia.id}>{membresia.nombre} - S/.{membresia.precio}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
                <button
                    type="button"
                    onClick={cerrarModal}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    Agregar Cliente
                </button>
            </div>
        </form>
    )
}

export default FormCliente