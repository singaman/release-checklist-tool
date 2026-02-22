const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Release = sequelize.define('Release', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    release_date: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    additional_info: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    completed_steps: {
        type: DataTypes.JSONB, // Array of step indices/ids
        defaultValue: [],
    }
}, {
    tableName: 'releases',
    timestamps: true,
});

module.exports = Release;
