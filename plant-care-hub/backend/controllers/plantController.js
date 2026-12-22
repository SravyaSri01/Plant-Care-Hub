const asyncHandler = require('express-async-handler');
const Plant = require('../models/plantModel');

// @desc  Get all plants
// @route GET /api/plants
const getPlants = asyncHandler(async (req, res) => {
  const plants = await Plant.find().sort({ createdAt: -1 });
  res.json({ success: true, count: plants.length, data: plants });
});

// @desc  Get single plant
// @route GET /api/plants/:id
const getPlant = asyncHandler(async (req, res) => {
  const plant = await Plant.findById(req.params.id);
  if (!plant) {
    res.status(404);
    throw new Error('Plant not found');
  }
  res.json({ success: true, data: plant });
});

// @desc  Create plant
// @route POST /api/plants
const createPlant = asyncHandler(async (req, res) => {
  const { name, species, waterLevel, sunlight, imageUrl, notes } = req.body;
  const plant = await Plant.create({ name, species, waterLevel, sunlight, imageUrl, notes });
  res.status(201).json({ success: true, data: plant });
});

// @desc  Update plant health
// @route PUT /api/plants/:id
const updatePlant = asyncHandler(async (req, res) => {
  const plant = await Plant.findById(req.params.id);
  if (!plant) {
    res.status(404);
    throw new Error('Plant not found');
  }

  Object.assign(plant, req.body);
  const updated = await plant.save();
  res.json({ success: true, data: updated });
});

// @desc  Delete plant
// @route DELETE /api/plants/:id
const deletePlant = asyncHandler(async (req, res) => {
  const plant = await Plant.findById(req.params.id);
  if (!plant) {
    res.status(404);
    throw new Error('Plant not found');
  }
  await plant.deleteOne();
  res.json({ success: true, message: 'Plant removed' });
});

module.exports = { getPlants, getPlant, createPlant, updatePlant, deletePlant };
