const { Schema, model } = require('mongoose');

const UserSchema = new Schema({
  name: { type: String },
  email: { type: String, required: true, unique: true, index: true },
  password: { type: String, required: true },
  avatar: { type: String },
  createdAt: { type: Date, default: () => new Date() }
});

module.exports = model('User', UserSchema);
