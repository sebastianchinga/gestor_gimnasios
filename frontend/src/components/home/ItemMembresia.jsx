import clienteAxios from "../../config/axios"

const ItemMembresia = ({ membresia, onEdit, updateMembresias }) => {

    const eliminar = async (membresia) => {
        try {
            const {data} = await clienteAxios.delete(`/membresias/${membresia.id}`);
            updateMembresias(prew => prew.filter(p => p.id !== membresia.id))
        } catch (error) {
            updateMembresias(prew)
        }
    }

    return (
        <tr className="membership-row">
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {membresia.nombre}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {membresia.duracion} días
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                S/. {membresia.precio}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex justify-end space-x-2">
                    <button
                        onClick={() => onEdit(membresia)}
                        className="text-blue-600 hover:text-blue-900 p-1 rounded"
                        title="Editar"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            ></path>
                        </svg>
                    </button>
                    <button
                        onClick={() => eliminar(membresia)}
                        className="text-red-600 hover:text-red-900 p-1 rounded"
                        title="Eliminar"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            ></path>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    )
}

export default ItemMembresia