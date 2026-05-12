const db = require("../models");
const Pregunta = db.preguntas;

class PreguntasService {
    // Crear una nueva pregunta
    async createPregunta({ texto, tipo, orden, categoriaId }) {
        const preguntaExistente = await Pregunta.findOne({ where: { texto, categoriaId } });

        if (preguntaExistente) {
            throw new Error("La pregunta ya existe para esta categoría");
        }

        return await Pregunta.create({ texto, tipo, orden, categoriaId });
    }

    // Obtener todas las preguntas con filtros y paginación opcionales
    async getPreguntas({ texto, offset, limit }) {
        const filtros = {};

        if (texto) {
            filtros.where = {
                texto: {
                    [db.Sequelize.Op.iLike]: `%${texto}%`
                }
            };
        }

        if (offset && limit) {
            filtros.offset = parseInt(offset, 10);
            filtros.limit = parseInt(limit, 10);
        }

        return await Pregunta.findAll({
            ...filtros,
            include: [{ model: db.categorias, as: "categoria" }],
            order: [["orden", "ASC"]]
        });
    }

    // Obtener una pregunta por ID
    async getPreguntaById(id) {
        const pregunta = await Pregunta.findByPk(id, {
            include: [{ model: db.categorias, as: "categoria" }]
        });

        if (!pregunta) {
            throw new Error(`Pregunta no encontrada con id=${id}`);
        }

        return pregunta;
    }

    // Actualizar una pregunta por ID
    async updatePregunta(id, { texto, tipo, orden, categoriaId }) {
        const pregunta = await Pregunta.findByPk(id);

        if (!pregunta) {
            throw new Error("Pregunta no encontrada");
        }

        pregunta.texto = texto ?? pregunta.texto;
        pregunta.tipo = tipo ?? pregunta.tipo;
        pregunta.orden = orden ?? pregunta.orden;
        pregunta.categoriaId = categoriaId ?? pregunta.categoriaId;

        return await pregunta.save();
    }

    // Eliminar una pregunta por ID
    async deletePregunta(id) {
        const deletedRows = await Pregunta.destroy({ where: { id } });

        if (deletedRows === 0) {
            throw new Error(`No se encontró la pregunta con id=${id}`);
        }

        return deletedRows;
    }

    // Eliminar todas las preguntas
    async deleteAllPreguntas() {
        const deletedRows = await Pregunta.destroy({ where: {}, truncate: false });

        if (deletedRows === 0) {
            throw new Error("No se encontraron preguntas para eliminar");
        }

        return deletedRows;
    }
}

module.exports = new PreguntasService();
