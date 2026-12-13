import { useState } from 'react'
import { LayoutDashboard } from 'lucide-react'

function Login({ onLogin }) {
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [mensaje, setMensaje] = useState('')

  async function enviar(evento) {
    evento.preventDefault()
    const error = await onLogin(correo, contrasena)
    setMensaje(error)
    if (error) {
      setContrasena('')
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-sm p-8 rounded-xl border border-gray-200">

        <div className="flex flex-col items-center mb-6">
          <LayoutDashboard className="text-blue-600 mb-2" size={36} />
          <h1 className="text-3xl font-bold text-[#0B2545]">
            Stock<span className="text-blue-500">Tech</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">Inicia sesión para continuar</p>
        </div>

        <form onSubmit={enviar} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg p-3"
          >
            Entrar
          </button>
        </form>

        {mensaje && <p className="text-red-600 text-sm text-center mt-4">{mensaje}</p>}
      </div>
    </div>
  )
}

export default Login
