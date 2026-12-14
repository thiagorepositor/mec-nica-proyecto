
let usuario = require('../models/InicioModels');
let bcrypt = require('bcrypt');
let jwt = require('jsonwebtoken');
require('dotenv').config();

class InicioController {

    // Lista todos los usuarios (sin mostrar la contraseña)
    listar = async (req, res) => {
        try {
            let usuarios = await usuario.findAll({
                attributes: { exclude: ['contrasena'] },
                order: [['idUsuario', 'ASC']]
            });

            return res.status(200).json({
                tipo: "success",
                total: usuarios.length,
                usuarios: usuarios
            });
        } catch (error) {
            return res.status(500).json({
                tipo: "error",
                mensaje: "Error al consultar los usuarios"
            });
        }
    }

    login = async (req, res) => {

        let { correo, contrasena } = req.body;

        if (correo == null) {
            return res.status(400).json({
                tipo: "error",
                mensaje: "El correo es obligatorio"
            });
        }

        if (correo == '') {
            return res.status(400).json({
                tipo: "error",
                mensaje: "El correo es obligatorio"
            });
        }

        if (contrasena == null) {
            return res.status(400).json({
                tipo: "error",
                mensaje: "La contraseña es obligatoria"
            });
        }

        if (contrasena == '') {
            return res.status(400).json({
                tipo: "error",
                mensaje: "La contraseña es obligatoria"
            });
        }

        let respuesta = await usuario.findOne({
            where: {
                correo: correo
            }
        });

        if (respuesta == null) {
            return res.status(404).json({
                tipo: "error",
                mensaje: "Usuario no encontrado"
            });
        }

        let validar = await bcrypt.compare(
            contrasena,
            respuesta.contrasena
        );

        if (validar) {

            let token = jwt.sign({
                id: respuesta.idUsuario,
                correo: respuesta.correo,
                idRol: respuesta.idRol
            }, process.env.TOKEN_SECRET, {
                expiresIn: "2h"
            });

            return res.status(200).json({
                tipo: "success",
                mensaje: "Inicio de sesión exitoso",
                usuario: respuesta.correo,
                token: token
            });

        } else {

            return res.status(400).json({
                tipo: "error",
                mensaje: "Contraseña incorrecta"
            });
        }
    }
}

module.exports = InicioController;
