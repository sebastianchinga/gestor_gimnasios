import { useEffect, useState } from "react";
import { Link, Navigate, Outlet, useLocation } from "react-router-dom"
import useAuth from "../hooks/useAuth";

const HomeLayout = () => {

    const [dropdown, setDropdown] = useState(false);
    const { pathname } = useLocation();
    const [titulo, setTitulo] = useState('');
    const { cargando, auth, cerrarSesion } = useAuth();

    useEffect(() => {
        switch (pathname) {
            case '/dashboard':
                setTitulo('Dashboard Principal')
                break;
            case '/clientes':
                setTitulo('Gestion de Clientes')
                break;
            case '/membresias':
                setTitulo('Gestión de Membresías')
                break
            case '/asistencias':
                setTitulo('Gestión de Asistencias')
                break
            default:
                break;
        }
    }, [pathname])

    if (cargando) return 'cargando'

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Sidebar */}
            <div id="sidebar" className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform -translate-x-full transition-transform duration-300 ease-in-out lg:translate-x-0">
                <div className="flex items-center justify-center h-16 px-4 bg-blue-600 border-b border-blue-700">
                    <h1 className="text-xl font-bold text-white">FitZone</h1>
                </div>
                <nav className="mt-6 px-3">
                    <div className="space-y-1">
                        <Link to="/dashboard" className={`nav-button w-full flex items-center px-3 py-2 text-sm font-medium ${pathname === '/dashboard' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'} rounded-md  transition-colors duration-200 group`}>
                            <svg className={`w-5 h-5 mr-3 ${pathname === '/dashboard' ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
                                />
                            </svg>
                            Dashboard
                        </Link>

                        <Link to="/clientes" className={`nav-button w-full flex items-center px-3 py-2 text-sm font-medium ${pathname === '/clientes' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'} rounded-md  transition-colors duration-200 group`}>
                            <svg className={`w-5 h-5 mr-3 ${pathname === '/clientes' ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'}`}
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
                            Clientes
                        </Link>


                        <Link to="/membresias" className={`nav-button w-full flex items-center px-3 py-2 text-sm font-medium ${pathname === '/membresias' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'} rounded-md  transition-colors duration-200 group`}>
                            <svg className={`w-5 h-5 mr-3 ${pathname === '/membresias' ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'}`}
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
                            Membresías
                        </Link>

                        <Link to="/asistencias" className={`nav-button w-full flex items-center px-3 py-2 text-sm font-medium ${pathname === '/asistencias' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'} rounded-md  transition-colors duration-200 group`}>

                            <svg className={`w-5 h-5 mr-3 ${pathname === '/asistencias' ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            Asistencias
                        </Link>
                    </div>
                </nav>
            </div>

            {/* Mobile sidebar overlay */}
            <div id="sidebar-overlay" className="fixed inset-0 bg-black bg-opacity-50 z-40 hidden lg:hidden" />

            {/* Main content */}
            <div className="lg:ml-64">
                <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
                    <div className="px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-16">
                            <div className="flex items-center">
                                <button
                                    className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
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
                                            d="M4 6h16M4 12h16M4 18h16"
                                        />
                                    </svg>
                                </button>
                                <h1 className="ml-4 lg:ml-0 text-xl font-semibold text-gray-900">
                                    {titulo}
                                </h1>
                            </div>
                            {/* User avatar and dropdown */}
                            <div className="relative">
                                <button id="user-menu-button" onClick={() => setDropdown(!dropdown)}
                                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                                >
                                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                        <span className="text-white font-semibold text-sm">AD</span>
                                    </div>
                                    <span className="text-sm text-gray-700 font-medium hidden sm:block">
                                        Admin User
                                    </span>
                                    <svg className="w-4 h-4 text-gray-400 transition-transform duration-200" id="dropdown-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                {/* Dropdown Menu */}
                                <div
                                    id="user-dropdown"
                                    className={`absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50 ${!dropdown && 'hidden'}`}
                                >
                                    <a
                                        href="#"
                                        onclick="viewProfile()"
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
                                    <hr className="my-1 border-gray-200" />
                                    <a
                                        onClick={cerrarSesion}
                                        className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition duration-200"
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
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>
                {auth?.id ? <Outlet /> : <Navigate to="/" />}
            </div>

        </div>
    )
}

export default HomeLayout