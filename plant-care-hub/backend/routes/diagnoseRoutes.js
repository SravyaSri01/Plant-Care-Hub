const express = require('express');
const router = express.Router();
const { diagnosePlant } = require('../controllers/diagnoseController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../utils/cloudinaryConfig');

// The route: /api/diagnose
router.post('/', protect, upload.single('image'), diagnosePlant);

module.exports = router;