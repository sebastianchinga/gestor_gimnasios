import { useEffect, useRef, useState } from "react";
import useModal from "../../hooks/useModal"
import useAuth from "../../hooks/useAuth";
import clienteAxios from "../../config/axios";
import ItemMembresia from "../../components/home/ItemMembresia";
import FormMembresia from "../../components/home/FormMembresia";

const Membresias = () => {

    const { auth } = useAuth();
    const { modal, abrirModal, cerrarModal, setModal, modalRef } = useModal();

    const [membresias, setMembresias] = useState([]); // Array de membresias
    const [membresiaEdit, setMembresiaEdit] = useState({}); // Objeto que inicializa como null

    useEffect(() => {

        const obtenerMembresias = async () => {
            try {
                const { data } = await clienteAxios(`/membresias/${auth.gimnasio?.id}`);
                setMembresias(data)
            } catch (error) {
                setMembresias([])
            }
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalRef.current.classList.contains('flex')) {
                setModal(false)
            }
        })

        obtenerMembresias()
    }, [])

    const editar = (membresia) => {
        abrirModal()
        setMembresiaEdit(membresia)
    }

    return (
        <>
            {/* Main Content */}
            <main className="p-4 sm:p-6 lg:p-8">
                {/*  Cambiando estadísticas para membresías */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <svg
                                    className="w-6 h-6 text-blue-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">
                                    Total Membresías
                                </p>
                                <p className="text-2xl font-semibold text-gray-900">8</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <svg
                                    className="w-6 h-6 text-green-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                                    ></path>
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Más Popular</p>
                                <p className="text-2xl font-semibold text-gray-900">Premium</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-yellow-100 rounded-lg">
                                <svg
                                    className="w-6 h-6 text-yellow-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                                    ></path>
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Precio Promedio</p>
                                <p className="text-2xl font-semibold text-gray-900">$45</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <svg
                                    className="w-6 h-6 text-purple-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                                    />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">
                                    Ingresos Mensuales
                                </p>
                                <p className="text-2xl font-semibold text-gray-900">$8,920</p>
                            </div>
                        </div>
                    </div>
                </div>
                {/*  Cambiando tabla de clientes a membresías */}
                <div className="bg-white rounded-lg shadow">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <h2 className="text-lg font-medium text-gray-900 mb-4 sm:mb-0">
                                Lista de Membresías
                            </h2>
                            <div className="flex flex-col sm:flex-row gap-3">
                                {/* Barra de búsqueda */}
                                <div className="relative">
                                    <input type="text"
                                        placeholder="Buscar membresía..."
                                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                    <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                        />
                                    </svg>
                                </div>
                                {/* Botón de agregar membresia */}
                                <button onClick={abrirModal} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200 flex items-center"
                                >
                                    <svg
                                        className="w-5 h-5 mr-2"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                        />
                                    </svg>
                                    Agregar Membresía
                                </button>
                            </div>
                        </div>
                    </div>
                    {/*  Nueva tabla para membresías */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Nombre
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Duración
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Precio
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Acciones
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200" id="memberships-table-body">
                                {/* Sample data */}
                                {membresias.map(membresia => (
                                    <ItemMembresia updateMembresias={setMembresias} key={membresia.id} membresia={membresia} onEdit={editar} />
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/*  Modal para agregar/editar membresía */}
                <div ref={modalRef} className={`fixed inset-0 bg-black/50 z-50 ${modal ? 'flex' : 'hidden'} items-center justify-center p-4`}>
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                        <div className="flex items-center justify-between p-6 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">
                                Agregar Nueva Membresía
                            </h3>
                            <button onClick={cerrarModal}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>

                        {/* Formulario */}
                        <FormMembresia agregarMembresia={setMembresias} membresiaEdit={membresiaEdit} />
                    </div>
                </div>
            </main>
        </>

    )
}

export default Membresias