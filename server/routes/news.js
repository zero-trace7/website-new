import express from 'express';
import News from '../models/News.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const { limit = 10, page = 1 } = req.query;
  const skip = (page - 1) * limit;
  const news = await News.find({ published: true })
    .sort({ publishDate: -1 })
    .skip(skip)
    .limit(Number(limit));
  const total = await News.countDocuments({ published: true });
  res.json({ success: true, data: news, total, page: Number(page) });
});

router.get('/all', protect, async (req, res) => {
  const news = await News.find().sort({ publishDate: -1 });
  res.json({ success: true, data: news });
});

router.get('/:id', async (req, res) => {
  const item = await News.findById(req.params.id);
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, data: item });
});

router.post('/', protect, async (req, res) => {
  const item = await News.create(req.body);
  res.status(201).json({ success: true, data: item });
});

router.put('/:id', protect, async (req, res) => {
  const item = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, data: item });
});

router.delete('/:id', protect, async (req, res) => {
  await News.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Deleted' });
});

export default router;
