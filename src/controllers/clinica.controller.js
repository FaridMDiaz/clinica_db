const clinicaService = require('../services/clinica.service');

exports.getAllPacientes = async (req, res) => {
    try {
        const pacientes = await clinicaService.getAllPacientesID();
        res.status(200).json(pacientes);
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error'});
    }
}
exports.getPacienteByID = async (req, res) => {
    try {
        const id = req.params.id;
        const paciente = await clinicaService.getPacienteByID(id);
        if (paciente) {
            res.status(200).json(paciente);
        } else {
            res.status(404).json({error: 'Paciente not found'});
        }
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error'});
    }
}

exports.createPaciente = async (req, res) => {
    try {
        const pacienteData = req.body;
        const newPaciente = await clinicaService.createPaciente(pacienteData);
        res.status(201).json(newPaciente);
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error'});
    }
}

exports.updatePaciente = async (req, res) => {
    try {
        const id = req.params.id;
        const pacienteData = req.body;
        const updatedPaciente = await clinicaService.updatePaciente(id, pacienteData);
        if (updatedPaciente) {
            res.status(200).json(updatedPaciente);
        } else {
            res.status(404).json({error: 'Paciente not found'});
        }
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error'});
    }
} 
exports.deletePaciente = async (req, res) => {
    try {
        const id = req.params.id;
        const deleted = await clinicaService.deletePaciente(id);
        if (deleted) {
            res.status(200).json({message: 'Paciente deleted successfully'});
        } else {
            res.status(404).json({error: 'Paciente not found'});
        }
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error'});
    }
}

exports.getMedicoByName = async (req, res) => {
    try {
        const doctor = req.params.doctor;
        const medico = await clinicaService.getMedicoByName(doctor);
        if (medico) {
            res.status(200).json(medico);
        } else {
            res.status(404).json({error: 'Medico not found'});
        }
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error'});
    }
} 
exports.getAllCitasID = async (req, res) => {
    try {
        const citas = await clinicaService.getAllCitasID();
        res.status(200).json(citas);
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error'});
    }
} 
