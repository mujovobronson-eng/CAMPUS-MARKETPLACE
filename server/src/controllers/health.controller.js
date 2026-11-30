const pool = require('../config/db');

const getHealth =(req, res) => {
    res.json({ status: 'ok', app: 'CampusConnect API' });
};

const getDbHealth = async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW() AS time')
        res.json({ status: 'ok', databaseTime: result.rows[0].time });
    } catch (error) {
        console.error('Database error:', error.message);
        res.status(500).json({ status: 'error', message: 'Database connection failed' });
    }
    };
    module.exports ={ getHealth, getDbHealth };
    //What it does: keeps your old getHealth and adds getDbHealth, which sends the question SELECT NOW() to PostgreSQL. await means "wait here until the database answers". If something fails, catch logs the real error in your terminal and sends the browser a vague message.
    