module.exports = (app) => {
  const auth = require("../../middlewares/auth");
  const instrumento = require("../../controllers/instrumento.controller");
  const router = require("express").Router();

  router.post("/", instrumento.createInstrumento);
  router.get("/", instrumento.getInstrumentos);
  router.get("/:id", instrumento.getInstrumentoById);
  router.put("/:id", instrumento.updateInstrumento);
  router.delete("/:id", instrumento.deleteInstrumento);
  router.delete("/", instrumento.deleteAllInstrumentos);

  app.use("/instrumentos", auth, router);
};
