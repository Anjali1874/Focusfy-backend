const { Schema, model } = require('mongoose');

const FocusMetricSchema = new Schema({
  sessionId: { type: Schema.Types.ObjectId, ref: 'FocusSession' },
  averageScore:{type:Number},
  createdAt: { type: Date, default: () => new Date() },
  distractionLevel:{type:Number}
},{timestamps:true});

module.exports = model('FocusMetric', FocusMetricSchema);