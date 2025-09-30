import { useEffect, useRef, useState } from "react";
import clienteAxios from "../../config/axios";
import Alerta from "../Alerta";
import { useParams } from "react-router-dom";
import useModal from "../../hooks/useModal";

const FormUsuario = ({ agregarUsuario, userEdit }) => {
  const { cerrarModal, modal, modalRef, setModal, abrirModal } = useModal();

  // Valor de la url
  const { slug } = useParams();

  const selectMembresia = useRef(null); // Select de membresias
  const selectRol = useRef(null)

  // Alerta
  const [alerta, setAlerta] = useState({})

  // Campos a enviar
  const [id, setId] = useState(null);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gimnasio_id, setGimnasioId] = useState('');
  const [rol_id, setRolId] = useState('');
  const [membresia_id, setMembresiaId] = useState('');

  // Rellenar los selects
  const [membresias, setMembresias] = useState([]);
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    if (userEdit) {
      setId(userEdit.id)
      setNombre(userEdit.nombre)
      setEmail(userEdit.email)
      setPassword(userEdit.password)
      setRolId(userEdit.role?.id)
      setMembresiaId(userEdit.membresia?.id || null)
    }
  }, [userEdit])

  // Cargando membresias, roles, la funcionalidad de ocultar modal con Escape y asignar gimnasio_id
  useEffect(() => {
    const obtenerMembresias = async () => {
      try {
        const { data } = await clienteAxios(`/membresias/${slug}`);
        console.log(data);

        setMembresias(data)
      } catch (error) {
        setMembresias([]);
      }
    }

    const obtenerRoles = async () => {
      try {
        const { data } = await clienteAxios('/roles');
        setRoles(data)
      } catch (error) {
        setRoles([])
      }
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalRef.current.classList.contains('flex')) {
        setModal(false)
      }
    })

    const cargarGimnasio = async () => {
      try {
        const { data } = await clienteAxios(`/gimnasios/${slug}`);
        setGimnasioId(data.id)
      } catch (error) {
        setGimnasioId(null)
      }
    }

    obtenerMembresias()
    obtenerRoles()
    cargarGimnasio()
  }, [])

  // Setear campos y alerta cuando se cierre el modal
  useEffect(() => {
    if (!modal) {
      setNombre('')
      setEmail('')
      setPassword('')
      setRolId('')
      setMembresiaId('')
      setAlerta({})
    }
  }, [modal])

  // Ocultar/Mostrar el select de membresias y asignando el id del rol al state rol_id
  const handleChange = (e) => {
    const id = e.target.value
    setRolId(Number(id))
    const valor = e.target.options[id].text;
    if (valor === 'Administrador') {
      selectMembresia.current.classList.add('hidden')
      setMembresiaId('')
    } else {
      selectMembresia.current.classList.remove('hidden')
    }
  }

  // Crear/Editar clientes de un gimnasio
  const handleSubmit = async (e) => {
    e.preventDefault()

    if ([nombre, email, password, rol_id].includes("")) {
      setAlerta({
        msg: 'Completa los campos',
        error: true
      })
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) return;
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      }
    }

    if (id) {

      try {
        const { data } = await clienteAxios.put(`/usuarios/${slug}/actualizar-usuario`, { id, nombre, email, password, gimnasio_id, rol_id, membresia_id }, config);
        agregarUsuario(prew => prew.map(p => p.id === data.id ? data : p))
      } catch (error) {
        agregarUsuario([]);
      }

    } else {

      if (e.target.rol.options[e.target.rol.value].text === 'Administrador') {
        try {
          const { data } = await clienteAxios.post(`/usuarios/${slug}/crear-admin`, { nombre, email, password, gimnasio_id, rol_id }, config);
          agregarUsuario(prew => [...prew, data])
        } catch (error) {
          agregarUsuario([])
        }
      } else {
        try {
          const { data } = await clienteAxios.post(`/usuarios/${slug}/crear-cliente`, { nombre, email, password, gimnasio_id, rol_id, membresia_id }, config);
          agregarUsuario(prew => [...prew, data])
        } catch (error) {
          agregarUsuario([])
        }
      }

    }

    setNombre('')
    setEmail('')
    setPassword('')
    setRolId('')
    setMembresiaId('')
    cerrarModal()
  }

  const { msg } = alerta

  return (
    <form id="create-user-form" className="p-6 space-y-4" onSubmit={handleSubmit}>
      {/* Alerta */}
      {msg && <Alerta alerta={alerta} />}
      {/* Nombre */}
      <div>
        <label
          htmlFor="user-name"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Nombre Completo
        </label>
        <input type="text"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          id="user-name"
          name="nombre"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
          placeholder="Ingresa el nombre completo"
        />
      </div>
      {/* Email */}
      <div>
        <label
          htmlFor="user-email"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Email
        </label>
        <input type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          id="user-email"
          name="email"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
          placeholder="usuario@ejemplo.com"
        />
      </div>
      {/* Password */}
      {!id && (
        <div>
          <label
            htmlFor="user-password"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Contraseña
          </label>
          <input type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            id="user-password"
            name="password"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
            placeholder="Contraseña segura"
          />
        </div>
      )}
      {/* Rol */}
      <div>
        <label htmlFor="user-role" className="block text-sm font-medium text-gray-700 mb-2">
          Rol
        </label>
        <select ref={selectRol} onChange={handleChange} value={rol_id} name="rol" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200">
          <option value="" disabled>Selecciona un rol</option>
          {roles.map(rol => (
            <option value={rol.id} key={rol.id}>{rol.nombre}</option>
          ))}
        </select>
      </div>
      {/* Membresía */}
      <div ref={selectMembresia} className="">
        <label htmlFor="user-membership" className="block text-sm font-medium text-gray-700 mb-2">
          Membresía
        </label>
        <select value={membresia_id} onChange={e => setMembresiaId(Number(e.target.value))} id="user-membership" name="membresia" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
        >
          <option value="">Selecciona una membresía</option>
          {membresias.map(membresia => (
            <option value={membresia.id} key={membresia.id}>{membresia.nombre}</option>
          ))}
        </select>
      </div>
      {/* Modal Footer */}
      <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
        <button onClick={cerrarModal}
          type="button"
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-1 transition duration-200"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition duration-200"
        >
          Crear Usuario
        </button>
      </div>
    </form>
  )
}

export default FormUsuario