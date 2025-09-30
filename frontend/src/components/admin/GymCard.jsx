import { Link } from "react-router-dom"
import clienteAxios from "../../config/axios"
import { useState } from "react"

const GymCard = ({ gimnasio, onChangeState, showModal }) => {
    const [dropdown, setDropdown] = useState(false);
    const { nombre, slug, direccion, telefono, estado } = gimnasio

    const cambiarEstado = async (gimnasio) => {
        try {
            const { data } = await clienteAxios.put(`/gimnasios/cambiar-estado/${gimnasio.id}`);
            onChangeState(prew => prew.map(p => p.id === data.id ? data : p))
        } catch (error) {
            onChangeState(prew)
        }
    }

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            {/* Header with name and status */}
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                        {nombre}
                    </h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${estado ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {estado ? 'Activo' : 'Inactivo'}
                    </span>
                </div>

                <div className="relative">
                    <button
                        onClick={()  => setDropdown(!dropdown)}
                        className="p-1 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-1 transition duration-200">
                        <svg
                            className="w-5 h-5 text-gray-400"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                        </svg>
                    </button>
                    {/* Dropdown Menu */}
                    <div id="gym-menu-${gym.id}"
                        className={`absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50 ${!dropdown && 'hidden'}`}
                    >
                        <button onClick={() => showModal(gimnasio)} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition duration-200 flex items-center"
                        >
                            <svg
                                className="w-4 h-4 mr-3 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                />
                            </svg>
                            Editar
                        </button>
                        <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition duration-200 flex items-center"
                        >
                            <svg
                                className="w-4 h-4 mr-3 text-red-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                            </svg>
                            Eliminar
                        </button>
                    </div>
                </div>


            </div>
            {/* Gym details */}
            <div className="space-y-3 mb-6">
                <div className="flex items-start">
                    <svg
                        className="w-4 h-4 text-gray-400 mt-0.5 mr-2 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                    </svg>
                    <p className="text-sm text-gray-600">
                        {direccion}
                    </p>
                </div>
                <div className="flex items-center">
                    <svg
                        className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                    </svg>
                    <p className="text-sm text-gray-600">
                        {telefono}
                    </p>
                </div>
            </div>
            {/* Action buttons */}
            <div className="flex gap-2">
                {estado ? (
                    <>
                        <Link className="flex-1 px-3 py-2 text-center text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition duration-200" to={slug}>
                            Ver Clientes
                        </Link>
                        <button
                            onClick={() => cambiarEstado(gimnasio)}
                            className="flex-1 px-3 py-2 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 transition duration-200"
                        >
                            Desactivar
                        </button>
                    </>
                ) : (
                    <button
                        onClick={() => cambiarEstado(gimnasio)}
                        className="w-full px-3 py-2 text-sm font-medium text-green-600 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1 transition duration-200"
                    >
                        Activar
                    </button>
                )}


            </div>
        </div >
    )
}

export default GymCard