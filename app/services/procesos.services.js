const db = require("../models");
const { Op } = require("sequelize");
const Proceso = db.procesos;

// Función auxiliar para formatear fechas a ISO agregando la hora
const formatDate = (date, isStart = true) => {
    if (date && typeof date === 'string' && !date.includes("T")) {
        return isStart ? `${date}T00:00:00` : `${date}T23:59:59`;
    }
    return date;
};

// Función auxiliar para validar que la fecha de inicio sea menor que la fecha de fin
const validateDateRange = (inicio, fin) => {
    if (new Date(inicio) >= new Date(fin)) {
        throw new Error("La fecha de inicio debe ser menor que la fecha de fin");
    }
};

// Función auxiliar para validar el valor de periodo
const validatePeriodo = (periodo) => {
    const validPeriods = [1, 2, 3];
    if (!validPeriods.includes(Number(periodo))) {
        throw new Error(`El valor de periodo debe ser uno de los siguientes: ${validPeriods.join(", ")}`);
    }
};

const createProceso = async (nombre, anio, periodo, inicio, fin, estatus) => {
    try {
        // Validar que se hayan proporcionado los campos obligatorios
        if (!nombre || !anio || !periodo || !inicio || !fin) {
            throw new Error("Todos los campos obligatorios deben ser proporcionados");
        }

        // Asignar valor por defecto a estatus si no se proporciona
        if (estatus == null) {
            estatus = true;
        }

        // Validar que el periodo tenga un valor permitido
        validatePeriodo(periodo);

        // Formatear fechas si es necesario
        inicio = formatDate(inicio, true);
        fin = formatDate(fin, false);

        // Validar el rango de fechas
        validateDateRange(inicio, fin);

        // Verificar si ya existe un proceso con el mismo nombre, año y periodo
        const procesoExistente = await Proceso.findOne({ where: { nombre, anio, periodo } });
        if (procesoExistente) {
            throw new Error("El proceso ya existe con ese nombre, año y periodo");
        }

        const nuevoProceso = await Proceso.create({
            nombre,
            anio,
            periodo,
            inicio,
            fin,
            estatus
        });

        return nuevoProceso;
    } catch (error) {
        throw new Error(error.message || "Ocurrió un error al crear el proceso");
    }
};

const getProcesos = async (filtros = {}) => {
    try {
        const procesos = await Proceso.findAll(filtros);
        return procesos;
    } catch (error) {
        throw new Error(error.message || "Error al obtener los procesos");
    }
};

const getProcesoById = async (id) => {
    try {
        const proceso = await Proceso.findByPk(id);
        if (!proceso) {
            throw new Error(`Proceso no encontrado con id=${id}`);
        }
        return proceso;
    } catch (error) {
        throw new Error(error.message || "Error al obtener el proceso");
    }
};

const updateProceso = async (id, nombre, anio, periodo, inicio, fin, estatus) => {
    try {
        const proceso = await Proceso.findByPk(id);
        if (!proceso) {
            throw new Error("Proceso no encontrado");
        }

        // Asignar valor por defecto a estatus si no se proporciona
        if (estatus == null) {
            estatus = true;
        }

        // Preparar nuevos valores: si no se proporcionan, se mantienen los existentes
        const newNombre = nombre ?? proceso.nombre;
        const newAnio = anio ?? proceso.anio;
        const newPeriodo = periodo ?? proceso.periodo;
        const newInicio = inicio ? formatDate(inicio, true) : proceso.inicio;
        const newFin = fin ? formatDate(fin, false) : proceso.fin;

        // Validar el nuevo valor de periodo si fue modificado
        if (periodo !== undefined) {
            validatePeriodo(newPeriodo);
        }

        // Validar el rango de fechas si se actualiza alguna de ellas
        if (inicio || fin) {
            validateDateRange(newInicio, newFin);
        }

        // Verificar que la nueva combinación de nombre, año y periodo no duplique otro registro
        if (newNombre !== proceso.nombre || newAnio !== proceso.anio || newPeriodo !== proceso.periodo) {
            const duplicate = await Proceso.findOne({
                where: {
                    nombre: newNombre,
                    anio: newAnio,
                    periodo: newPeriodo,
                    id: { [Op.ne]: id }
                }
            });
            if (duplicate) {
                throw new Error("Ya existe un proceso con ese nombre, año y periodo");
            }
        }

        // Actualizar los campos del proceso
        proceso.nombre = newNombre;
        proceso.anio = newAnio;
        proceso.periodo = newPeriodo;
        proceso.inicio = newInicio;
        proceso.fin = newFin;
        proceso.estatus = estatus;

        await proceso.save();
        return proceso;
    } catch (error) {
        throw new Error(error.message || "Error al actualizar el proceso");
    }
};

const deleteProceso = async (id) => {
    try {
        const deletedRows = await Proceso.destroy({ where: { id } });
        if (deletedRows === 0) {
            throw new Error(`No se encontró el proceso con id=${id}`);
        }
        return deletedRows;
    } catch (error) {
        throw new Error(error.message || "Error al eliminar el proceso");
    }
};

const deleteAllProcesos = async () => {
    try {
        const deletedRows = await Proceso.destroy({ where: {}, truncate: false });
        return deletedRows;
    } catch (error) {
        throw new Error(error.message || "Error al eliminar todos los procesos");
    }
};

module.exports = {
    createProceso,
    getProcesos,
    getProcesoById,
    updateProceso,
    deleteProceso,
    deleteAllProcesos
};
