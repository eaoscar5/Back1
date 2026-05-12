module.exports = (sequelize, Sequelize) => {
    const GrupoConClavePdf = sequelize.define("gruposConClavePdf", {
        grupo: {
            type: Sequelize.STRING,
            allowNull: false
        },
        pdf: {
            type: Sequelize.STRING,
            allowNull: true
        }
    });

    // GrupoConClavePdf.associate = (models) => {
    //     GrupoConClavePdf.belongsTo(models.procesos, {
    //         foreignKey: 'proceso',
    //         onDelete: 'CASCADE'
    //     });
    // };

    return GrupoConClavePdf;
};
