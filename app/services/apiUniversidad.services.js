const axios = require("axios");
const API_BASE_URL = process.env.API_BASE_URL;

class ApiUniversidadService {
    // Método para crear los encabezados de autenticación
    createHeaders(token) {
        return { Authorization: `Bearer ${token}` };
    }

    // Método común para hacer solicitudes con manejo de token
    async makeRequest(endpoint, data, token, credencial, password) {
        try {
            // Intentamos hacer la solicitud con el token actual
            const response = await axios.post(`${API_BASE_URL}/${endpoint}`, data, {
                headers: token ? this.createHeaders(token) : undefined,
            });
            return response.data;
        } catch (error) {
            // Si el error es por un token expirado (401), volvemos a autenticar
            if (error.response?.status === 401) {
                console.log('Token expirado, reautenticando...');
                const authResponse = await this.loginAuth({ body: { credencial, password } });
                const { access_token, refresh_token } = authResponse.data;
    
                // Usamos el nuevo token para reintentar la solicitud original
                return this.makeRequest(endpoint, data, access_token, credencial, password);
            }
    
            // Si el error no es por expiración de token, lo lanzamos normalmente
            console.error(`Error in ${endpoint}: ${error.response?.data?.message || error.message}`);
            throw new Error(`Request to ${endpoint} failed`);
        }
    }

    // Método para autenticar al estudiante
    async authenticate(username, password) {
        return this.makeRequest('login/authenticate', { Username: username, Password: password });
    }

    // Obtener los datos del estudiante
    async getStudentData(token, username) {
        const data = await this.makeRequest('buscar', { sp: "Bus_DatosAlumno", parametros: [username] }, token);
        if (!data || !Array.isArray(data) || data.length === 0) {
            throw new Error('No student data found');
        }
        return data[0];
    }

    // Obtener los datos de materias del profesor
    async getTeacherMateriasData(token, matricula, anio, periodo) {
        const data = await this.makeRequest(
            'buscar',
            { sp: "Lst_GrupoMateriaMaestroxMatriculaLinea", parametros: [matricula, anio, periodo] },
            token
        );
        return data.map(([grupo, carrera, idMaestro, nombreMaestro, idMateria, materia]) => ({
            grupo,
            carrera,
            idMaestro,
            nombreMaestro,
            idMateria,
            materia,
        }));
    }

    // Obtener los datos del profesor
    async getTeacherData(token, idMaestro) {
        const data = await this.makeRequest('buscar', { sp: "Bus_MaestrosLinea", parametros: [idMaestro] }, token);
        if (!data || !Array.isArray(data) || data.length === 0) {
            throw new Error('No teacher data found');
        }
        return data[0];
    }

    // Obtener los estudiantes por año y perio

    async getStudentsByYearAndPeriod(token, anio, periodo) {
        return this.makeRequest(
            'buscar',
            { sp: "Lst_AlumnosxgruposAniosLinea", parametros: [anio, periodo] },
            token
        );
    }
    
    async getTeachersByYearAndPeriod(token, anio, periodo, carrera) {
        return this.makeRequest(
            'buscar',
            { sp: "Bus_MaestrosXcarreraXanioXperiodo_Linea",
             parametros: [carrera, anio, periodo] },
            token
        );
    }
}


module.exports = new ApiUniversidadService();
