const { Schema, model } = require('mongoose');

const NotificationSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true },
  message:{type:String},
  isRead: { type: Boolean},
  createdAt: { type: Date, default: () => new Date() },
});

module.exports = model('Notification', NotificationSchema);