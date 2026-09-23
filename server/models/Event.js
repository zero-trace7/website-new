import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  titleEn: { type: String },
  description: { type: String },
  descriptionEn: { type: String },
  date: { type: Date, required: true },
  endDate: { type: Date },
  location: { type: String },
  locationEn: { type: String },
  image: { type: String, default: '' },
  type: { type: String, default: 'event' },
  published: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Event || mongoose.model('Event', eventSchema);
