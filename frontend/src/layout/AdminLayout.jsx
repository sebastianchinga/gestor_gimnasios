import Header from '../components/Header'
import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const AdminLayout = () => {

  const { auth, cargando } = useAuth()

  if (cargando) return;

  return (
    <div className='bg-gray-50 min-h-screen'>
      <>
        {/* Header */}
        <Header />

        {/* Content Main */}
        <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          {auth?.id ? <Outlet /> : <Navigate to="/" />}
        </main>

      </>
    </div>

  )
}

export default AdminLayout