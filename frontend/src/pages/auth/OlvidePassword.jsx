import { useState } from 'react'
import Alerta from '../../components/Alerta'

const OlvidePassword = () => {
    const [email, setEmail] = useState('')
    const [alerta, setAlerta] = useState({})

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email) {
            setAlerta({
                msg: 'Completa el campo',
                error: true
            });
            return
        }

    }

    const { msg } = alerta

    return (
        <>
            {/* Header */}
            <div className="text-center">
                <h2 className="mt-6 text-3xl font-bold text-gray-900">Recuperar Cuenta</h2>
                <p className="mt-2 text-sm text-gray-600">
                    Ingresa tu correo electrónico y te enviaremos un enlace para restablecer
                    tu contraseña
                </p>
            </div>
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
                </div>
                {/* Submit Button */}
                <div>
                    <button
                        type="submit"
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200"
                    >
                        Enviar Enlace de Recuperación
                    </button>
                </div>
                {/* Success/Error Alert */}
                {msg && <Alerta alerta={alerta} />}
                {/* Back to login link */}
                <div className="text-center">
                    <p className="text-sm text-gray-600">
                        ¿Recordaste tu contraseña?
                        <a
                            href="login.html"
                            className="font-medium text-blue-600 hover:text-blue-500 transition duration-200"
                        >
                            Volver al inicio de sesión
                        </a>
                    </p>
                </div>
            </form>
        </>

    )
}

export default OlvidePassword