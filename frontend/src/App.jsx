import { Route, Routes, BrowserRouter } from 'react-router-dom'

import { AuthProvider } from './context/AuthContext'
import AuthLayout from './layout/AuthLayout'
import Login from './pages/auth/Login'
import OlvidePassword from './pages/auth/OlvidePassword'
import Admin from './pages/admin/Admin'
import Usuarios from './pages/admin/Usuarios'
import AdminLayout from './layout/AdminLayout'
import HomeLayout from './layout/HomeLayout'
import Home from './pages/home/Home'
import Clientes from './pages/home/Clientes'
import Membresias from './pages/home/Membresias'
import Asistencias from './pages/home/Asistencias'
import { ModalProvider } from './context/ModalContext'

function App() {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <ModalProvider>
            <Routes>
              <Route path='/' element={<AuthLayout />}>
                <Route index element={<Login />} />
                <Route path='olvide-password' element={<OlvidePassword />} />
              </Route>

              <Route path='admin' element={<AdminLayout />}>
                <Route index element={<Admin />} />
                <Route path=':slug' element={<Usuarios />} />
              </Route>

              <Route element={<HomeLayout />}>
                <Route path='dashboard' element={<Home />} />
                <Route path='clientes' element={<Clientes />} />
                <Route path='membresias' element={<Membresias />} />
                <Route path='asistencias' element={<Asistencias />} />
              </Route>
            </Routes>
          </ModalProvider>
        </AuthProvider>
      </BrowserRouter>
    </>
  )
}

export default App
