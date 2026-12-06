const pool = require('../config/db');

const getUniversities = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, name, email_domain FROM universities ORDER BY name'
        );
        res.json(result.rows);
    } catch (err) { 
        console.error('Database error:', err.message);
        res.status(500).json({message:'Could not load universities' });
    }
    };

const getCampuses = async (req, res) => {
    const universityId =Number(req.params.id);

    if (!Number.isInteger(universityId)){
        return res.status(400).json({message: 'Invalid university ID'});
    }

    try{
        const result = await pool.query(
            'SELECT id, name FROM campuses WHERE university_id =$1 ORDER BY name', [universityId]
        );
        res.json(result.rows);
    } catch (err) {
        console.error('Database error:', err.message);
        res.status(500).json({message:'Could not load campuses' });
    }
};

module.exports = {
    getUniversities, getCampuses
};