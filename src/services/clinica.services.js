const clinica = require('../models/clinica.model');

exports.getAllPacientesID = async () => {
    return await clinica.findAll();
}

exports.getPacienteByID = async (id) => {
    return await clinica.findByPk(id);
}

exports.createPaciente = async (pacienteData) => {
    return await clinica.create(pacienteData);
}

exports.updatePaciente = async (id, pacienteData) => {
    const paciente = await clinica.findByPk(id);
    if (paciente) {
        return await paciente.update(pacienteData);
    }
    return null;
}

exports.deletePaciente = async (id) => {
    const paciente = await clinica.findByPk(id);
    if (paciente) {
        await paciente.destroy();
        return true;
    }
    return false;
} 