import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  clientName: { type: String, required: true },
  clientLogo: { type: String },

  category: {
    type: String,
    enum: ['networking', 'security', 'software', 'hardware', 'cloud', 'consulting'],
    required: true
  },

  status: {
    type: String,
    enum: ['planning', 'in-progress', 'completed', 'on-hold'],
    default: 'planning'
  },

  startDate: { type: Date },
  endDate: { type: Date },
  budget: { type: Number },

  technologies: [{ type: String }],
  images: [{ type: String }],
  featuredImage: { type: String },

  team: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

  testimonial: {
    content: String,
    author: String,
    role: String
  },

  isFeatured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
