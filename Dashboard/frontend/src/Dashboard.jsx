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
  AlertTriangle,
  CheckCircle
} from "lucide-react";

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Menú lateral */}
      <aside className="w-64 shrink-0 bg-[#0B2545] text-white p-5">

        <h1 className="text-3xl font-bold mb-10">
          Stock<span className="text-blue-400">Tech</span>
        </h1>

        <p className="text-xs text-slate-400 mb-4">
          MENÚ PRINCIPAL
        </p>

        <nav className="space-y-5">

          <div className="flex gap-3 bg-blue-600 p-3 rounded-lg">
            <LayoutDashboard size={20} />
            Inicio
          </div>

          <div className="flex gap-3 p-2">
            <Package size={20} />
            Inventario
          </div>

          <div className="flex gap-3 p-2">
            <ClipboardList size={20} />
            Préstamos
          </div>

          <div className="flex gap-3 p-2">
            <RotateCcw size={20} />
            Devoluciones
          </div>

          <div className="flex gap-3 p-2">
            <Users size={20} />
            Usuarios
          </div>

          <div className="flex gap-3 p-2">
            <Layers size={20} />
            Categorías
          </div>

          <div className="flex gap-3 p-2">
            <MapPin size={20} />
            Ubicaciones
          </div>

          <div className="flex gap-3 p-2">
            <BarChart3 size={20} />
            Reportes
          </div>

          <hr className="border-slate-600" />

          <div className="flex gap-3 p-2">
            <Settings size={20} />
            Configuración
          </div>

          <div className="flex gap-3 p-2">
            <LogOut size={20} />
            Cerrar sesión
          </div>

        </nav>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 min-w-0">

        {/* Encabezado */}
        <header className="bg-white p-5 flex justify-between items-center border-b border-gray-200">

          <h2 className="text-xl font-bold text-slate-800">
            Panel de administración
          </h2>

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

          <h2 className="text-3xl font-bold text-slate-800">
            Bienvenido, Administrador
          </h2>

          <p className="text-gray-500 mt-2 mb-8">
            Consulta el estado general del inventario.
          </p>

          {/* Tarjetas de estadísticas */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-5">

            <div className="bg-white p-5 rounded-xl border border-gray-200">
              <Package className="text-blue-600 mb-4" size={30} />
              <p className="text-gray-500">Total de herramientas</p>
              <h3 className="text-3xl font-bold mt-2">250</h3>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200">
              <CheckCircle className="text-green-600 mb-4" size={30} />
              <p className="text-gray-500">Disponibles</p>
              <h3 className="text-3xl font-bold mt-2">180</h3>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200">
              <ClipboardList className="text-blue-600 mb-4" size={30} />
              <p className="text-gray-500">En préstamo</p>
              <h3 className="text-3xl font-bold mt-2">55</h3>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200">
              <AlertTriangle className="text-orange-500 mb-4" size={30} />
              <p className="text-gray-500">En mantenimiento</p>
              <h3 className="text-3xl font-bold mt-2">15</h3>
            </div>

          </div>

          {/* Gráficos */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-6">

            {/* Gráfico de barras */}
            <div className="bg-white p-6 rounded-xl border border-gray-200">

              <h3 className="text-lg font-bold">
                Préstamos por mes
              </h3>

              <p className="text-sm text-gray-500">
                Resumen de préstamos realizados
              </p>

              <div className="flex items-end justify-around h-56 mt-5">

                <div className="text-center">
                  <p className="text-sm mb-1">20</p>
                  <div className="w-10 h-20 bg-blue-600 rounded-t-md"></div>
                  <p className="text-sm mt-2">Ene</p>
                </div>

                <div className="text-center">
                  <p className="text-sm mb-1">30</p>
                  <div className="w-10 h-30 bg-blue-600 rounded-t-md"></div>
                  <p className="text-sm mt-2">Feb</p>
                </div>

                <div className="text-center">
                  <p className="text-sm mb-1">25</p>
                  <div className="w-10 h-25 bg-blue-600 rounded-t-md"></div>
                  <p className="text-sm mt-2">Mar</p>
                </div>

                <div className="text-center">
                  <p className="text-sm mb-1">40</p>
                  <div className="w-10 h-40 bg-blue-600 rounded-t-md"></div>
                  <p className="text-sm mt-2">Abr</p>
                </div>

                <div className="text-center">
                  <p className="text-sm mb-1">35</p>
                  <div className="w-10 h-35 bg-blue-600 rounded-t-md"></div>
                  <p className="text-sm mt-2">May</p>
                </div>

                <div className="text-center">
                  <p className="text-sm mb-1">45</p>
                  <div className="w-10 h-45 bg-blue-600 rounded-t-md"></div>
                  <p className="text-sm mt-2">Jun</p>
                </div>

              </div>
            </div>

            {/* Gráfico circular */}
            <div className="bg-white p-6 rounded-xl border border-gray-200">

              <h3 className="text-lg font-bold">
                Estado del inventario
              </h3>

              <p className="text-sm text-gray-500">
                Distribución de las herramientas
              </p>

              <div className="flex flex-wrap items-center justify-center gap-8 mt-8">

                <div className="w-44 h-44 rounded-full bg-[conic-gradient(#16a34a_0%_72%,#2563eb_72%_94%,#f97316_94%_100%)] flex items-center justify-center">

                  <div className="w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center">
                    <h3 className="text-3xl font-bold">250</h3>
                    <p className="text-sm text-gray-500">Herramientas</p>
                  </div>

                </div>

                <div className="space-y-4">

                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                    <p>Disponibles: 72%</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <p>En préstamo: 22%</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <p>Mantenimiento: 6%</p>
                  </div>

                </div>

              </div>
            </div>

          </div>

          {/* Tabla de movimientos recientes */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 mt-6">

            <h3 className="text-lg font-bold">
              Movimientos recientes
            </h3>

            <p className="text-sm text-gray-500 mb-5">
              Últimas actividades del inventario
            </p>

            <div className="overflow-x-auto">

              <table className="w-full text-left text-sm">

                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-3">Herramienta</th>
                    <th className="p-3">Usuario</th>
                    <th className="p-3">Movimiento</th>
                    <th className="p-3">Fecha</th>
                    <th className="p-3">Estado</th>
                  </tr>
                </thead>

                <tbody>

                  <tr className="border-b border-gray-200">
                    <td className="p-3">Taladro eléctrico</td>
                    <td className="p-3">Juan Pérez</td>
                    <td className="p-3">Préstamo</td>
                    <td className="p-3">12/12/2026</td>
                    <td className="p-3">
                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                        Pendiente
                      </span>
                    </td>
                  </tr>

                  <tr className="border-b border-gray-200">
                    <td className="p-3">Llave inglesa</td>
                    <td className="p-3">María López</td>
                    <td className="p-3">Devolución</td>
                    <td className="p-3">12/12/2026</td>
                    <td className="p-3">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                        Completado
                      </span>
                    </td>
                  </tr>

                  <tr className="border-b border-gray-200">
                    <td className="p-3">Multímetro</td>
                    <td className="p-3">Carlos Ruiz</td>
                    <td className="p-3">Préstamo</td>
                    <td className="p-3">11/12/2026</td>
                    <td className="p-3">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                        Aprobado
                      </span>
                    </td>
                  </tr>

                  <tr className="border-b border-gray-200">
                    <td className="p-3">Pulidora</td>
                    <td className="p-3">Administrador</td>
                    <td className="p-3">Mantenimiento</td>
                    <td className="p-3">11/12/2026</td>
                    <td className="p-3">
                      <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full">
                        En revisión
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3">Destornillador</td>
                    <td className="p-3">Andrés Gómez</td>
                    <td className="p-3">Devolución</td>
                    <td className="p-3">10/12/2026</td>
                    <td className="p-3">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                        Completado
                      </span>
                    </td>
                  </tr>

                </tbody>
              </table>

            </div>
          </div>

          <footer className="text-center text-sm text-gray-500 mt-8">
            StockTech © 2026 - Sistema de gestión de inventario
          </footer>

        </section>
      </main>
    </div>
  );
}

export default Dashboard;