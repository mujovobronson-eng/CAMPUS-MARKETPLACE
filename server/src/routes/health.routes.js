const express = require('express');
const { getHealth } = require('../controllers/health.controller'); //loads your own file. The ../ means "go up one folder". This answers your earlier question about require: a name with no path

const router =express.Router();

router.get('/health', getHealth);

module.exports = router;