const db = require("../models");
const Respuesta = db.respuestas;

class RespuestasService {
    // Crear una nueva respuesta
    async create(respuestaData) {
        try {
            return await Respuesta.create(respuestaData);
        } catch (error) {
            throw new Error(error.message || "Error al crear la respuesta");
        }
    }

    // Obtener todas las respuestas con filtros y paginación
    async findAll({ offset, limit, profesor, grupo, materia }) {
        const condition = {};

        if (profesor) {
            condition.where = { ...condition.where, profesor: { [db.Sequelize.Op.iLike]: `%${profesor}%` } };alumno
        }
        if (grupo) {
            condition.where = { ...condition.where, grupo: { [db.Sequelize.Op.iLike]: `%${grupo}%` } };
        }
        if (materia) {
            condition.where = { ...condition.where, materia: { [db.Sequelize.Op.iLike]: `%${materia}%` } };
        }

        if (offset >= 0 && limit >= 0) {
            condition.offset = parseInt(offset);
            condition.limit = parseInt(limit);
        }

        return await Respuesta.findAll({
            ...condition,
            include: [
                { model: db.preguntas, as: 'pregunta' }, 
                { model: db.opciones, as: 'opcion' }
            ]
        });
    }

    // Obtener una respuesta por ID
    async findOne(id) {
        const data = await Respuesta.findByPk(id, {
            include: [
                { model: db.preguntas, as: 'pregunta' }, 
                { model: db.opciones, as: 'opcion' }
            ]
        });

        if (!data) {
            throw new Error(`Respuesta no encontrada con id=${id}`);
        }

        return data;
    }

    // Actualizar una respuesta por ID
    async update(id, respuestaData) {
        const [num] = await Respuesta.update(respuestaData, { where: { id: id } });

        if (num === 1) {
            return { message: "Respuesta actualizada correctamente" };
        } else {
            throw new Error(`No se pudo actualizar la respuesta con id=${id}. Tal vez no se encontró o el cuerpo de la solicitud está vacío.`);
        }
    }

    // Eliminar una respuesta por ID
    async delete(id) {
        const num = await Respuesta.destroy({ where: { id: id } });

        if (num === 1) {
            return { message: "Respuesta eliminada correctamente" };
        } else {
            throw new Error(`No se pudo eliminar la respuesta con id=${id}. Tal vez no se encontró.`);
        }
    }

    // Eliminar todas las respuestas
    async deleteAll() {
        const nums = await Respuesta.destroy({ where: {}, truncate: false });

        if (nums > 0) {
            return { message: `${nums} respuestas eliminadas correctamente` };
        } else {
            throw new Error("No se encontraron respuestas para eliminar");
        }
    }

    // Guardar todas las respuestas
    async saveAll(respuestas) {
        if (!Array.isArray(respuestas) || respuestas.length === 0 ) {
            throw new Error("Se requiere un arreglo de respuestas.");
        }
        for (let i = 0; i < respuestas.length; i++) {
            const respuesta = respuestas[i];

            if (respuesta.opcionId) {
                
                const opcion = await db.opciones.findByPk(respuesta.opcionId);
                if (!opcion) {
                    throw new Error(`Opción no encontrada para opcionId=${respuesta.opcionId}`);
                }
                respuesta.respuesta = opcion.opcion;  // Guarda el texto de la opción
            } else if (respuesta.texto != null) {
                respuesta.respuesta = respuesta.texto; // Guarda el texto ingresado
            }
            else
            {
                break;
            }
        }

        return await db.respuestas.bulkCreate(respuestas);
    }
 
async verificarMaestros(alumno) {
    try {
        if (!alumno) {
            throw new Error('Se requiere el nombre del alumno');
        }

        // Buscar todas las respuestas registradas por ese alumno
        const respuestas = await Respuesta.findAll({
            where: { alumno },
            attributes: ['NombreMaestro'], // Campo correcto según tu modelo
            raw: true
        });

        // Normalizar nombres para evitar errores por mayúsculas/minúsculas
        const nombresEvaluados = respuestas.map(r => r.NombreMaestro?.toLowerCase());

        // Retornar la lista de maestros bloqueados (ya evaluados)
        return { maestrosBloqueados: nombresEvaluados };
    } catch (error) {
        console.error('Error verificando maestros:', error);
        throw new Error('Error al verificar maestros');
    }
}




       async obtenerMaestrosPorAlumno(nombreAlumno) {
        if (!nombreAlumno) {
            throw new Error("El nombre del alumno es requerido");
        }

        try {
            const respuestas = await Respuesta.findAll({
                where: { alumno: nombreAlumno },
                attributes: ['profesor'],
                group: ['profesor'],
                raw: true
            });

            return respuestas.map(r => r.profesor);
        } catch (error) {
            console.error("Error al obtener maestros por alumno:", error);
            throw new Error("No se pudieron obtener los maestros del alumno");
        }
    }


}

module.exports = new RespuestasService();
