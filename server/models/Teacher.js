import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema({
  name: { type: String, required: true },
  nameEn: { type: String },
  // Optional curated URL slug (e.g. "shir-hussain-burjgiwal"). When empty a
  // stable slug is derived from nameEn / the Persian name automatically.
  slug: { type: String, trim: true, lowercase: true },
  subject: { type: String, required: true },
  subjectEn: { type: String },
  bio: { type: String },
  bioEn: { type: String },
  image: { type: String, default: '' },
  email: { type: String },
  experience: { type: Number, default: 0 },
  order: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Teacher || mongoose.model('Teacher', teacherSchema);
