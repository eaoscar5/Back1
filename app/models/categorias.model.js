module.exports = (sequelize, Sequelize) => {
  const Categoria = sequelize.define("categorias", {
      nombre: {
          type: Sequelize.STRING,
          allowNull: false
      },
      orden: {
          type: Sequelize.INTEGER,
          allowNull: false
      }
  });

  Categoria.associate = (models) => {
      // Relación con Instrumento
      Categoria.belongsTo(models.instrumentos, {
          foreignKey: 'instrumentoId',
          as: "instrumento",
          onDelete: 'CASCADE'
      });

      // Relación con Preguntas
      Categoria.hasMany(models.preguntas, {
          foreignKey: 'categoriaId',
          as: 'preguntas',
      });
  };

  return Categoria;
};
