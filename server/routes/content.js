import express from 'express';
import Content from '../models/Content.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// GET all content for a page
router.get('/:page', async (req, res) => {
  const items = await Content.find({ page: req.params.page });
  const contentMap = {};
  items.forEach(item => {
    contentMap[item.key] = { value: item.value, valueEn: item.valueEn, type: item.type };
  });
  res.json({ success: true, data: contentMap });
});

// UPSERT content (bulk update for a page)
router.put('/:page', protect, async (req, res) => {
  const { page } = req.params;
  const updates = req.body; // { key: { value, valueEn, type } }

  const ops = Object.entries(updates).map(([key, val]) => ({
    updateOne: {
      filter: { page, key },
      update: { $set: { page, key, ...val } },
      upsert: true,
    }
  }));

  await Content.bulkWrite(ops);
  res.json({ success: true, message: 'Content updated' });
});

export default router;
