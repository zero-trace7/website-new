import express from 'express';
import Gallery from '../models/Gallery.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const { category } = req.query;
  const filter = { active: true };
  if (category && category !== 'all') filter.category = category;
  const items = await Gallery.find(filter).sort({ order: 1, createdAt: -1 });
  res.json({ success: true, data: items });
});

router.get('/all', protect, async (req, res) => {
  const items = await Gallery.find().sort({ order: 1, createdAt: -1 });
  res.json({ success: true, data: items });
});

router.post('/', protect, async (req, res) => {
  const item = await Gallery.create(req.body);
  res.status(201).json({ success: true, data: item });
});

router.put('/:id', protect, async (req, res) => {
  const item = await Gallery.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, data: item });
});

router.delete('/:id', protect, async (req, res) => {
  await Gallery.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Deleted' });
});

export default router;
