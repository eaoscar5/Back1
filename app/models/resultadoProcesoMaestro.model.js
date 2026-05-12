module.exports = (sequelize, Sequelize) => {
    const ResProcesoProfe = sequelize.define("resProcesoProfe", {
        profesor: {
            type: Sequelize.STRING,
            allowNull: false
        },
        serializado: {
            type: Sequelize.STRING,
            allowNull: true
        },
        pdf: {
            type: Sequelize.STRING,
            allowNull: true
        },
        hashcode: {
            type: Sequelize.STRING,
            allowNull: true
        }
    });

    // ResProcesoProfe.associate = (models) => {
    //     ResProcesoProfe.belongsTo(models.procesos, {
    //         foreignKey: 'proceso',
    //         onDelete: 'CASCADE'
    //     });
    // };

    return ResProcesoProfe;
};
