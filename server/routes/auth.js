import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ success: false, message: 'Email and password required' });

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password)))
    return res.status(401).json({ success: false, message: 'Invalid credentials' });

  const token = signToken(user._id);
  res.json({
    success: true,
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, user });
});

// POST /api/auth/setup — creates admin if none exists (run once)
router.post('/setup', async (req, res) => {
  const existing = await User.findOne({ role: 'admin' });
  if (existing)
    return res.status(400).json({ success: false, message: 'Admin already exists' });

  const { email, password, name } = req.body;
  const admin = await User.create({
    email: email || process.env.ADMIN_EMAIL,
    password: password || process.env.ADMIN_PASSWORD,
    name: name || 'Admin',
    role: 'admin',
  });
  const token = signToken(admin._id);
  res.status(201).json({ success: true, token, message: 'Admin created' });
});

// PUT /api/auth/password — change password
router.put('/password', protect, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user.id);
  if (!(await user.comparePassword(currentPassword)))
    return res.status(401).json({ success: false, message: 'Current password incorrect' });
  user.password = newPassword;
  await user.save();
  res.json({ success: true, message: 'Password updated' });
});

export default router;
