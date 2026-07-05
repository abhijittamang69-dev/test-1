import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, trim: true },
  company: { type: String, trim: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  category: {
    type: String,
    enum: ['general', 'sales', 'support', 'partnership', 'career'],
    default: 'general'
  },
  status: {
    type: String,
    enum: ['new', 'in-review', 'responded', 'closed'],
    default: 'new'
  },
  response: { type: String },
  respondedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  respondedAt: { type: Date }
}, { timestamps: true });

export default mongoose.model('Enquiry', enquirySchema);
