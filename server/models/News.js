import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  titleEn: { type: String },
  content: { type: String, required: true },
  contentEn: { type: String },
  excerpt: { type: String },
  excerptEn: { type: String },
  image: { type: String, default: '' },
  category: { type: String, default: 'general' },
  categoryEn: { type: String, default: 'General' },
  published: { type: Boolean, default: true },
  publishDate: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.models.News || mongoose.model('News', newsSchema);
