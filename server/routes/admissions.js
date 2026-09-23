import express from 'express';
import Admission from '../models/Admission.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const item = await Admission.findOne({ active: true });
  res.json({ success: true, data: item });
});

router.put('/', protect, async (req, res) => {
  let item = await Admission.findOne();
  if (item) {
    item = await Admission.findByIdAndUpdate(item._id, req.body, { new: true });
  } else {
    item = await Admission.create(req.body);
  }
  res.json({ success: true, data: item });
});

export default router;
