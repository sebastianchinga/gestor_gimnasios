import { useParams } from "react-router-dom"
import useModal from "../../hooks/useModal";
import { useEffect, useRef, useState } from "react";
import clienteAxios from "../../config/axios";
import ItemUsuario from "../../components/admin/ItemUsuario";
import FormUsuario from "../../components/admin/FormUsuario";

const Usuarios = () => {

    // Hook para la funcionalidad de abrir y cerrar modal
    const { modal, abrirModal, cerrarModal, modalRef } = useModal();

    // Valor de la url
    const { slug } = useParams();

    // Array de usuarios de un gimnasio
    const [usuarios, setUsuarios] = useState([]);

    const [usuarioEditar, setUsuarioEditar] = useState({});

    useEffect(() => {
        const cargarUsuarios = async () => {
            try {
                const { data } = await clienteAxios(`/usuarios/obtener-usuarios/${slug}`);
                setUsuarios(data);
            } catch (error) {
                setUsuarios([]);
            }
        }

        cargarUsuarios()
    }, [])

    const handleEdit = (user) => {
        abrirModal()
        setUsuarioEditar(user)
    }

    const eliminar = async (user) => {
        try {
            const {data} = await clienteAxios.delete(`/usuarios/${user.id}`);
            setUsuarios(prew => prew.filter(p => p.id !== user.id))
        } catch (error) {
            
        }
    }

    return (
        <>
            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Total Usuarios */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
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
                                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                                ></path>
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Usuarios</p>
                            <p className="text-2xl font-bold text-gray-900" id="total-users">
                                {usuarios.length}
                            </p>
                        </div>
                    </div>
                </div>
                {/* Administradores */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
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
                                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                ></path>
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Administradores</p>
                            <p className="text-2xl font-bold text-gray-900" id="admin-count">
                                1
                            </p>
                        </div>
                    </div>
                </div>
                {/* Membresias Premium/Full */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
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
                                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                                ></path>
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">
                                Membresías Premium
                            </p>
                            <p className="text-2xl font-bold text-gray-900" id="premium-count">
                                {usuarios.filter(user => user.membresia?.nombre === 'Plan Full' || user.membresia?.nombre === 'Plan Premium').length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Added create user button section */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Lista de Usuarios</h2>
                <button onClick={abrirModal}
                    className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition duration-200 flex items-center"
                >
                    <svg
                        className="w-4 h-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 4v16m8-8H4"
                        />
                    </svg>
                    Agregar Usuario
                </button>
            </div>
            {/* Users Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Usuario
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Email
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Rol
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Membresía
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Acciones
                                </th>
                            </tr>
                        </thead>
                        <tbody id="users-table-body" className="bg-white divide-y divide-gray-200">
                            {/* Users will be generated by JavaScript */}
                            {usuarios.map(usuario => (
                                <ItemUsuario onDelete={eliminar} onEdit={handleEdit} usuario={usuario} key={usuario.id} />
                            ))}

                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal create/edit user */}
            <div ref={modalRef} id="create-user-modal" className={`fixed inset-0 bg-black/50 z-50 ${modal ? 'flex' : 'hidden'} items-center justify-center p-4`}>
                <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                    {/* Modal Header */}
                    <div className="flex justify-between items-center p-6 border-b border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Agregar Nuevo Usuario
                        </h3>
                        <button
                            onClick={cerrarModal}
                            className="text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-1 rounded-lg p-1"
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                ></path>
                            </svg>
                        </button>
                    </div>

                    {/* Modal Body */}
                    <FormUsuario userEdit={usuarioEditar} agregarUsuario={setUsuarios} />
                </div>
            </div>

        </>

    )
}

export default Usuarios