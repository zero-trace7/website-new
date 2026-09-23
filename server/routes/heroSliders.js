import express from 'express';
import HeroSlider from '../models/HeroSlider.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public — only active slides, sorted
router.get('/', async (req, res) => {
  const items = await HeroSlider.find({ isActive: true }).sort({ sortOrder: 1, createdAt: -1 });
  res.json({ success: true, data: items });
});

// Admin — all slides
router.get('/all', protect, async (req, res) => {
  const items = await HeroSlider.find().sort({ sortOrder: 1, createdAt: -1 });
  res.json({ success: true, data: items });
});

router.post('/', protect, async (req, res) => {
  const item = await HeroSlider.create(req.body);
  res.status(201).json({ success: true, data: item });
});

router.put('/:id', protect, async (req, res) => {
  const item = await HeroSlider.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, data: item });
});

router.delete('/:id', protect, async (req, res) => {
  await HeroSlider.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Deleted' });
});

export default router;
