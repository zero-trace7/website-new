import express from 'express';
import Program from '../models/Program.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const programs = await Program.find({ active: true }).sort({ order: 1, createdAt: 1 });
  res.json({ success: true, data: programs });
});

router.get('/all', protect, async (req, res) => {
  const programs = await Program.find().sort({ order: 1, createdAt: 1 });
  res.json({ success: true, data: programs });
});

router.post('/', protect, async (req, res) => {
  const item = await Program.create(req.body);
  res.status(201).json({ success: true, data: item });
});

router.put('/:id', protect, async (req, res) => {
  const item = await Program.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, data: item });
});

router.delete('/:id', protect, async (req, res) => {
  await Program.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Deleted' });
});

export default router;
