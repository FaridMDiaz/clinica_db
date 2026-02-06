const {dataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Clinica = sequelize.define('Clinica', {
    id: {
        type: dataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    paciente_nombre: {
        type: dataTypes.STRING,
        allowNull: false,
    },
    paciente_identidad: {
        type: dataTypes.INTEGER,
        allowNull: false,
    },
    paciente_telefono: {
        type: dataTypes.STRING,
        allowNull: false,
    },
    paciente_email: {
        type: dataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    especialidad: {
        type: dataTypes.STRING,
        allowNull: false,
    },
    doctor: {  
        type: dataTypes.STRING,
        allowNull: false,
    },
    fecha_cita: {
        type: dataTypes.DATE,
        allowNull: false,
    },
    hora_cita: {
        type: dataTypes.TIME,
        allowNull: false,
    },
    duracion_minutos: {
        type: dataTypes.INTEGER,
        allowNull: false,
    },
    motivo_consulta: {
        type: dataTypes.TEXT,
        allowNull: false,
    },
    estado: {
        type: dataTypes.CHAR(1),
        allowNull: false,
    },
    costo: {
        type: dataTypes.DECIMAL(8, 2),
        allowNull: false,
    },
    forma_pago: {
        type: dataTypes.STRING,
        allowNull: false,
    },
    observacion: {
        type: dataTypes.TEXT,
        allowNull: true,
    },
    registro: {
        type: dataTypes.DATE,
        allowNull: false,
        defaultValue: dataTypes.NOW,
    },
    createdAt: {
        type: dataTypes.DATE,
        allowNull: false,
        defaultValue: dataTypes.NOW,
    },
    updatedAt: {
        type: dataTypes.DATE,
        allowNull: false,
        defaultValue: dataTypes.NOW,
    },
}, {
    tableName: 'clinica',
    timestamps: false,
});

module.exports = Clinica;