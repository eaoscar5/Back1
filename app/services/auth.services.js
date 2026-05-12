const db = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("../helpers/jwt");
const universidadService = require("./apiUniversidad.services");
const { Op } = db.Sequelize;

/**
 * Autenticación de login para estudiantes, maestros y administradores.
 * @param {string} credencial - Identificador (puede ser matrícula, legajo o correo).
 * @param {string} password - Contraseña ingresada.
 * @returns {Promise<object>} Objeto con tokens, usuario y, en caso de estudiantes, materias del maestro.
 */
async function loginAuth(credencial, password) {
  if (!credencial || !password) {
    throw new Error("Credencial y contraseña son requeridas");
  }

  let user = null;
  let universityToken = null;
  let role = "";

  // Caso: Estudiantes (Rol: STUDENT)
  if (/^(L[0-9]{9}|[0-9]{10})$/gi.test(credencial)) {
    role = "STUDENT";
    universityToken = await universidadService.authenticate(credencial, password);
    if (!universityToken) {
      throw new Error("Autenticación con la universidad fallida");
    }
    const studentData = await universidadService.getStudentData(universityToken, credencial);
    if (!studentData || !studentData[13]) {
      throw new Error("No se encontró el correo electrónico del estudiante");
    }
    const email = studentData[13].toLowerCase();
    const name = `${studentData[1]} ${studentData[2]} ${studentData[3]}`;

    user = await db.users.findOne({ where: { email } });
    if (!user) {
      user = await db.users.create({
        email,
        password: await bcrypt.hash(password, 10),
        role,
        name,
        isActive: true,
      });
    }
    if (!user.isActive) {
      throw new Error("Tu cuenta está desactivada. Contacta con el administrador.");
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      throw new Error("Contraseña incorrecta");
    }
    // Se obtiene información de materias, por ejemplo, para mostrar datos adicionales
    const teacherMaterias = await universidadService.getTeacherMateriasData(universityToken, credencial, 2025, 2);
    const payload = { id: user.id, role: user.role, token: universityToken };
    return {
      access_token: jwt.accessTokenEncode(payload),
      refresh_token: jwt.refreshTokenEncode(payload),
      user,
      maestro: teacherMaterias,
    };
  }
  // Caso: Maestros (Rol: TEACHER)
  else if (/^[0-9]{4}$/gi.test(credencial)) {
    role = "TEACHER";
    universityToken = await universidadService.authenticate(credencial, password);
    if (!universityToken) {
      throw new Error("Autenticación con la universidad fallida");
    }
    const teacherData = await universidadService.getTeacherData(universityToken, credencial);
    if (!teacherData) {
      throw new Error("Datos del maestro no encontrados");
    }
    user = await db.users.findOne({ where: { employeeId: credencial } });
    if (!user) {
      user = await db.users.create({
        employeeId: credencial,
        name: teacherData[1], // Se asume que el nombre completo se encuentra en la posición 1
        password: await bcrypt.hash(password, 10),
        role,
        isActive: true,
      });
    }
    if (!user.isActive) {
      throw new Error("Tu cuenta está desactivada. Contacta con el administrador.");
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      throw new Error("Contraseña incorrecta");
    }
    const payload = { id: user.id, role: user.role, token: universityToken };
    return {
      access_token: jwt.accessTokenEncode(payload),
      refresh_token: jwt.refreshTokenEncode(payload),
      user,
    };
  }
  // Caso: Administradores (Rol: ADMIN)
  else if (/^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/.test(credencial)) {
    role = "ADMIN";
    user = await db.users.findOne({ where: { email: credencial } });
    if (!user) {
      throw new Error("Correo electrónico no encontrado");
    }
    if (!user.isActive) {
      throw new Error("Tu cuenta está desactivada. Contacta con el administrador.");
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      throw new Error("Contraseña incorrecta");
    }
    const payload = { id: user.id, role: user.role };
    return {
      access_token: jwt.accessTokenEncode(payload),
      refresh_token: jwt.refreshTokenEncode(payload),
      user,
    };
  } else {
    throw new Error("Credencial no válida");
  }
}

/**
 * Crea un nuevo usuario (autenticación) para un modelo determinado.
 * @param {string} document - Nombre del modelo (por ejemplo, "users").
 * @param {object} userData - Objeto con los datos del usuario.
 * @returns {Promise<object>} Objeto con tokens y datos del usuario.
 */
async function createAuth(document, userData) {
  if (!userData.email || !userData.password) {
    throw new Error("Correo electrónico y contraseña requeridos");
  }
  const Model = db[document];
  if (!Model) {
    throw new Error("Documento no encontrado");
  }
  const condition = {
    where: { [Op.or]: [{ email: userData.email }] },
  };
  const existingUser = await Model.findOne(condition);
  if (existingUser) {
    throw new Error("El correo electrónico proporcionado ya está en uso");
  }
  // Encriptar la contraseña
  userData.password = await bcrypt.hash(userData.password, 10);
  const newUser = await Model.create(userData);
  return {
    access_token: jwt.accessTokenEncode(newUser.id),
    refresh_token: jwt.refreshTokenEncode(newUser.id),
    user: newUser,
  };
}

/**
 * Helper para envolver funciones de decodificación JWT basadas en callback en una Promise.
 * @param {string} token - Token a decodificar.
 * @param {function} decodeFunction - Función de decodificación (accessTokenDecode o refreshTokenDecode).
 * @returns {Promise<object>} Resultado de la decodificación.
 */
function decodeToken(token, decodeFunction) {
  return new Promise((resolve, reject) => {
    decodeFunction((result) => {
      if (result.status) {
        resolve(result);
      } else {
        reject(result);
      }
    }, token);
  });
}

/**
 * Obtiene un usuario a partir del Access Token y el modelo especificado.
 * @param {string} document - Nombre del modelo.
 * @param {string} accessToken - Access token.
 * @returns {Promise<object>} Datos del usuario sin campos sensibles.
 */
async function getUserFromAccessToken(document, accessToken) {
  if (!accessToken) {
    throw new Error("Access Token es requerido");
  }
  const decoded = await decodeToken(accessToken, jwt.accessTokenDecode);
  const Model = db[document];
  if (!Model) {
    throw new Error("Documento no encontrado");
  }
  const user = await Model.findByPk(decoded.data.id, {
    attributes: { exclude: ["password", "createdAt", "updatedAt"] },
  });
  if (!user) {
    throw new Error("Usuario no encontrado");
  }
  return user;
}

/**
 * Genera nuevos tokens a partir del Refresh Token.
 * @param {string} refreshToken - Refresh token.
 * @returns {Promise<object>} Objeto con nuevos access y refresh tokens.
 */
async function refreshToken(token) {
  if (!token) {
    throw new Error("Refresh Token es requerido");
  }
  const decoded = await decodeToken(token, jwt.refreshTokenDecode);
  return {
    access_token: jwt.accessTokenEncode(decoded.data.id),
    refresh_token: jwt.refreshTokenEncode(decoded.data.id),
  };
}

module.exports = {
  loginAuth,
  createAuth,
  getUserFromAccessToken,
  refreshToken,
};