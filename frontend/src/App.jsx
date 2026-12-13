import { useEffect, useState } from 'react'
import Login from './Login.jsx'
import Dashboard from './Dashboard.jsx'

// Dirección del backend (puerto 3001; el de Oscar usa el 3000)
const API = 'http://localhost:3001/api'

function App() {
  // Si ya hay un token guardado, la sesión sigue iniciada
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [usuarios, setUsuarios] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  // Borra el token y vuelve al login
  function cerrarSesion() {
    localStorage.removeItem('token')
    setToken('')
    setUsuarios([])
    setError('')
  }

  // Pide la lista de usuarios al backend enviando el token
  async function cargarUsuarios() {
    setCargando(true)
    setError('')

    try {
      const respuesta = await fetch(`${API}/usuarios`, {
        headers: { Authorization: token }
      })
      const datos = await respuesta.json()

      if (datos.tipo === 'success') {
        setUsuarios(datos.usuarios)
      } else if (datos.mensaje === 'token invalido' || datos.mensaje === 'token no proporcionado') {
        // El token venció (dura 2 horas): hay que iniciar sesión otra vez
        cerrarSesion()
      } else {
        setError(datos.mensaje)
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor')
    }

    setCargando(false)
  }

  // Cada vez que hay token, cargamos los usuarios
  useEffect(() => {
    if (token) {
      cargarUsuarios()
    }
  }, [token])

  // Envía correo y contraseña. Devuelve un mensaje de error o '' si todo salió bien
  async function iniciarSesion(correo, contrasena) {
    try {
      const respuesta = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, contrasena })
      })
      const datos = await respuesta.json()

      if (datos.tipo === 'success') {
        localStorage.setItem('token', datos.token)
        setToken(datos.token)
        return ''
      }
      return datos.mensaje
    } catch (err) {
      return 'No se pudo conectar con el servidor'
    }
  }

  if (!token) {
    return <Login onLogin={iniciarSesion} />
  }

  return (
    <Dashboard
      usuarios={usuarios}
      cargando={cargando}
      error={error}
      onActualizar={cargarUsuarios}
      onCerrarSesion={cerrarSesion}
    />
  )
}

export default App
