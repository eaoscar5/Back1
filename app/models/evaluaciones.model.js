module.exports = (sequelize, Sequelize) => {
    const Evaluacion = sequelize.define("evaluaciones", {
        nombre:{
            type: Sequelize.STRING(255),
            allowNull: false,
        },
        materia: {
            type: Sequelize.INTEGER,
            allowNull: true,
        },
        maestro: {
            type: Sequelize.STRING(255),
            allowNull: true,
        },
        grupo: {
            type: Sequelize.STRING(255),
            allowNull: true,
        },
        alumno: {
            type: Sequelize.STRING(255),
            allowNull: true,
        },
        estatus: {
            type: Sequelize.BOOLEAN,
            allowNull: false,
        },
    });

    // Relación con Proceso
    Evaluacion.associate = function (models) {
        Evaluacion.belongsTo(models.procesos, {
            foreignKey: 'procesoId',
            as: 'proceso',
            onDelete: 'CASCADE'
        });
        
        Evaluacion.belongsTo(models.instrumentos, {
            foreignKey: 'instrumentoId',
            as: 'instrumento',
            onDelete: 'CASCADE'
        })
    };

    return Evaluacion;
};