const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ['info', 'warning', 'alert', 'success'],
      default: 'info',
    },
    read: { type: Boolean, default: false },
    plantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Plant', default: null },
    meta: { type: Object, default: {} }, // extra context data
  },
  { timestamps: true }
);

// Index for fast unread queries
notificationSchema.index({ user: 1, read: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
