const express = require('express');
const router = express.Router();
const { searchPlants } = require('../controllers/libraryController');
router.get('/', searchPlants);
module.exports = router;
