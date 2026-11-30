const { Pool } = require('pg');
const {db } = require('./env');

const pool = new Pool({
    host: db.host,
    port: db.port,
    database: db.name,
    user: db.user,
    password: db.password,

});

module.exports = pool;
//What it does: creates a pool of database connections using those settings. Any file that needs the database will require this one.