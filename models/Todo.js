const { Schema, model } = require('mongoose');

const TodoSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  isCompleted: { type: Boolean},
  createdAt: { type: Date, default: () => new Date() },
});

module.exports = model('Todo', TodoSchema);