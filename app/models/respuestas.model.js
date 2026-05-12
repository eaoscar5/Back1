module.exports = (sequelize, Sequelize) => {
    const Respuesta = sequelize.define("respuestas", {
        alumno: {
            type: Sequelize.STRING,
            allowNull: true
        },
        respuesta: {
            type: Sequelize.STRING,
            allowNull: true
        },
        NombreMaestro: {
            type: Sequelize.STRING,
            allowNull: true
        },
        grupo: {
            type: Sequelize.STRING,
            allowNull: true
        },
        materia: {
            type: Sequelize.STRING,
            allowNull: true
        },
        momento: {
            type: Sequelize.DATE,
            allowNull: true
        }
    });

    // Relación con Preguntas
    Respuesta.associate = (models) => {
        Respuesta.belongsTo(models.preguntas, {
            foreignKey: 'preguntaId',
            as: "pregunta", 
            onDelete: 'CASCADE'
        });

        // Relación con Opciones
        Respuesta.belongsTo(models.opciones, {
            foreignKey: 'opcionId',
            as: "opcion",  
            onDelete: 'CASCADE'
        });
    };

    return Respuesta;
};
