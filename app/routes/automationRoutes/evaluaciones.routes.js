module.exports = (app) => {
  const auth = require("../../middlewares/auth");
  const evaluacion = require("../../controllers/evaluaciones.controller");
  const router = require("express").Router();

  // Crear una nueva evaluación
  router.post("/", evaluacion.createEvaluacion);  // Acceso público (puedes poner auth si lo necesitas)

  // Obtener todas las evaluaciones
  router.get("/", evaluacion.getEvaluaciones);  // Acceso público (puedes poner auth si lo necesitas)
  
  // Obtener una evaluación específica por ID
  router.get("/:id", evaluacion.getEvaluacionById);  // Acceso público (puedes poner auth si lo necesitas)
  
  // Actualizar una evaluación por ID
  router.put("/:id", evaluacion.updateEvaluacion);  // Acceso público (puedes poner auth si lo necesitas)
  
  // Eliminar una evaluación por ID
  router.delete("/:id", evaluacion.deleteEvaluacion);  // Acceso restringido con auth
  
  // Eliminar todas las evaluaciones
  router.delete("/", evaluacion.deleteAllEvaluaciones);  // Acceso restringido con auth

  // Usa las rutas bajo '/evaluaciones' y aplica el middleware de autenticación
  app.use("/evaluaciones", auth, router);
};