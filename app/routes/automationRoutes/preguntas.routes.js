module.exports = (app) => {
  const auth = require("../../middlewares/auth");
  const preguntas = require("../../controllers/preguntas.controller"); 
  const router = require("express").Router();

  router.post("/", preguntas.createPregunta);
  router.get("/", preguntas.getPreguntas);
  router.get("/:id", preguntas.getPreguntaById);
  router.put("/:id", preguntas.updatePregunta);
  router.delete("/:id", preguntas.deletePregunta);
  router.delete("/", preguntas.deleteAllPreguntas);
  app.use("/preguntas", auth, router);
};
