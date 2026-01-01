const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '7d';

function createToken(user) {
  return jwt.sign({ sub: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
}

async function signup(req, res) {
  const { name, email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'missing_fields' });
  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ error: 'user_exists' });
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name: name || email.split('@')[0], email, password: hashed });
  const token = createToken(user);
  const safe = { id: user._id.toString(), name: user.name, email: user.email };
  res.json({ token, user: safe });
}

async function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'missing_fields' });
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: 'invalid_credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ error: 'invalid_credentials' });
  const token = createToken(user);
  const safe = { id: user._id.toString(), name: user.name, email: user.email };
  res.json({ token, user: safe });
}

module.exports = { signup, login };
