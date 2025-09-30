import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useState } from "react";

const Header = () => {
    const [header, setHeader] = useState(false);
    const { auth, cerrarSesion } = useAuth();
    return (
        <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-2">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Dashboard - Usuarios del Gimnasio
                    </h1>
                    {/* User avatar and dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setHeader(!header)}
                            id="user-menu-button"
                            className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                        >
                            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                                <span className="text-white font-semibold text-sm">AD</span>
                            </div>
                            <span className="text-sm text-gray-700 font-medium">{auth?.nombre}</span>
                            <svg
                                className="w-4 h-4 text-gray-400 transition-transform duration-200"
                                id="dropdown-arrow"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                ></path>
                            </svg>
                        </button>
                        {/* Dropdown Menu */}
                        <div
                            id="user-dropdown"
                            className={`absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50 ${!header && 'hidden'}`}
                        >
                            <a
                                href="#"
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition duration-200"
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
                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                    />
                                </svg>
                                Ver Perfil
                            </a>
                            <Link>
                            
                            </Link>
                            <hr className="my-1 border-gray-200" />
                            <p onClick={cerrarSesion} 
                                className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition duration-200 cursor-pointer"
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
                                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                    ></path>
                                </svg>
                                Cerrar Sesión
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </header>

    )
}

export default Header