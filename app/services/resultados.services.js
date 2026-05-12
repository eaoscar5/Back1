const axios = require('axios');
const ApiUniversidadService = require('./ApiUniversidadService'); // Importa el servicio de la API de la universidad

class ResultadosService {
  constructor() {
    this.apiUniversidadService = ApiUniversidadService; // Instancia del servicio de la API de la universidad
  }

  async getMaestrosPorCarreraYPeriodo(carrera, anio, periodo) {
    const token = localStorage.getItem('token'); // Obtén el token de autenticación

    if (!token) {
      throw new Error('No se encontró el token de autenticación');
    }

    try {
      // Usa el método getTeachersByYearAndPeriod de ApiUniversidadService
      const maestros = await this.apiUniversidadService.getTeachersByYearAndPeriod(
        token,
        anio,
        periodo,
        carrera
      );
      return maestros;
    } catch (error) {
      console.error('Error al obtener maestros', error);
      throw error;
    }
  }
}

module.exports = ResultadosService;