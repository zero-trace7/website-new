import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema({
  title: { type: String },
  titleEn: { type: String },
  image: { type: String, required: true },
  category: { type: String, default: 'general' },
  categoryEn: { type: String, default: 'General' },
  order: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Gallery || mongoose.model('Gallery', gallerySchema);
