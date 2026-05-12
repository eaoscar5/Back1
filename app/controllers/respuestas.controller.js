const RespuestasService = require("../services/respuestas.services");

exports.create = async (req, res) => {
    try {
        const data = await RespuestasService.create(req.body);
        res.status(201).send(data);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.findAll = async (req, res) => {
    try {
        const data = await RespuestasService.findAll(req.query);
        res.send(data);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.findOne = async (req, res) => {
    try {
        const data = await RespuestasService.findOne(req.params.id);
        res.send(data);
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        const result = await RespuestasService.update(req.params.id, req.body);
        res.send(result);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.delete = async (req, res) => {
    try {
        const result = await RespuestasService.delete(req.params.id);
        res.send(result);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteAll = async (req, res) => {
    try {
        const result = await RespuestasService.deleteAll();
        res.send(result);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.saveAll = async (req, res) => {
    try {
        const result = await RespuestasService.saveAll(req.body);
        res.send({ message: `${result.length} respuestas guardadas correctamente`, data: result });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.verificarMaestros = async (req, res) => {
    try {
        const { alumno } = req.body;

        if (!alumno) {
            return res.status(400).json({
                success: false,
                message: "Se requiere el nombre del alumno"
            });
        }

        const resultado = await RespuestasService.verificarMaestros(alumno);

        res.json({
            success: true,
            maestrosBloqueados: resultado.maestrosBloqueados
        });
    } catch (error) {
        console.error('Error en verificarMaestros:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.obtenerMaestrosPorAlumno = async (req, res) => {
    try {
        const nombreAlumno = req.params.nombre;

        if (!nombreAlumno) {
            return res.status(400).send({ message: "El nombre del alumno es requerido" });
        }

        const maestros = await RespuestasService.obtenerMaestrosPorAlumno(nombreAlumno);
        res.send({ maestros });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

