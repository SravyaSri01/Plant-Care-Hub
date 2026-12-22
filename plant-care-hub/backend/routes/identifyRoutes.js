const express = require('express');
const router = express.Router();
const { identifyPlant } = require('../controllers/identifyController');
const { upload } = require('../utils/cloudinaryConfig');
const { protect } = require('../middleware/authMiddleware');

// POST /api/plants/identify — protected, accepts image
router.post('/identify', protect, upload.single('image'), identifyPlant);

module.exports = router;
