module.exports = (sequelize, Sequelize) => {
    const Proceso = sequelize.define("procesos", {
        nombre: {
            type: Sequelize.STRING(255), 
            allowNull: false
        },
        anio: {
            type: Sequelize.INTEGER,
            allowNull: false
        },
        periodo: {
            type: Sequelize.INTEGER, // Cuatrimestre: Enero-Abril, Mayo-Agosto, Septiembre-Diciembre
            allowNull: false
        },
        inicio: {
            type: Sequelize.DATE,
            allowNull: false
        },
        fin: {
            type: Sequelize.DATE,
            allowNull: false
        },
        estatus: {
            type: Sequelize.BOOLEAN,
            defaultValue: true, 
            allowNull: false
        }
    });

    Proceso.associate = function (models) {
        Proceso.hasMany(models.evaluaciones, {
            foreignKey: 'procesoId',
            as: 'evaluaciones',
        });
    }
    return Proceso;
};
