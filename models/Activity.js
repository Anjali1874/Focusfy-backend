const { Schema, model } = require('mongoose');

const ActivitySchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true }, // e.g., 'session_completed', 'todo_added', 'login'
  description: { type: String },
  timestamp: { type: Date, default: () => new Date() },
  metadata: { type: Schema.Types.Mixed } // for additional data like session duration, todo id, etc.
});

module.exports = model('Activity', ActivitySchema);