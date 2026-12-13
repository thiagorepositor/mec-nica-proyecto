import {
  LayoutDashboard,
  Package,
  ClipboardList,
  RotateCcw,
  Users,
  Layers,
  MapPin,
  BarChart3,
  Settings,
  LogOut,
  Bell,
  UserCircle,
  CheckCircle,
  XCircle,
  RefreshCw
} from 'lucide-react'

function Dashboard({ usuarios, cargando, error, onActualizar, onCerrarSesion }) {
  // Cálculos a partir de la lista real de usuarios
  const total = usuarios.length
  const activos = usuarios.filter((u) => u.estado).length
  const inactivos = total - activos

  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Menú lateral (mismo diseño del dashboard de tu compañero) */}
      <aside className="w-64 shrink-0 bg-[#0B2545] text-white p-5">
        <h1 className="text-3xl font-bold mb-10">
          Stock<span className="text-blue-400">Tech</span>
        </h1>

        <p className="text-xs text-slate-400 mb-4">MENÚ PRINCIPAL</p>

        <nav className="space-y-5">
          <div className="flex gap-3 bg-blue-600 p-3 rounded-lg">
            <LayoutDashboard size={20} /> Inicio
          </div>
          <div className="flex gap-3 p-2"><Package size={20} /> Inventario</div>
          <div className="flex gap-3 p-2"><ClipboardList size={20} /> Préstamos</div>
          <div className="flex gap-3 p-2"><RotateCcw size={20} /> Devoluciones</div>
          <div className="flex gap-3 p-2"><Users size={20} /> Usuarios</div>
          <div className="flex gap-3 p-2"><Layers size={20} /> Categorías</div>
          <div className="flex gap-3 p-2"><MapPin size={20} /> Ubicaciones</div>
          <div className="flex gap-3 p-2"><BarChart3 size={20} /> Reportes</div>

          <hr className="border-slate-600" />

          <div className="flex gap-3 p-2"><Settings size={20} /> Configuración</div>
          <button
            onClick={onCerrarSesion}
            className="flex gap-3 p-2 w-full text-left hover:text-blue-300"
          >
            <LogOut size={20} /> Cerrar sesión
          </button>
        </nav>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 min-w-0">

        {/* Encabezado */}
        <header className="bg-white p-5 flex justify-between items-center border-b border-gray-200">
          <h2 className="text-xl font-bold text-slate-800">Panel de administración</h2>
          <div className="flex items-center gap-5">
            <Bell size={23} />
            <UserCircle size={35} />
            <div>
              <p className="font-semibold">Administrador</p>
              <p className="text-sm text-gray-500">StockTech</p>
            </div>
          </div>
        </header>

        <section className="p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-800">Usuarios registrados</h2>
              <p className="text-gray-500 mt-2">Lista de usuarios guardada en la base de datos.</p>
            </div>
            <button
              onClick={onActualizar}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              <RefreshCw size={18} /> Actualizar
            </button>
          </div>

          {/* Tarjetas de estadísticas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white p-5 rounded-xl border border-gray-200">
              <Users className="text-blue-600 mb-4" size={30} />
              <p className="text-gray-500">Total de usuarios</p>
              <h3 className="text-3xl font-bold mt-2">{total}</h3>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200">
              <CheckCircle className="text-green-600 mb-4" size={30} />
              <p className="text-gray-500">Activos</p>
              <h3 className="text-3xl font-bold mt-2">{activos}</h3>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200">
              <XCircle className="text-orange-500 mb-4" size={30} />
              <p className="text-gray-500">Inactivos</p>
              <h3 className="text-3xl font-bold mt-2">{inactivos}</h3>
            </div>
          </div>

          {/* Tabla de usuarios */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 mt-6">
            <h3 className="text-lg font-bold">Listado de usuarios</h3>
            <p className="text-sm text-gray-500 mb-5">Datos obtenidos desde el backend</p>

            {cargando && <p className="text-gray-500">Cargando...</p>}
            {error && <p className="text-red-600">{error}</p>}

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Nombre</th>
                    <th className="p-3">Apellido</th>
                    <th className="p-3">Documento</th>
                    <th className="p-3">Correo</th>
                    <th className="p-3">Rol</th>
                    <th className="p-3">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map((u) => (
                    <tr key={u.idUsuario} className="border-b border-gray-200">
                      <td className="p-3">{u.idUsuario}</td>
                      <td className="p-3">{u.nombre}</td>
                      <td className="p-3">{u.apellido}</td>
                      <td className="p-3">{u.documento}</td>
                      <td className="p-3">{u.correo}</td>
                      <td className="p-3">{u.idRol}</td>
                      <td className="p-3">
                        {u.estado ? (
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">Activo</span>
                        ) : (
                          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">Inactivo</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!cargando && !error && usuarios.length === 0 && (
                <p className="text-center text-gray-500 py-6">No hay usuarios para mostrar.</p>
              )}
            </div>
          </div>

          <footer className="text-center text-sm text-gray-500 mt-8">
            StockTech © 2026 - Sistema de gestión de inventario
          </footer>
        </section>
      </main>
    </div>
  )
}

export default Dashboard
