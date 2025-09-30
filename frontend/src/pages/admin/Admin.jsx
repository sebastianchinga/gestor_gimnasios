import { useEffect, useRef, useState } from 'react'
import useModal from '../../hooks/useModal'
import clienteAxios from '../../config/axios'
import Alerta from '../../components/Alerta'
import GymCard from '../../components/admin/GymCard'
import FormGimnasio from '../../components/admin/FormGimnasio'

const Admin = () => {

  const [dropdown, setDropdown] = useState(false);
  const [gimnasios, setGimnasios] = useState([])
  const [gimnasioEdit, setGimnasioEdit] = useState({});

  const { modal, setModal, abrirModal, cerrarModal, modalRef } = useModal();

  useEffect(() => {

    const obtenerGimnasios = async () => {
      try {
        const { data } = await clienteAxios.get('/gimnasios');
        setGimnasios(data)
      } catch (error) {
        setGimnasios([])
      }
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalRef.current.classList.contains('flex')) {
        setModal(false)
      }
    })
    obtenerGimnasios()
  }, [])

  const completarForm = (gimnasio) => {
    setGimnasioEdit(gimnasio);
    abrirModal()
  }

  return (
    <>
      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Gimnasios Activos</p>
              <p className="text-2xl font-bold text-gray-900" id="active-count">
                {gimnasios.filter(gimnasio => gimnasio.estado).length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <svg
                className="w-6 h-6 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Gimnasios Inactivos
              </p>
              <p className="text-2xl font-bold text-gray-900" id="inactive-count">
                {gimnasios.filter(gimnasio => !gimnasio.estado).length}
              </p>
            </div>
          </div>
        </div>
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
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                ></path>
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Gimnasios</p>
              <p className="text-2xl font-bold text-gray-900" id="total-count">
                {gimnasios.length}
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Added create gym button section */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Lista de Gimnasios</h2>
        <button
          onClick={abrirModal}
          // onclick="openCreateGymModal()"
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
          Crear Nuevo Gimnasio
        </button>
      </div>
      {/* Gyms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="gyms-container">
        {gimnasios.map(gimnasio => (
          <GymCard key={gimnasio.id} showModal={completarForm} onChangeState={setGimnasios} gimnasio={gimnasio} />
        ))}
      </div>

      {/* Modal Form */}
      <div ref={modalRef} className={`fixed inset-0 bg-black/50 z-50 ${modal ? 'flex' : 'hidden'} items-center justify-center p-4`}>
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
          {/* Modal Header */}
          <div className="flex justify-between items-center p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Crear Nuevo Gimnasio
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
          <FormGimnasio gimnasioEdit={gimnasioEdit} agregarGimnasio={setGimnasios} />
        </div>
      </div>

    </>
  )
}

export default Admin