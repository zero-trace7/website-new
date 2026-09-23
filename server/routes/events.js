import express from 'express';
import Event from '../models/Event.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const events = await Event.find({ published: true }).sort({ date: 1 });
  res.json({ success: true, data: events });
});

router.get('/all', protect, async (req, res) => {
  const events = await Event.find().sort({ date: 1 });
  res.json({ success: true, data: events });
});

router.post('/', protect, async (req, res) => {
  const item = await Event.create(req.body);
  res.status(201).json({ success: true, data: item });
});

router.put('/:id', protect, async (req, res) => {
  const item = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, data: item });
});

router.delete('/:id', protect, async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Deleted' });
});

export default router;
