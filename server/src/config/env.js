require('dotenv').config();

// Exporting an object containing the port configuration (it decides what this file shares with others.)
module.exports = {             
    port: process.env.PORT || 5000,     
};