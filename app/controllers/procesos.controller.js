const db = require("../models");
const procesosService = require("../services/procesos.services");
const { Op } = db.Sequelize;

// Crear un nuevo proceso
exports.createProceso = async (req, res) => {
    const { nombre, anio, periodo, inicio, fin, estatus } = req.body;
    try {
        const nuevoProceso = await procesosService.createProceso(nombre, anio, periodo, inicio, fin, estatus);
        return res.status(201).json({ message: "Proceso creado correctamente", data: nuevoProceso });
    } catch (error) {
        // Si el error es por duplicidad, se responde con 400
        const statusCode = error.message.toLowerCase().includes("ya existe") ? 400 : 500;
        return res.status(statusCode).json({ message: error.message || "Ocurrió un error al crear el proceso" });
    }
};

// Obtener todos los procesos con paginación opcional y filtrado por nombre
exports.getProcesos = async (req, res) => {
    const { offset, limit, nombre } = req.query;
    try {
        const filtros = {};

        if (nombre) {
            filtros.where = {
                nombre: {
                    [Op.iLike]: `%${nombre}%`
                }
            };
        }

        // Validar y parsear offset y limit, si se proporcionan
        const parsedOffset = parseInt(offset);
        const parsedLimit = parseInt(limit);
        if (!isNaN(parsedOffset) && !isNaN(parsedLimit)) {
            filtros.offset = parsedOffset;
            filtros.limit = parsedLimit;
        }

        const procesos = await procesosService.getProcesos(filtros);
        return res.status(200).json(procesos);
    } catch (error) {
        return res.status(500).json({ message: error.message || "Error al obtener los procesos" });
    }
};

// Obtener un proceso por ID
exports.getProcesoById = async (req, res) => {
    const { id } = req.params;
    try {
        const proceso = await procesosService.getProcesoById(id);
        return res.status(200).json(proceso);
    } catch (error) {
        // Si no se encuentra, se responde con 404
        const statusCode = error.message.toLowerCase().includes("no encontrado") ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || "Error al obtener el proceso" });
    }
};

// Actualizar un proceso por ID
exports.updateProceso = async (req, res) => {
    const { id } = req.params;
    const { nombre, anio, periodo, inicio, fin, estatus } = req.body;
    try {
        const procesoActualizado = await procesosService.updateProceso(id, nombre, anio, periodo, inicio, fin, estatus);
        return res.status(200).json({ message: "Proceso actualizado correctamente", data: procesoActualizado });
    } catch (error) {
        const statusCode = error.message.toLowerCase().includes("no encontrado") ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || "Error al actualizar el proceso" });
    }
};

// Eliminar un proceso por ID
exports.deleteProceso = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedRows = await procesosService.deleteProceso(id);
        if (deletedRows === 0) {
            return res.status(404).json({ message: `No se encontró el proceso con id=${id}` });
        }
        return res.status(200).json({ message: "Proceso eliminado correctamente" });
    } catch (error) {
        const statusCode = error.message.toLowerCase().includes("no se encontró") ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || "Error al eliminar el proceso" });
    }
};

// Eliminar todos los procesos
exports.deleteAllProcesos = async (req, res) => {
    try {
        const deletedRows = await procesosService.deleteAllProcesos();
        return res.status(200).json({ message: `${deletedRows} procesos eliminados correctamente` });
    } catch (error) {
        return res.status(500).json({ message: error.message || "Error al eliminar todos los procesos" });
    }
};
