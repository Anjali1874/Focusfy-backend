const { Schema, model } = require('mongoose');

const LeaderboardSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  totalFocustime:{type:Number},
  rank:{type:Number}
});

module.exports = model('Leaderboard', LeaderboardSchema);