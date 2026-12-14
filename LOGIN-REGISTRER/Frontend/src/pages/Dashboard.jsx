import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, CheckCircle, XCircle, RefreshCw, LogOut } from "lucide-react";

// Dirección del backend (el mismo que usa el login)
const API = "http://localhost:3000/api";

export default function Dashboard() {
    const navigate = useNavigate();
    const [usuarios, setUsuarios] = useState([]);
    const [mensaje, setMensaje] = useState("");

    // Borra la sesión y vuelve al login
    function cerrarSesion() {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        navigate("/login");
    }

    // Pide la lista de usuarios enviando el token
    async function cargarUsuarios() {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }

        try {
            const respuesta = await fetch(`${API}/usuarios`, {
                headers: { Authorization: token }
            });
            const datos = await respuesta.json();

            if (datos.tipo === "success") {
                setUsuarios(datos.usuarios);
                setMensaje("");
            } else if (datos.mensaje === "token invalido" || datos.mensaje === "token no proporcionado") {
                // El token venció: hay que iniciar sesión otra vez
                cerrarSesion();
            } else {
                setMensaje(datos.mensaje);
            }
        } catch (error) {
            setMensaje("No se pudo conectar con el servidor");
        }
    }

    // Al abrir la página, cargamos la lista
    useEffect(() => {
        cargarUsuarios();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Números calculados a partir de la lista
    const total = usuarios.length;
    const activos = usuarios.filter((u) => u.estado).length;
    const inactivos = total - activos;

    return (
        <div className="min-h-screen bg-slate-100">

            {/* Encabezado */}
            <header className="bg-[#0B2545] text-white px-8 py-5 flex justify-between items-center">
                <h1 className="text-2xl font-bold">
                    STOKTECH <span className="text-blue-400">Dashboard</span>
                </h1>
                <button
                    onClick={cerrarSesion}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg"
                >
                    <LogOut size={18} /> Cerrar sesión
                </button>
            </header>

            <main className="p-8">

                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">Usuarios registrados</h2>
                        <p className="text-gray-500">Datos guardados en la base de datos</p>
                    </div>
                    <button
                        onClick={cargarUsuarios}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                        <RefreshCw size={18} /> Actualizar
                    </button>
                </div>

                {/* Tarjetas con los números */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                    <div className="bg-white p-5 rounded-xl border border-gray-200">
                        <Users className="text-blue-600 mb-3" size={30} />
                        <p className="text-gray-500">Total de usuarios</p>
                        <h3 className="text-3xl font-bold">{total}</h3>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-200">
                        <CheckCircle className="text-green-600 mb-3" size={30} />
                        <p className="text-gray-500">Activos</p>
                        <h3 className="text-3xl font-bold">{activos}</h3>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-200">
                        <XCircle className="text-orange-500 mb-3" size={30} />
                        <p className="text-gray-500">Inactivos</p>
                        <h3 className="text-3xl font-bold">{inactivos}</h3>
                    </div>
                </div>

                {mensaje && <p className="text-red-600 mb-4">{mensaje}</p>}

                {/* Tabla con los usuarios */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 overflow-x-auto">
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
                    {usuarios.length === 0 && !mensaje && (
                        <p className="text-center text-gray-500 py-6">No hay usuarios para mostrar.</p>
                    )}
                </div>
            </main>
        </div>
    );
}
