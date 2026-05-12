const db = require("../models");
const Categoria = db.categorias;

class CategoriaService {
    // Crear una nueva categoría
    async createCategoria({ nombre, orden, instrumentoId }) {
        // Verificar si la categoría ya existe
        const categoriaExistente = await Categoria.findOne({ where: { nombre, instrumentoId } });
        if (categoriaExistente) {
            throw new Error("La categoría ya existe para este instrumento");
        }

        return await Categoria.create({ nombre, orden, instrumentoId });
    }

    // Obtener todas las categorías con filtros y paginación opcionales
    async getCategorias({ nombre, offset, limit }) {
        const filtros = {};

        if (nombre) {
            filtros.where = {
                nombre: {
                    [db.Sequelize.Op.iLike]: `%${nombre}%`
                }
            };
        }

        if (offset && limit) {
            filtros.offset = parseInt(offset, 10);
            filtros.limit = parseInt(limit, 10);
        }

        return await Categoria.findAll({
            ...filtros,
            include: [
                { model: db.preguntas, as: "preguntas" },
                { model: db.instrumentos, as: "instrumento", attributes: ["id", "nombre"] }
            ],
            order: [["orden", "ASC"]]
        });
    }

    // Obtener una categoría por ID
    async getCategoriaById(id) {
        const categoria = await Categoria.findByPk(id, {
            include: [
                { model: db.preguntas, as: "preguntas" },
                { model: db.instrumentos, as: "instrumento", attributes: ["id", "nombre"] }
            ]
        });

        if (!categoria) {
            throw new Error(`Categoría no encontrada con id=${id}`);
        }

        return categoria;
    }

    // Actualizar una categoría por ID
    async updateCategoria(id, { nombre, orden, instrumentoId }) {
        const categoria = await Categoria.findByPk(id);

        if (!categoria) {
            throw new Error("Categoría no encontrada");
        }

        categoria.nombre = nombre ?? categoria.nombre;
        categoria.orden = orden ?? categoria.orden;
        categoria.instrumentoId = instrumentoId ?? categoria.instrumentoId;

        return await categoria.save();
    }

    // Eliminar una categoría por ID
    async deleteCategoria(id) {
        const deletedRows = await Categoria.destroy({ where: { id } });
        if (deletedRows === 0) {
            throw new Error(`No se encontró la categoría con id=${id}`);
        }

        return deletedRows;
    }

    // Eliminar todas las categorías
    async deleteAllCategorias() {
        return await Categoria.destroy({ where: {}, truncate: false });
    }
}

module.exports = new CategoriaService();
