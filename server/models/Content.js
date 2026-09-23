import mongoose from 'mongoose';

// Generic content model for page-level settings (hero, about text, stats, etc.)
const contentSchema = new mongoose.Schema({
  page: { type: String, required: true, index: true }, // 'home', 'about', 'admissions', 'contact'
  key: { type: String, required: true },               // 'hero_title', 'hero_subtitle', etc.
  value: { type: String },
  valueEn: { type: String },
  type: { type: String, default: 'text' },             // 'text', 'image', 'html', 'json'
}, { timestamps: true });

contentSchema.index({ page: 1, key: 1 }, { unique: true });

export default mongoose.models.Content || mongoose.model('Content', contentSchema);
