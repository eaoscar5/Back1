const InstrumentoService = require("../services/instrumento.services")

exports.createInstrumento = async (req, res) => {
    try {
        const nuevoInstrumento = await InstrumentoService.createInstrumento(req.body);
        res.status(201).json({ message: "Instrumento creado correctamente", data: nuevoInstrumento });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getInstrumentos = async (req, res) => {
    try {
        const instrumentos = await InstrumentoService.getInstrumentos(req.query);
        res.status(200).json(instrumentos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getInstrumentoById = async (req, res) => {
    try {
        const instrumento = await InstrumentoService.getInstrumentoById(req.params.id);
        res.status(200).json(instrumento);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.updateInstrumento = async (req, res) => {
    try {
        const instrumentoActualizado = await InstrumentoService.updateInstrumento(req.params.id, req.body);
        res.status(200).json({ message: "Instrumento actualizado correctamente", data: instrumentoActualizado });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteInstrumento = async (req, res) => {
    try {
        await InstrumentoService.deleteInstrumento(req.params.id);
        res.status(200).json({ message: "Instrumento eliminado correctamente" });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.deleteAllInstrumentos = async (req, res) => {
    try {
        const deletedRows = await InstrumentoService.deleteAllInstrumentos();
        res.status(200).json({ message: `${deletedRows} instrumentos eliminados correctamente` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
