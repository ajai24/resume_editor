import mongoose, { Schema, models } from 'mongoose';

const ExperienceSchema = new Schema({
  title: { type: String, trim: true },
  company: { type: String, trim: true },
  description: { type: String },
});

const ResumeSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
    default: 'Untitled Resume',
  },
  personalInfo: {
    name: String,
    email: String,
    phone: String,
  },
  experience: [ExperienceSchema],
  skills: [String],
}, {
  timestamps: true,
});

const Resume = models.Resume || mongoose.model('Resume', ResumeSchema);

export default Resume;