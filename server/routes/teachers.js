import express from 'express';
import Teacher from '../models/Teacher.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const teachers = await Teacher.find({ active: true }).sort({ order: 1, createdAt: 1 });
  res.json({ success: true, data: teachers });
});

router.get('/all', protect, async (req, res) => {
  const teachers = await Teacher.find().sort({ order: 1, createdAt: 1 });
  res.json({ success: true, data: teachers });
});

router.post('/', protect, async (req, res) => {
  const teacher = await Teacher.create(req.body);
  res.status(201).json({ success: true, data: teacher });
});

router.put('/:id', protect, async (req, res) => {
  const teacher = await Teacher.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!teacher) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, data: teacher });
});

router.delete('/:id', protect, async (req, res) => {
  await Teacher.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Deleted' });
});

export default router;
