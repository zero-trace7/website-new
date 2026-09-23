import mongoose from 'mongoose';

const programSchema = new mongoose.Schema({
  title: { type: String, required: true },
  titleEn: { type: String },
  description: { type: String },
  descriptionEn: { type: String },
  icon: { type: String, default: 'BookOpen' },
  image: { type: String, default: '' },
  duration: { type: String },
  durationEn: { type: String },
  ageGroup: { type: String },
  ageGroupEn: { type: String },
  features: [{ type: String }],
  featuresEn: [{ type: String }],
  order: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Program || mongoose.model('Program', programSchema);
