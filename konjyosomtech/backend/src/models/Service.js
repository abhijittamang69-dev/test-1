import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  shortDescription: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['networking', 'security', 'software', 'hardware', 'cloud', 'consulting'],
    required: true 
  },
  price: { type: Number, required: true },
  priceUnit: { type: String, enum: ['fixed', 'hourly', 'project'], default: 'fixed' },
  duration: { type: String },
  features: [{ type: String }],
  image: { type: String, default: '' },
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  order: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Service', serviceSchema);
