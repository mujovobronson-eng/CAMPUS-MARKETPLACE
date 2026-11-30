const express = require('express');
const { getHealth, getDbHealth  } = require('../controllers/health.controller'); //

const router =express.Router();

router.get('/health', getHealth);
router.get('/health/db', getDbHealth); // New route for database health check

module.exports = router;