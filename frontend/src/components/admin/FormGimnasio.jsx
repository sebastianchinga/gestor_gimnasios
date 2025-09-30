import { useEffect, useState } from "react"
import Alerta from "../Alerta"
import useModal from "../../hooks/useModal"
import clienteAxios from "../../config/axios";

const FormGimnasio = ({ agregarGimnasio, gimnasioEdit }) => {

    const { cerrarModal, modal } = useModal();

    // Campos a enviar
    const [id, setId] = useState(null)
    const [nombre, setNombre] = useState('')
    const [slug, setSlug] = useState('')
    const [direccion, setDireccion] = useState('')
    const [telefono, setTelefono] = useState('')

    // Alerta
    const [alerta, setAlerta] = useState({});

    useEffect(() => {
        if (nombre) {
            setSlug(nombre.toLocaleLowerCase().split(" ").join('-'))
        }
    }, [nombre])

    useEffect(() => {
        if (!modal) {
            setNombre('')
            setSlug('')
            setDireccion('')
            setTelefono('')
        }
    }, [modal])

    useEffect(() => {
        if (gimnasioEdit) {
            setId(gimnasioEdit.id)
            setNombre(gimnasioEdit.nombre ?? '')
            setSlug(gimnasioEdit.slug ?? '')
            setDireccion(gimnasioEdit.direccion ?? '')
            setTelefono(gimnasioEdit.telefono ?? '')
        }
    }, [gimnasioEdit])

    // Agregar/Editar gimnasio
    const handleSubmit = async (e) => {
        e.preventDefault();

        if ([nombre, slug, direccion, telefono].includes("")) {
            setAlerta({
                msg: 'Completa los campos',
                error: true
            })
            return;
        }

        if (id) {
            try {
                const { data } = await clienteAxios.put(`/gimnasios/${id}`, { nombre, slug, direccion, telefono });
                agregarGimnasio(prew => prew.map(p => p.id === data.id ? data : p))
            } catch (error) {
                setAlerta({
                    msg: error.response.data.msg,
                    error: true
                })
            }
        } else {
            try {
                const { data } = await clienteAxios.post('/gimnasios', { nombre, slug, direccion, telefono });
                agregarGimnasio(prew => [...prew, data])
            } catch (error) {
                setAlerta({
                    msg: error.response.data.msg,
                    error: true
                })
            }
        }

        cerrarModal()

        setAlerta({})
    }

    const { msg } = alerta;

    return (
        <form className="p-6 space-y-4" onSubmit={handleSubmit}>
            {msg && <Alerta alerta={alerta} />}
            {/* Nombre */}
            <div>
                <label htmlFor="gym-name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre del Gimnasio
                </label>
                <input
                    value={nombre}
                    onChange={e => setNombre(e.target.value)}
                    type="text"
                    name="nombre"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                    placeholder="Ingresa el nombre del gimnasio"
                />
            </div>
            {/* Slug */}
            <div>
                <label htmlFor="gym-slug" className="block text-sm font-medium text-gray-700 mb-2">
                    Slug (URL amigable)
                </label>
                <input
                    value={slug}
                    type="text"
                    id="gym-slug"
                    name="slug"
                    disabled
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
                    placeholder="Se genera automáticamente"
                />
            </div>
            {/* Dirección */}
            <div>
                <label htmlFor="gym-address" className="block text-sm font-medium text-gray-700 mb-2">
                    Dirección
                </label>
                <textarea
                    value={direccion}
                    onChange={e => setDireccion(e.target.value)}
                    id="gym-address"
                    name="direccion"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 resize-none"
                    placeholder="Ingresa la dirección completa"
                />
            </div>
            {/* Teléfono */}
            <div>
                <label htmlFor="gym-phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono
                </label>
                <input
                    type="tel"
                    value={telefono}
                    onChange={e => setTelefono(e.target.value)}
                    id="gym-phone"
                    name="telefono"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                    placeholder="+1 234-567-8900"
                />
            </div>
            {/* Modal Footer */}
            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                    type="button"
                    onClick={cerrarModal}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-1 transition duration-200"
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition duration-200"
                >
                    Crear Gimnasio
                </button>
            </div>
        </form>
    )
}

export default FormGimnasio