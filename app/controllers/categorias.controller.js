const CategoriaService = require("../services/categorias.services")

exports.createCategoria = async (req, res) => {
    try {
        const nuevaCategoria = await CategoriaService.createCategoria(req.body);
        res.status(201).json({ message: "Categoría creada correctamente", data: nuevaCategoria });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getCategorias = async (req, res) => {
    try {
        const categorias = await CategoriaService.getCategorias(req.query);
        res.status(200).json(categorias);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getCategoriaById = async (req, res) => {
    try {
        const categoria = await CategoriaService.getCategoriaById(req.params.id);
        res.status(200).json(categoria);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.updateCategoria = async (req, res) => {
    try {
        const categoriaActualizada = await CategoriaService.updateCategoria(req.params.id, req.body);
        res.status(200).json({ message: "Categoría actualizada correctamente", data: categoriaActualizada });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteCategoria = async (req, res) => {
    try {
        await CategoriaService.deleteCategoria(req.params.id);
        res.status(200).json({ message: "Categoría eliminada correctamente" });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.deleteAllCategorias = async (req, res) => {
    try {
        const deletedRows = await CategoriaService.deleteAllCategorias();
        res.status(200).json({ message: `${deletedRows} categorías eliminadas correctamente` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
