module.exports = (app) => {
    const auth = require("../../middlewares/auth");
    const procesos = require("../../controllers/procesos.controller");
    const router = require("express").Router();
  
    router.post("/", procesos.createProceso);
    router.get("/", procesos.getProcesos);
    router.get("/:id", procesos.getProcesoById);
    router.put("/:id", procesos.updateProceso);
    router.delete("/:id", procesos.deleteProceso);
    router.delete("/", procesos.deleteAllProcesos);
  
    app.use("/procesos", auth, router);
  };
  