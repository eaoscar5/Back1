module.exports = (app) => {
    const auth = require("../../middlewares/auth"); // Middleware de autenticación
    const resultados = require("../../controllers/resultados.controller"); // Importa el controlador

    var router = require("express").Router();

    // Ruta para obtener maestros por carrera y período
    router.get("/maestros", resultados.getMaestrosPorCarreraYPeriodo);

    // Asocia las rutas al endpoint "/resultados" y aplica el middleware de autenticación
    app.use("/resultados", auth, router);
};