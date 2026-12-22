const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getNotifications,
  markRead,
  markAllRead,
  deleteNotification,
  generateReminders,
  addWeatherNotification,
} = require('../controllers/notificationController');

// All routes protected
router.use(protect);

router.get('/', getNotifications);
router.put('/read-all', markAllRead);
router.post('/generate', generateReminders);
router.post('/weather', addWeatherNotification);
router.put('/:id/read', markRead);
router.delete('/:id', deleteNotification);

module.exports = router;
