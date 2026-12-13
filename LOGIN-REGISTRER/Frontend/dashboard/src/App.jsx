// Componente principal: guarda el token, pide los usuarios y decide qué pantalla mostrar
import { useEffect, useState } from 'react'
import Login from './Login.jsx'
import Dashboard from './Dashboard.jsx'

// Dirección del backend (el de Oscar usa el 3000, el nuestro el 3001)
const API = 'http://localhost:3001/api'

function App() {
  // Leemos el token guardado en el navegador (si existe, la sesión sigue activa)
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [usuarios, setUsuarios] = useState([])
  const [mensaje, setMensaje] = useState('')

  // Pide la lista de usuarios al backend, enviando el token
  async function cargarUsuarios() {
    try {
      const respuesta = await fetch(`${API}/usuarios`, {
        headers: { Authorization: token }
      })
      const datos = await respuesta.json()

      if (datos.tipo === 'success') {
        setUsuarios(datos.usuarios)
        setMensaje('')
      } else {
        setMensaje(datos.mensaje)
      }
    } catch (error) {
      setMensaje('No se pudo conectar con el servidor')
    }
  }

  // Cada vez que cambia el token, volvemos a pedir los usuarios
  useEffect(() => {
    if (token) {
      cargarUsuarios()
    }
  }, [token])

  // Envía correo y contraseña. Si todo sale bien, guarda el token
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
    } catch (error) {
      return 'No se pudo conectar con el servidor'
    }
  }

  // Borra el token y regresa al login
  function cerrarSesion() {
    localStorage.removeItem('token')
    setToken('')
    setUsuarios([])
    setMensaje('')
  }

  // Sin token: mostramos el login. Con token: mostramos el dashboard
  if (!token) {
    return <Login onLogin={iniciarSesion} />
  }

  return (
    <Dashboard
      usuarios={usuarios}
      mensaje={mensaje}
      onActualizar={cargarUsuarios}
      onCerrarSesion={cerrarSesion}
    />
  )
}

export default App
