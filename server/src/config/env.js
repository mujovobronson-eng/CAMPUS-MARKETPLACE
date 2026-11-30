require('dotenv').config();

// Exporting an object containing the port configuration (it decides what this file shares with others.)
module.exports = {             
    port: process.env.PORT || 5000,     
    db:{
        host: process.env.DB_HOST,
        port: process.env.DBV_PORT,
        name: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
    },
};
//What it does: reads all the settings from .env in one place and shares them with the rest of the app.