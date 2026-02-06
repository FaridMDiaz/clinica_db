const express = require('express');
const router = express.Router();
const clinicaController = require('../controllers/clinica.controller');
const {body, param} = require('express-validator');
const validate = require('../middleware/validate.middleware');

// Get all pacientes
router.get('/pacientes', clinicaController.getAllPacientes);

// Get paciente by ID
router.get('/pacientes/:id', 
    param('id').isInt().withMessage('ID must be an integer'),
    validate,
    clinicaController.getPacienteByID
);

// Create new paciente
router.post('/pacientes', 
    body('paciente_nombre').isString().notEmpty(),
    body('paciente_identidad').isInt(),
    body('paciente_telefono').isString().notEmpty(),
    body('paciente_email').isEmail(),
    body('especialidad').isString().notEmpty(),
    body('doctor').isString().notEmpty(),
    body('fecha_cita').isISO8601(),
    body    ('hora_cita').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
    body('duracion_minutos').isInt(),
    body('motivo_consulta').isString().notEmpty(),
    body('estado').isLength({min: 1, max: 1}),
    body('costo').isDecimal(),
    body('forma_pago').isString().notEmpty(),
    validate,
    clinicaController.createPaciente
);

// Update paciente
router.put('/pacientes/:id', 
    param('id').isInt().withMessage('ID must be an integer'),
    body('paciente_nombre').optional().isString().notEmpty(),
    body('paciente_identidad').optional().isInt(),
    body('paciente_telefono').optional().isString().notEmpty(),
    body('paciente_email').optional().isEmail(),
    body('especialidad').optional().isString().notEmpty(),
    body('doctor').optional().isString().notEmpty(),
    body('fecha_cita').optional().isISO8601(),
    body('hora_cita').optional().matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
    body('duracion_minutos').optional().isInt(),
    body('motivo_consulta').optional().isString().notEmpty(),
    body('estado').optional().isLength({min: 1, max: 1}),
    body('costo').optional().isDecimal(),
    body('forma_pago').optional().isString().notEmpty(),
    validate,
    clinicaController.updatePaciente
);

// Delete paciente
router.delete('/pacientes/:id', 
    param('id').isInt().withMessage('ID must be an integer'),
    validate,
    clinicaController.deletePaciente
);

module.exports = router;