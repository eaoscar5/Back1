module.exports = (app) => {
  const auth = require("../../middlewares/auth");
  const respuestas = require("../../controllers/respuestas.controller");
  const router = require("express").Router();

  router.post("/", respuestas.create);
  router.get("/", respuestas.findAll);
  router.get("/maestros-alumno/:nombre", respuestas.obtenerMaestrosPorAlumno);
  router.get("/:id", respuestas.findOne);
  router.put("/:id", respuestas.update);
  router.delete("/:id", respuestas.delete);
  router.delete("/", respuestas.deleteAll);
  router.post("/saveAll", respuestas.saveAll);

  router.post("/verificar-maestros", auth, respuestas.verificarMaestros);

  app.use("/respuestas", auth, router);
};
