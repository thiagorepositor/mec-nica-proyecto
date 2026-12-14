// Pantalla de inicio de sesión: un formulario con correo y contraseña
import { useState } from 'react'

function Login({ onLogin }) {
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState('')

  // Se ejecuta al presionar "Entrar"
  async function enviar(evento) {
    evento.preventDefault()
    const mensajeError = await onLogin(correo, contrasena)
    setError(mensajeError)
  }

  return (
    <div className="login">
      <h1>Iniciar sesión</h1>
      <form onSubmit={enviar}>
        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          required
        />
        <button type="submit">Entrar</button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  )
}

export default Login
