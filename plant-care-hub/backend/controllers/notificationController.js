const asyncHandler = require('express-async-handler');
const Notification = require('../models/notificationModel');
const Plant = require('../models/plantModel');

// @desc  Get all notifications for logged-in user
// @route GET /api/notifications
const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(50);

  const unreadCount = await Notification.countDocuments({
    user: req.user._id,
    read: false,
  });

  res.json({ success: true, data: notifications, unreadCount });
});

// @desc  Mark one notification as read
// @route PUT /api/notifications/:id/read
const markRead = asyncHandler(async (req, res) => {
  const notif = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { read: true },
    { new: true }
  );
  if (!notif) { res.status(404); throw new Error('Notification not found'); }
  res.json({ success: true, data: notif });
});

// @desc  Mark all notifications as read
// @route PUT /api/notifications/read-all
const markAllRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ user: req.user._id, read: false }, { read: true });
  res.json({ success: true, message: 'All notifications marked as read' });
});

// @desc  Delete a notification
// @route DELETE /api/notifications/:id
const deleteNotification = asyncHandler(async (req, res) => {
  await Notification.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  res.json({ success: true, message: 'Notification deleted' });
});

// @desc  Generate plant-based reminders for the user
// @route POST /api/notifications/generate
const generateReminders = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const plants = await Plant.find();
  const created = [];

  for (const plant of plants) {
    const score = plant.healthScore;

    // Low health score alert
    if (score < 40) {
      const exists = await Notification.findOne({
        user: userId,
        plantId: plant._id,
        type: 'alert',
        createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      });
      if (!exists) {
        const n = await Notification.create({
          user: userId,
          title: '🚨 Critical Plant Health',
          message: `${plant.name} has a critically low health score of ${score}/100. Immediate attention needed!`,
          type: 'alert',
          plantId: plant._id,
        });
        created.push(n);
      }
    }

    // Low water warning
    if (plant.waterLevel < 30) {
      const exists = await Notification.findOne({
        user: userId,
        plantId: plant._id,
        type: 'warning',
        message: { $regex: 'water', $options: 'i' },
        createdAt: { $gte: new Date(Date.now() - 12 * 60 * 60 * 1000) },
      });
      if (!exists) {
        const n = await Notification.create({
          user: userId,
          title: '💧 Watering Reminder',
          message: `${plant.name} needs water! Water level is at ${plant.waterLevel}% — water it soon.`,
          type: 'warning',
          plantId: plant._id,
        });
        created.push(n);
      }
    }

    // Low sunlight info
    if (plant.sunlight < 25) {
      const exists = await Notification.findOne({
        user: userId,
        plantId: plant._id,
        type: 'info',
        message: { $regex: 'sunlight', $options: 'i' },
        createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      });
      if (!exists) {
        const n = await Notification.create({
          user: userId,
          title: '☀️ Sunlight Alert',
          message: `${plant.name} is getting very little sunlight (${plant.sunlight}%). Move it to a brighter spot.`,
          type: 'info',
          plantId: plant._id,
        });
        created.push(n);
      }
    }
  }

  // Always return current full list after generating
  const all = await Notification.find({ user: userId }).sort({ createdAt: -1 }).limit(50);
  const unreadCount = await Notification.countDocuments({ user: userId, read: false });

  res.json({ success: true, generated: created.length, data: all, unreadCount });
});

// @desc  Add a weather-based notification
// @route POST /api/notifications/weather
const addWeatherNotification = asyncHandler(async (req, res) => {
  const { weatherMain, city } = req.body;
  const userId = req.user._id;

  const weatherMessages = {
    Rain: {
      title: '🌧️ Rain Alert — Skip Watering',
      message: `Rain is expected in ${city || 'your area'}. Skip watering today to avoid overwatering your plants.`,
      type: 'info',
    },
    Thunderstorm: {
      title: '⛈️ Storm Warning',
      message: `Thunderstorm alert in ${city || 'your area'}! Move potted plants indoors immediately.`,
      type: 'alert',
    },
    Snow: {
      title: '❄️ Frost Alert',
      message: `Freezing temperatures detected in ${city || 'your area'}. Protect tropical plants from the cold.`,
      type: 'alert',
    },
    Clear: {
      title: '☀️ Hot & Sunny Day',
      message: `It's a hot sunny day in ${city || 'your area'}. Water plants early morning or evening to reduce evaporation.`,
      type: 'warning',
    },
    Drizzle: {
      title: '🌦️ Light Rain',
      message: `Light drizzle in ${city || 'your area'}. Check soil moisture before watering today.`,
      type: 'info',
    },
  };

  const template = weatherMessages[weatherMain] || {
    title: '🌿 Weather Update',
    message: `Check current weather in ${city || 'your area'} and adjust your plant care routine accordingly.`,
    type: 'info',
  };

  // Avoid duplicate weather notifications within 6 hours
  const recent = await Notification.findOne({
    user: userId,
    title: template.title,
    createdAt: { $gte: new Date(Date.now() - 6 * 60 * 60 * 1000) },
  });

  if (recent) {
    return res.json({ success: true, data: recent, duplicate: true });
  }

  const notif = await Notification.create({ user: userId, ...template });
  res.status(201).json({ success: true, data: notif });
});

module.exports = { getNotifications, markRead, markAllRead, deleteNotification, generateReminders, addWeatherNotification };
