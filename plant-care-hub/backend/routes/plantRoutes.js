const express = require('express');
const router = express.Router();
const { getPlants, getPlant, createPlant, updatePlant, deletePlant } = require('../controllers/plantController');
const { validate, plantSchema, healthUpdateSchema } = require('../middleware/validationMiddleware');

router.route('/').get(getPlants).post(validate(plantSchema), createPlant);
router.route('/:id').get(getPlant).put(updatePlant).delete(deletePlant);

module.exports = router;
