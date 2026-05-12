const db = require("../models");
const Opciones = db.opciones;

class OpcionesService {
    // Crear una nueva opción
    async createOpcion({ opcion, nivel }) {
        const opcionExistente = await Opciones.findOne({ where: { opcion } });

        if (opcionExistente) {
            throw new Error("La opción ya existe");
        }

        return await Opciones.create({ opcion, nivel });
    }

    // Obtener todas las opciones con filtros y paginación opcionales
    async getOpciones({ opcion, offset, limit }) {
        const filtros = {};

        if (opcion) {
            filtros.where = {
                opcion: {
                    [db.Sequelize.Op.iLike]: `%${opcion}%`
                }
            };
        }

        if (offset && limit) {
            filtros.offset = parseInt(offset, 10);
            filtros.limit = parseInt(limit, 10);
        }

        return await Opciones.findAll({
            ...filtros,
            order: [["nivel", "ASC"]] // Ordenar por el campo `nivel`
        });
    }

    // Obtener una opción por ID
    async getOpcionById(id) {
        const opcion = await Opciones.findByPk(id);

        if (!opcion) {
            throw new Error(`Opción no encontrada con id=${id}`);
        }

        return opcion;
    }

    // Actualizar una opción por ID
    async updateOpcion(id, { opcion, nivel }) {
        const opcionExistente = await Opciones.findByPk(id);

        if (!opcionExistente) {
            throw new Error("Opción no encontrada");
        }

        opcionExistente.opcion = opcion ?? opcionExistente.opcion;
        opcionExistente.nivel = nivel ?? opcionExistente.nivel;

        return await opcionExistente.save();
    }

    // Eliminar una opción por ID
    async deleteOpcion(id) {
        const deletedRows = await Opciones.destroy({ where: { id } });

        if (deletedRows === 0) {
            throw new Error(`No se encontró la opción con id=${id}`);
        }

        return deletedRows;
    }

    // Eliminar todas las opciones
    async deleteAllOpciones() {
        const deletedRows = await Opciones.destroy({ where: {}, truncate: false });

        if (deletedRows === 0) {
            throw new Error("No se encontraron opciones para eliminar");
        }

        return deletedRows;
    }
}

module.exports = new OpcionesService();
