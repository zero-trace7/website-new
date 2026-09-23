import mongoose from 'mongoose';

const admissionSchema = new mongoose.Schema({
  // Requirements & steps
  requirements: [{ type: String }],
  requirementsEn: [{ type: String }],
  steps: [{
    title: String,
    titleEn: String,
    description: String,
    descriptionEn: String,
  }],
  deadline: { type: Date },
  openDate: { type: Date },
  // Contact for admissions
  contactEmail: { type: String },
  contactPhone: { type: String },
  // Important notes
  notes: { type: String },
  notesEn: { type: String },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Admission || mongoose.model('Admission', admissionSchema);
