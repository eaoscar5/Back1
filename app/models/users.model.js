module.exports = (sequelize, Sequelize) => {
    const User = sequelize.define("users", {
        name: {
            type: Sequelize.STRING,
            allowNull: false
        },
        email: {
            type: Sequelize.STRING,
            allowNull: true,
            unique: true
        },
        password: {
            type: Sequelize.STRING,
            allowNull: false
        },
        role: {
            type: Sequelize.ENUM("ADMIN", "TEACHER", "STUDENT"),
            allowNull: false
        },
        isActive: {
            type: Sequelize.BOOLEAN,
            defaultValue: true
        },
        employeeId: { // Nuevo campo para el número de empleado
            type: Sequelize.STRING,
            allowNull: true, // Opcional, ya que solo aplica a maestros
            unique: true // Aseguramos que no haya duplicados
        }
    });

    return User;
};
