import { useEffect, useState } from "react";
import useModal from "../../hooks/useModal"
import Alerta from "../Alerta";
import clienteAxios from "../../config/axios";
import useAuth from "../../hooks/useAuth";

const FormMembresia = ({ agregarMembresia, membresiaEdit }) => {

  // Custom Hook
  const { cerrarModal } = useModal();
  const { auth } = useAuth();

  // Campos a enviar
  const [id, setId] = useState(null);
  const [nombre, setNombre] = useState('');
  const [duracion, setDuracion] = useState('');
  const [precio, setPrecio] = useState('');
  const [gimnasio_id, setGimnasioId] = useState(auth.gimnasio?.id)

  // Alerta
  const [alerta, setAlerta] = useState({});

  useEffect(() => {
    if (membresiaEdit) {
      setId(membresiaEdit.id)
      setNombre(membresiaEdit.nombre ?? '')
      setDuracion(membresiaEdit.duracion ?? '')
      setPrecio(membresiaEdit.precio ?? '')
      setGimnasioId(membresiaEdit.gimnasio_id ?? auth.gimnasio?.id)
    }
  }, [membresiaEdit])

  // Editar/Guardar membresia
  const handleSubmit = async (e) => {
    e.preventDefault();

    if ([nombre, duracion, precio].includes("")) {
      setAlerta({
        msg: 'Complete los campos',
        error: true
      })
      return
    }

    if (id) { // Editando membresia

      try {
        const { data } = await clienteAxios.put(`/membresias/${auth.gimnasio.id}`, {
          nombre,
          duracion: Number(duracion),
          precio: parseFloat(precio),
          gimnasio_id
        });
        agregarMembresia(prew => prew.map(p => p.id === data.id ? data : p));
      } catch (error) {
        setAlerta({
          msg: error.response.data.msg,
          error: true
        })
      }

    } else { // Creando nueva membresia

      try {
        const { data } = await clienteAxios.post(`/membresias/`, {
          nombre,
          duracion: Number(duracion),
          precio: parseFloat(precio),
          gimnasio_id
        });
        agregarMembresia(prew => [...prew, data])
      } catch (error) {
        setAlerta({
          msg: error.response.data,
          error: true
        })
      }

    }

    cerrarModal();
    setId(null)
    setNombre('')
    setDuracion('')
    setPrecio('')

  }

  const { msg } = alerta

  return (
    <form onSubmit={handleSubmit} className="p-6">
      {msg && <Alerta alerta={alerta} />}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre
          </label>
          <input
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            type="text"
            id="membershipName"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Duración (días)
          </label>
          <input
            value={duracion}
            onChange={e => setDuracion(e.target.value)}
            type="number"
            id="membershipDuration"
            min={1}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Precio ($)
          </label>
          <input
            value={precio}
            onChange={e => setPrecio(e.target.value)}
            type="number"
            id="membershipPrice"
            min={0}
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
      <div className="flex justify-end space-x-3 mt-6">
        <button onClick={cerrarModal}
          type="button"
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Agregar Membresía
        </button>
      </div>
    </form>
  )
}

export default FormMembresia