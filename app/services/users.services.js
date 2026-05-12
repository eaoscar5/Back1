const db = require("../models");
const bcrypt = require("bcrypt");

class UsersService {
    /**
     * Crear un nuevo usuario.
     * @param {Object} userData - Datos del usuario a crear.
     * @returns {Promise<Object>} - El usuario creado.
     */
    async createUser(userData) {
        const { email, password, name, role } = userData;

        // Validación básica de datos
        if (!email || !password || !name || !role) {
            throw new Error("Todos los campos son obligatorios: email, password, name, role.");
        }

        try {
            // Verificar si el usuario ya existe
            const existingUser = await db.users.findOne({ where: { email } });
            if (existingUser) {
                throw new Error("El correo electrónico ya está registrado.");
            }

            // Hashear la contraseña
            const hashPassword = await bcrypt.hash(String(password), 10);

            // Crear el nuevo usuario
            const newUser = await db.users.create({
                name,
                email,
                password: hashPassword,
                role,
                isActive: true,
            });

            // Devolver el usuario sin la contraseña
            return { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role, isActive: newUser.isActive };
        } catch (error) {
            throw new Error(error.message || "Ocurrió un error al crear el usuario.");
        }
    }

    /**
     * Crear un nuevo profesor (similar a la creación de usuario).
     * @param {Object} userData - Datos del profesor a crear.
     * @returns {Promise<Object>} - El profesor creado.
     */
    async createTeacher(userData) {
        // Reutilizar la función de creación de usuario
        return await this.createUser({ ...userData, role: "teacher" });
    }

    /**
     * Obtener usuarios con filtros opcionales.
     * @param {Object} filters - Filtros para buscar usuarios.
     * @returns {Promise<Array>} - Lista de usuarios filtrados.
     */
    async getUsers(filters = {}) {
        const { correo } = filters;
        const userAttributes = ["id", "name", "email", "role", "isActive", "createdAt", "updatedAt"];
        const conditions = {};

        // Aplicar filtro por correo electrónico
        if (correo) {
            conditions.where = {
                email: { [db.Sequelize.Op.iLike]: `%${correo}%` },
            };
        }

        try {
            const users = await db.users.findAll({
                attributes: userAttributes,
                ...conditions,
            });

            // Mapear los resultados para devolver solo los atributos necesarios
            return users.map(user => ({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                isActive: user.isActive,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt,
            }));
        } catch (error) {
            throw new Error(error.message || "Ocurrió un error al obtener los usuarios.");
        }
    }

    /**
     * Actualizar los datos de un usuario.
     * @param {number} userId - ID del usuario a actualizar.
     * @param {Object} userData - Datos actualizados del usuario.
     * @returns {Promise<Object>} - El usuario actualizado.
     */
    async updateUser(userId, userData) {
        const { name, email, role } = userData;

        // Validación básica de datos
        if (!userId || (!name && !email && !role)) {
            throw new Error("Se requiere al menos un campo para actualizar: name, email o role.");
        }

        try {
            // Buscar el usuario por ID
            const user = await db.users.findByPk(userId);
            if (!user) {
                throw new Error("Usuario no encontrado.");
            }

            // Actualizar los campos proporcionados
            if (name) user.name = name;
            if (email) user.email = email;
            if (role) user.role = role;

            await user.save();

            // Devolver el usuario actualizado sin la contraseña
            return { id: user.id, name: user.name, email: user.email, role: user.role, isActive: user.isActive };
        } catch (error) {
            throw new Error(error.message || "Ocurrió un error al actualizar el usuario.");
        }
    }

    /**
     * Actualizar el estado (activo/inactivo) de un usuario.
     * @param {number} userId - ID del usuario a actualizar.
     * @param {boolean} newStatus - Nuevo estado del usuario (true/false).
     * @returns {Promise<Object>} - Mensaje de confirmación.
     */
    async updateUserStatus(userId, newStatus) {
        // Validación básica de datos
        if (typeof newStatus !== "boolean") {
            throw new Error("El estado debe ser un valor booleano (true/false).");
        }

        try {
            const [updatedRows] = await db.users.update(
                { isActive: newStatus },
                { where: { id: userId } }
            );

            if (updatedRows === 0) {
                throw new Error("No se encontró ningún usuario con ese ID.");
            }

            return { message: "Estado del usuario actualizado correctamente." };
        } catch (error) {
            throw new Error(error.message || "Error al actualizar el estado del usuario.");
        }
    }
}

module.exports = new UsersService();

// const db = require("../models");
// const bcrypt = require("bcrypt");

// class UsersService {
//     // Crear un nuevo usuario
//     async createUser(userData) {
//         const { email, password, name, role } = userData;

//         try {
//             const existingUser = await db.users.findOne({ where: { email } });

//             if (existingUser) {
//                 throw new Error("El usuario ya existe");
//             }

//             const hashPassword = await bcrypt.hash(String(password), 10);

//             const newUser = await db.users.create({
//                 name,
//                 email,
//                 password: hashPassword,
//                 role,
//                 isActive: true
//             });

//             return newUser;
//         } catch (error) {
//             throw new Error(error.message || "Ocurrió un error al crear el usuario");
//         }
//     }

//     // Crear un nuevo profesor (es similar a la creación de usuario)
//     async createTeacher(userData) {
//         return await this.createUser(userData); // Llama a la misma función de creación
//     }

//     // Obtener usuarios con filtros
//     async getUsers(filters) {
//         const { correo } = filters;
//         const userAttributes = ["id", "name", "email", "role", "isActive", "createdAt", "updatedAt"];
//         const conditions = {};

//         if (correo) {
//             conditions.where = {
//                 ...conditions.where,
//                 email: { [db.Sequelize.Op.iLike]: `%${correo}%` }
//             };
//         }

//         try {
//             const users = await db.users.findAll({ attributes: userAttributes, ...conditions });

//             return users.map(user => ({
//                 id: user.id,
//                 name: user.name,
//                 email: user.email,
//                 role: user.role,
//                 isActive: user.isActive,
//                 createdAt: user.createdAt,
//                 updatedAt: user.updatedAt
//             }));
//         } catch (error) {
//             throw new Error(error.message || "Ocurrió un error al obtener los usuarios");
//         }
//     }

//     // Actualizar los datos de un usuario
//     async updateUser(userId, userData) {
//         const { name, email, role } = userData;

//         try {
//             const user = await db.users.findByPk(userId);

//             if (!user) {
//                 throw new Error("Usuario no encontrado");
//             }

//             user.name = name;
//             user.email = email;
//             user.role = role;

//             await user.save();

//             return user;
//         } catch (error) {
//             throw new Error(error.message || "Ocurrió un error al actualizar el usuario");
//         }
//     }

//     // Actualizar el estado (activo/inactivo) de un usuario
//     async updateUserStatus(userId, newStatus) {
//         try {
//             const [updatedRows] = await db.users.update(
//                 { isActive: newStatus },
//                 { where: { id: userId } }
//             );

//             if (updatedRows === 0) {
//                 throw new Error("No se encontró ningún usuario con ese ID.");
//             }

//             return { message: "Usuario actualizado correctamente." };
//         } catch (error) {
//             throw new Error(error.message || "Error al actualizar el usuario");
//         }
//     }
// }

// module.exports = new UsersService();
