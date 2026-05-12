module.exports = (sequelize, Sequelize) => {
    const Instrumento = sequelize.define("instrumentos", {
        nombre: {
            type: Sequelize.STRING,
            allowNull: false
        },
        tipo:{
            type: Sequelize.INTEGER,
            allowNull: false
        }
    });

    //Relacion con Categoria
    Instrumento.associate = function (models) {
        Instrumento.hasMany(models.categorias, {
          foreignKey: 'instrumentoId',
          as: 'categorias',
        });

        Instrumento.hasMany(models.evaluaciones, {
            foreignKey: 'instrumentoId',
            as: 'evaluaciones'
        })
      };

    return Instrumento;
};
