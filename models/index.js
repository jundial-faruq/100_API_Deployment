
'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const pg = require('pg');
const process = require('process');

const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';

// Mengambil konfigurasi dari config/config.js
const config = require('../config/config')[env];

const db = {};

let sequelize;

// Konfigurasi koneksi database
if (config.use_env_variable) {
    const connectionUrl = process.env[config.use_env_variable];

    if (!connectionUrl) {
        throw new Error(
            `Environment variable ${config.use_env_variable} belum diatur`
        );
    }

    sequelize = new Sequelize(connectionUrl, {
        ...config,
        dialect: 'postgres',
        dialectModule: pg,
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false,
            },
        },
    });

} else {
    sequelize = new Sequelize(
        config.database,
        config.username,
        config.password,
        {
            ...config,
            dialectModule: pg,
        }
    );
}

// Membaca semua file model
fs.readdirSync(__dirname)
    .filter(file => {
        return (
            file.indexOf('.') !== 0 &&
            file !== basename &&
            file.slice(-3) === '.js' &&
            file.indexOf('.test.js') === -1
        );
    })
    .forEach(file => {
        const model = require(path.join(__dirname, file))(
            sequelize,
            Sequelize.DataTypes
        );

        db[model.name] = model;
    });

// Menjalankan association antar model
Object.keys(db).forEach(modelName => {
    if (db[modelName].associate) {
        db[modelName].associate(db);
    }
});

// Export database dan Sequelize
db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
