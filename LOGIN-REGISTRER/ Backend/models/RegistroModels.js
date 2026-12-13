
let conexion = require('../conexion/db');
let { DataTypes } = require('sequelize');

let usuario = conexion.define('usuarios', {
    idUsuario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING(100)
    },
    apellido: {
        type: DataTypes.STRING(100)
    },
    documento: {
        type: DataTypes.STRING(20)
    },
    correo: {
        type: DataTypes.STRING(150)
    },
    contrasena: {
        type: DataTypes.STRING(255)
    },
    estado: {
        type: DataTypes.BOOLEAN
    },
    idRol: {
        type: DataTypes.INTEGER
    }
}, {
    tableName: 'usuarios',
    timestamps: false
});

module.exports = usuario;
