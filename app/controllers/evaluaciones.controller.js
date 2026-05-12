const evaluacionService = require("../services/evaluaciones.services");

// Crear una nueva evaluación
exports.createEvaluacion = async (req, res) => {
    try {
        const nuevaEvaluacion = await evaluacionService.createEvaluacionService(req.body);
        res.status(201).json({ message: "Evaluación creada correctamente", data: nuevaEvaluacion });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Obtener todas las evaluaciones
exports.getEvaluaciones = async (req, res) => {
    try {
        const evaluaciones = await evaluacionService.getEvaluacionesService(req.query);
        res.status(200).json(evaluaciones);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Obtener una evaluación por ID
exports.getEvaluacionById = async (req, res) => {
    const { id } = req.params;
    try {
        const evaluacion = await evaluacionService.getEvaluacionByIdService(id);
        res.status(200).json(evaluacion);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Actualizar una evaluación por ID
exports.updateEvaluacion = async (req, res) => {
    const { id } = req.params;
    try {
        const evaluacionActualizada = await evaluacionService.updateEvaluacionService(id, req.body);
        res.status(200).json({ message: "Evaluación actualizada correctamente", data: evaluacionActualizada });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Eliminar una evaluación por ID
exports.deleteEvaluacion = async (req, res) => {
    const { id } = req.params;
    try {
        const message = await evaluacionService.deleteEvaluacionService(id);
        res.status(200).json({ message });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Eliminar todas las evaluaciones
exports.deleteAllEvaluaciones = async (req, res) => {
    try {
        const message = await evaluacionService.deleteAllEvaluacionesService();
        res.status(200).json({ message });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
