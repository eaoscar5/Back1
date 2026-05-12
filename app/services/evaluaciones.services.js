const db = require("../models");
const Evaluacion = db.evaluaciones;

// Crear una nueva evaluación
exports.createEvaluacionService = async (data) => {
    const { nombre, materia, maestro, grupo, alumno, procesoId, instrumentoId, estatus } = data;

    // Validación de campos obligatorios
    if (estatus === undefined || estatus === null) {
        throw new Error("El campo 'estatus' es obligatorio");
    }

    // Validar que los campos de relaciones no sean nulos
    if (!procesoId || !instrumentoId) {
        throw new Error("'procesoId' e 'instrumentoId' son obligatorios");
    }

    try {
        const nuevaEvaluacion = await Evaluacion.create({
            nombre,
            materia,
            maestro,
            grupo,
            alumno,
            procesoId,
            instrumentoId,
            estatus
        });

        return nuevaEvaluacion;
    } catch (error) {
        throw new Error(error.message || "Ocurrió un error al crear la evaluación");
    }
};

// Obtener todas las evaluaciones
exports.getEvaluacionesService = async (filters = {}) => {
    const { nombre } = filters;

    try {
        const queryFilters = {};

        if (nombre) {
            queryFilters.where = {
                nombre: {
                    [db.Sequelize.Op.iLike]: `%${nombre}%`
                }
            };
        }

        const evaluaciones = await Evaluacion.findAll({
            where: queryFilters.where,
            attributes: [
                "id", "nombre", "materia", "maestro", "grupo", "alumno", "estatus",
                "procesoId", "instrumentoId", "createdAt", "updatedAt"
            ],
            include: [
                {
                    model: db.procesos,
                    as: 'proceso',
                    attributes: ['id', 'nombre']
                },
                {
                    model: db.instrumentos,
                    as: 'instrumento',
                    attributes: ['id', 'nombre']
                }
            ]
        });

        return evaluaciones;
    } catch (error) {
        throw new Error(error.message || "Error al obtener las evaluaciones");
    }
};

// Obtener una evaluación por ID
exports.getEvaluacionByIdService = async (id) => {
    try {
        const evaluacion = await Evaluacion.findByPk(id, {
            attributes: [
                "id", "nombre", "materia", "maestro", "grupo", "alumno", "estatus",
                "procesoId", "instrumentoId", "createdAt", "updatedAt"
            ],
            include: [
                {
                    model: db.procesos,
                    as: 'proceso',
                    attributes: ['id', 'nombre']
                },
                {
                    model: db.instrumentos,
                    as: 'instrumento',
                    attributes: ['id', 'nombre']
                }
            ]
        });

        if (!evaluacion) {
            throw new Error(`Evaluación no encontrada con id=${id}`);
        }

        return evaluacion;
    } catch (error) {
        throw new Error(error.message || "Error al obtener la evaluación");
    }
};

// Actualizar una evaluación por ID
exports.updateEvaluacionService = async (id, data) => {
    const { nombre, materia, maestro, grupo, alumno, procesoId, instrumentoId, estatus } = data;

    // Validación de campos obligatorios
    if (estatus === undefined || estatus === null) {
        throw new Error("El campo 'estatus' es obligatorio");
    }

    // Validar que los campos de relaciones no sean nulos
    if (!procesoId || !instrumentoId) {
        throw new Error("'procesoId' e 'instrumentoId' son obligatorios");
    }

    try {
        const evaluacion = await Evaluacion.findByPk(id);

        if (!evaluacion) {
            throw new Error("Evaluación no encontrada");
        }

        evaluacion.nombre = nombre ?? evaluacion.nombre;
        evaluacion.materia = materia ?? evaluacion.materia;
        evaluacion.maestro = maestro ?? evaluacion.maestro;
        evaluacion.grupo = grupo ?? evaluacion.grupo;
        evaluacion.alumno = alumno ?? evaluacion.alumno;
        evaluacion.procesoId = procesoId ?? evaluacion.procesoId;
        evaluacion.instrumentoId = instrumentoId ?? evaluacion.instrumentoId;
        evaluacion.estatus = estatus ?? evaluacion.estatus;

        await evaluacion.save();

        return evaluacion;
    } catch (error) {
        throw new Error(error.message || "Error al actualizar la evaluación");
    }
};

// Eliminar una evaluación por ID
exports.deleteEvaluacionService = async (id) => {
    try {
        const deletedRows = await Evaluacion.destroy({ where: { id } });

        if (deletedRows === 0) {
            throw new Error(`No se encontró la evaluación con id=${id}`);
        }

        return "Evaluación eliminada correctamente";
    } catch (error) {
        throw new Error(error.message || "Error al eliminar la evaluación");
    }
};

// Eliminar todas las evaluaciones
exports.deleteAllEvaluacionesService = async () => {
    try {
        const deletedRows = await Evaluacion.destroy({ where: {}, truncate: false });

        if (deletedRows === 0) {
            throw new Error("No se encontraron evaluaciones para eliminar");
        }

        return `${deletedRows} evaluaciones eliminadas correctamente`;
    } catch (error) {
        throw new Error(error.message || "Error al eliminar todas las evaluaciones");
    }
};
