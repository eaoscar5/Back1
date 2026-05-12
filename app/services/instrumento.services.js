const db = require("../models");
const Instrumento = db.instrumentos;

class InstrumentoService {
    // Crear un nuevo instrumento
    async createInstrumento({ nombre, tipo }) {
        const instrumentoExistente = await Instrumento.findOne({ where: { nombre } });

        if (instrumentoExistente) {
            throw new Error("El instrumento ya existe con ese nombre");
        }

        return await Instrumento.create({ nombre, tipo });
    }

    // Obtener todos los instrumentos con filtros opcionales
    async getInstrumentos({ nombre }) {
        const filtros = {};

        if (nombre) {
            filtros.where = {
                nombre: {
                    [db.Sequelize.Op.iLike]: `%${nombre}%`
                }
            };
        }

        return await Instrumento.findAll({
            where: filtros.where,
            attributes: ["id", "nombre", "tipo", "createdAt", "updatedAt"]
        });
    }

    // Obtener un instrumento por ID
    async getInstrumentoById(id) {
        const instrumento = await Instrumento.findByPk(id, {
            attributes: ["id", "nombre", "tipo", "createdAt", "updatedAt"]
        });

        if (!instrumento) {
            throw new Error(`Instrumento no encontrado con id=${id}`);
        }

        return instrumento;
    }

    // Actualizar un instrumento por ID
    async updateInstrumento(id, { nombre, tipo }) {
        const instrumento = await Instrumento.findByPk(id);

        if (!instrumento) {
            throw new Error("Instrumento no encontrado");
        }

        instrumento.nombre = nombre ?? instrumento.nombre;
        instrumento.tipo = tipo ?? instrumento.tipo;

        return await instrumento.save();
    }

    // Eliminar un instrumento por ID
    async deleteInstrumento(id) {
        const deletedRows = await Instrumento.destroy({ where: { id } });

        if (deletedRows === 0) {
            throw new Error(`No se encontró el instrumento con id=${id}`);
        }

        return deletedRows;
    }

    // Eliminar todos los instrumentos
    async deleteAllInstrumentos() {
        const deletedRows = await Instrumento.destroy({ where: {}, truncate: false });

        if (deletedRows === 0) {
            throw new Error("No se encontraron instrumentos para eliminar");
        }

        return deletedRows;
    }
}

module.exports = new InstrumentoService();
