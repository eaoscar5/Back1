const ResultadosService = require('../services/resultados.service');

class ResultadosController {
    async getMaestrosPorCarreraYPeriodo(req, res) {
        const { carrera, anio, periodo } = req.query;

        try {
            const resultadosService = new ResultadosService();
            const maestros = await resultadosService.getMaestrosPorCarreraYPeriodo(carrera, anio, periodo);
            res.status(200).json(maestros);
        } catch (error) {
            console.error('Error en el controlador:', error);
            res.status(500).json({ message: 'Error al obtener los maestros' });
        }
    }

    
}

module.exports = new ResultadosController();