const OpcionesService = require("../services/opciones.services");

exports.createOpcion = async (req, res) => {
    try {
        const nuevaOpcion = await OpcionesService.createOpcion(req.body);
        res.status(201).json({ message: "Opción creada correctamente", data: nuevaOpcion });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getOpciones = async (req, res) => {
    try {
        const opciones = await OpcionesService.getOpciones(req.query);
        res.status(200).json(opciones);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getOpcionById = async (req, res) => {
    try {
        const opcion = await OpcionesService.getOpcionById(req.params.id);
        res.status(200).json(opcion);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.updateOpcion = async (req, res) => {
    try {
        const opcionActualizada = await OpcionesService.updateOpcion(req.params.id, req.body);
        res.status(200).json({ message: "Opción actualizada correctamente", data: opcionActualizada });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteOpcion = async (req, res) => {
    try {
        await OpcionesService.deleteOpcion(req.params.id);
        res.status(200).json({ message: "Opción eliminada correctamente" });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.deleteAllOpciones = async (req, res) => {
    try {
        const deletedRows = await OpcionesService.deleteAllOpciones();
        res.status(200).json({ message: `${deletedRows} opciones eliminadas correctamente` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
