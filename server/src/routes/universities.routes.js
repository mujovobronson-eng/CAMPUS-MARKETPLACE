const express = require('express');
const {getUniversities, getCampuses} = require('../controllers/universities.controller');

const router = express.Router();

router.get('/', getUniversities);
router.get('/:id/campuses', getCampuses);

module.exports = router;
