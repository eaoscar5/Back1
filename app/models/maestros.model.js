module.exports = (sequelize, Sequelize) => {
    const maestros = sequelize.define("maestros", {
        name: {
            type: Sequelize.STRING,
            allowNull: false
        },
        carrera: {
            type: Sequelize.STRING,
            allowNull: true,
            unique: true
        },
        employeeId: { // Nuevo campo para el número de empleado
            type: Sequelize.STRING,
            allowNull: true, // Opcional, ya que solo aplica a maestros
            unique: true // Aseguramos que no haya duplicados
        },
        
    });

    return maestros;
};
