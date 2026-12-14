import { Wrench } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";



export default function Login() {
    const[correo,setCorreo]= useState("");
    const[contrasena,setContrasena]= useState("");

    async function logeo() {
 
        let respuesta= await fetch("http://localhost:3000/api/login",{
            method:"POST",
            headers:{
                "Content-type":"application/json"

            },
            body:JSON.stringify({
                correo:correo,
                contrasena:contrasena
            })
                
        });
        let rep = await respuesta.json();
        localStorage.setItem("usuario", rep.usuario);
        localStorage.setItem("token", rep.token);
        
        Swal.fire({ 
            title: rep.mensaje,
            icon: rep.tipo
       }).then(() => {
            if (rep.tipo === "success") {
                window.location.href = "/dashboard/";
            }
       });
        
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
                        Sistema de gestión
                    </p>

                </div>
            
                <div className="mb-5">
                   <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Correo electrónico
                 </label>
               <input type="email" placeholder="Escribe tu correo" value={correo} onChange={(e) => setCorreo(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600" />
            
              </div>

              <div className="mb-5">
                 <label className="block text-sm font-semibold text-gray-700 mb-2">
                 Contraseña
               </label>
              <input type="password" placeholder="Escribe tu contraseña" value={contrasena} onChange={(e) => setContrasena(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
            <button type="button" onClick={logeo} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300">
               Iniciar sesión
             </button>
             <p className="text-center text-gray-500 mt-6">
             ¿No tienes cuenta?
              <Link to="/registro" className="text-blue-600 font-semibold ml-1 hover:underline">
               Regístrate
               </Link>
               </p>

            </div >

        </div>
    );
}