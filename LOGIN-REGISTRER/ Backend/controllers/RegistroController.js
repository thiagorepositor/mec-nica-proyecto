
let usuario = require('../models/RegistroModels');
let bcrypt = require('bcrypt');
let jwt = require('jsonwebtoken');
require('dotenv').config();

class RegistroController {

    registrarse = async (req, res) => {

        let { nombre, apellido, documento, correo, contrasena, idRol } = req.body;

        if (nombre == null) {
            return res.status(400).json({
                tipo: "error",
                mensaje: "El nombre es obligatorio"
            });
        }

        if (nombre == '') {
            return res.status(400).json({
                tipo: "error",
                mensaje: "El nombre es obligatorio"
            });
        }

        if (apellido == null) {
            return res.status(400).json({
                tipo: "error",
                mensaje: "El apellido es obligatorio"
            });
        }

        if (apellido == '') {
            return res.status(400).json({
                tipo: "error",
                mensaje: "El apellido es obligatorio"
            });
        }

        if (documento == null) {
            return res.status(400).json({
                tipo: "error",
                mensaje: "El documento es obligatorio"
            });
        }

        if (documento == '') {
            return res.status(400).json({
                tipo: "error",
                mensaje: "El documento es obligatorio"
            });
        }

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

        if (idRol == null) {
            return res.status(400).json({
                tipo: "error",
                mensaje: "Debe seleccionar un rol"
            });
        }

        let existe = await usuario.findOne({
            where: {
                correo: correo
            }
        });

        if (existe != null) {
            return res.status(400).json({
                tipo: "error",
                mensaje: "El correo ya se encuentra registrado"
            });
        }

        let documentoExiste = await usuario.findOne({
            where: {
                documento: documento
            }
        });

        if (documentoExiste != null) {
            return res.status(400).json({
                tipo: "error",
                mensaje: "El documento ya se encuentra registrado"
            });
        }

        let passencript = await bcrypt.hash(contrasena, 10);

        let respuesta = await usuario.create({
            nombre,
            apellido,
            documento,
            correo,
            contrasena: passencript,
            estado: 1,
            idRol
        });

        let token = jwt.sign({
            id: respuesta.idUsuario,
            correo: respuesta.correo,
            idRol: respuesta.idRol
        }, process.env.TOKEN_SECRET, {
            expiresIn: "2h"
        });

        return res.status(201).json({
            tipo: "success",
            mensaje: "Usuario registrado correctamente",
            usuario: correo,
            token: token
        });
    }
}

module.exports = RegistroController;
