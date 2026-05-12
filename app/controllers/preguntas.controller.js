const PreguntasService = require("../services/preguntas.services");

exports.createPregunta = async (req, res) => {
    try {
        const nuevaPregunta = await PreguntasService.createPregunta(req.body);
        res.status(201).json({ message: "Pregunta creada correctamente", data: nuevaPregunta });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getPreguntas = async (req, res) => {
    try {
        const preguntas = await PreguntasService.getPreguntas(req.query);
        res.status(200).json(preguntas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getPreguntaById = async (req, res) => {
    try {
        const pregunta = await PreguntasService.getPreguntaById(req.params.id);
        res.status(200).json(pregunta);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.updatePregunta = async (req, res) => {
    try {
        const preguntaActualizada = await PreguntasService.updatePregunta(req.params.id, req.body);
        res.status(200).json({ message: "Pregunta actualizada correctamente", data: preguntaActualizada });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deletePregunta = async (req, res) => {
    try {
        await PreguntasService.deletePregunta(req.params.id);
        res.status(200).json({ message: "Pregunta eliminada correctamente" });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.deleteAllPreguntas = async (req, res) => {
    try {
        const deletedRows = await PreguntasService.deleteAllPreguntas();
        res.status(200).json({ message: `${deletedRows} preguntas eliminadas correctamente` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
