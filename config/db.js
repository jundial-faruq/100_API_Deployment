
const db = require('../models');

async function connectDatabase() {
    try {
        await db.sequelize.authenticate();
        console.log('Database connected successfully');

        await db.sequelize.sync({ alter: true });
        console.log('Database synchronized');

    } catch (error) {
        console.error('Unable to connect to database:', error);
        throw error;
    }
}

module.exports = connectDatabase;
