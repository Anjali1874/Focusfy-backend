const { Schema, model } = require('mongoose');

const FocusSessionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date },
  duration: { type: Number }, // in minutes
  averageScore:{type:Number},
  createdAt: { type: Date, default: () => new Date() }
});

module.exports = model('FocusSession', FocusSessionSchema);