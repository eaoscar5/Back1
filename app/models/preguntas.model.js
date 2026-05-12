module.exports = (sequelize, Sequelize) => {
    const Pregunta = sequelize.define("preguntas", {
        texto: {
            type: Sequelize.STRING,
            allowNull: false
        },
        tipo: {
            type: Sequelize.BOOLEAN,  
            allowNull: false
        },
        orden: {
            type: Sequelize.INTEGER,
            allowNull: false
        }
    });

    // Relación con Categoria
    Pregunta.associate = (models) => {
        Pregunta.belongsTo(models.categorias, {
            foreignKey: 'categoriaId',
            as: "categoria", 
            onDelete: 'CASCADE'
        });

        // Relación con Respuestas
        Pregunta.hasMany(models.respuestas, {
            foreignKey: 'preguntaId',
            as: 'respuestas',
        });
    };

    return Pregunta;
};
