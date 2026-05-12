module.exports = (app) => {
  const auth = require("../../middlewares/auth");
  const categorias = require("../../controllers/categorias.controller");
  const router = require("express").Router();

  // Crear una nueva categoría
  router.post("/", categorias.createCategoria); // Cambié create a createCategoria

  // Obtener todas las categorías con filtros y paginación opcionales
  router.get("/", categorias.getCategorias); // Cambié findAll a getCategorias

  // Obtener una categoría por ID
  router.get("/:id", categorias.getCategoriaById); // Cambié findOne a getCategoriaById

  // Actualizar una categoría por ID
  router.put("/:id", categorias.updateCategoria); // Cambié update a updateCategoria

  // Eliminar una categoría por ID
  router.delete("/:id", categorias.deleteCategoria); // Cambié delete a deleteCategoria

  // Eliminar todas las categorías
  router.delete("/", categorias.deleteAllCategorias); // Cambié deleteAll a deleteAllCategorias

  app.use("/categorias", auth, router);
};
