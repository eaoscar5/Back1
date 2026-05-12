module.exports = (sequelize, Sequelize) => {
    const Opciones = sequelize.define("opciones", {
        opcion: {
            type: Sequelize.STRING,
            allowNull: false
        },
        nivel: {
            type: Sequelize.INTEGER,
            allowNull: false
        }
    });

    // Relación con Respuestas
    Opciones.associate = (models) => {
        Opciones.hasMany(models.respuestas, {
            foreignKey: 'opcionId',
            as: 'respuestas', 
            onDelete: 'CASCADE'
        });
    };

    return Opciones;
};
