import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Alerta from '../../components/Alerta'
import clienteAxios from '../../config/axios'
import useAuth from '../../hooks/useAuth'

const Login = () => {

    const navigate = useNavigate();
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [alerta, setAlerta] = useState({})
    const { setAuth } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if ([email, password].includes("")) {
            setAlerta({
                msg: 'Completa los campos',
                error: true
            })
            return
        }

        try {
            const { data } = await clienteAxios.post('/usuarios', { email, password });
            localStorage.setItem('token', data.token)
            setAuth(data)
            if (data.superadmin) {
                navigate('/admin')
            } else {
                navigate('/dashboard')
            }
        } catch (error) {
            setAlerta({
                msg: error.response.data.msg,
                error: true
            })
        }

    }

    const { msg } = alerta
    return (
        <>
            {/* Header */}
            <div className="text-center">
                <h2 className="mt-6 text-3xl font-bold text-gray-900">Iniciar Sesión</h2>
                <p className="mt-2 text-sm text-gray-600">Accede a tu cuenta</p>
            </div>
            {msg && <Alerta alerta={alerta} />}
            {/* Form */}
            <form className="mt-8 space-y-6" onSubmit={handleSubmit} method="POST">
                <div className="space-y-4">
                    {/* Email Input */}
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Correo Electrónico
                        </label>
                        <input
                            id="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            name="email"
                            type="email"
                            autoComplete="email"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                            placeholder="tu@email.com"
                        />
                    </div>
                    {/* Password Input */}
                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Contraseña
                        </label>
                        <input
                            id="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                            placeholder="••••••••"
                        />
                    </div>
                </div>
                {/* Remember me and Forgot password */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <input
                            id="remember-me"
                            name="remember-me"
                            type="checkbox"
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label
                            htmlFor="remember-me"
                            className="ml-2 block text-sm text-gray-700"
                        >
                            Recordarme
                        </label>
                    </div>
                    <div className="text-sm">
                        <a
                            href="#"
                            className="font-medium text-blue-600 hover:text-blue-500 transition duration-200"
                        >
                            ¿Olvidaste tu contraseña?
                        </a>
                    </div>
                </div>
                {/* Submit Button */}
                <div>
                    <button
                        type="submit"
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200"
                    >
                        Iniciar Sesión
                    </button>
                </div>
                {/* Sign up link */}
                <div className="text-center">
                    <p className="text-sm text-gray-600">
                        ¿No tienes una cuenta?
                        <a
                            href="#"
                            className="font-medium text-blue-600 hover:text-blue-500 transition duration-200"
                        >
                            Regístrate aquí
                        </a>
                    </p>
                </div>
            </form>
        </>

    )
}

export default Login