import { useState } from "react";
import { Wrench } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Registro(){
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [documento, setDocumento] = useState("");
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [idRol, setIdRol] = useState("");

    const navigate = useNavigate();

async function registrar() {
    let respuesta = await fetch("http://localhost:3000/api/registrarse", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre: nombre,
            apellido: apellido,
            documento: documento,
            correo: correo,
            contrasena: contrasena,
            idRol: idRol
        })
    });

  let rep = await respuesta.json();
  Swal.fire({
    title: rep.mensaje,
    icon: rep.tipo
});

navigate("/login");
}
    

 return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] p-4">
        
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
            
            <div className="flex flex-col items-center mb-6">
                <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-3">
                    <Wrench size={32} color="white" />
                </div>

                <h1 className="text-2xl font-bold text-gray-900">
                    STOKTECH
                </h1>

                <p className="text-gray-500 text-sm mt-1">
                    Registro de usuarios
                </p>
            </div>

            <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre
                </label>
                <input type="text" placeholder="Escribe tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600" />
            </div>

            <div className="mb-4">
                 <label className="block text-sm font-semibold text-gray-700 mb-2">
                 Apellido
               </label>
               <input type="text" placeholder="Escribe tu apellido" value={apellido} onChange={(e) => setApellido(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600" />
            </div>

            <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
               Documento
             </label>
             <input type="text" placeholder="Escribe tu documento" value={documento} onChange={(e) => setDocumento(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600" />
           </div>

           <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
            Correo electrónico
           </label>
            <input type="email" placeholder="Escribe tu correo" value={correo} onChange={(e) => setCorreo(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600" />
           </div>

           <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
            Contraseña
         </label>
          <input type="password" placeholder="Escribe tu contraseña" value={contrasena} onChange={(e) => setContrasena(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600" />
        </div>

        <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
            Seleccionar rol
        </label>
        <select value={idRol} onChange={(e) => setIdRol(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600">
        <option value="">Selecciona un rol</option>
        <option value="1">Administrador</option>
        <option value="2">Usuario</option>
        <option value="3">Asistente</option>
       </select>
     </div>
     <button type="button" onClick={registrar} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300">
        Registrarse
    </button>
     <p className="text-center text-gray-500 mt-6">
        ¿Ya tienes cuenta?
          <Link to="/login" className="text-blue-600 font-semibold ml-1 hover:underline">
        Inicia sesión
    </Link>
    </p>
     


        </div>

    </div>
);
}