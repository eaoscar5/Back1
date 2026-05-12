module.exports = (app) => {
  const auth = require("../../middlewares/auth");
  const opciones = require("../../controllers/opciones.controller");
  const router = require("express").Router();

  router.post("/", opciones.createOpcion);
  router.get("/", opciones.getOpciones);
  router.get("/:id", opciones.getOpcionById);
  router.put("/:id", opciones.updateOpcion);
  router.delete("/:id", opciones.deleteOpcion);
  router.delete("/", opciones.deleteAllOpciones);

  app.use("/opciones", auth, router);
};
