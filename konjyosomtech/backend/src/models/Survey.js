import mongoose from 'mongoose';

const surveySchema = new mongoose.Schema({
  surveyNumber: { type: String, unique: true, required: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  status: {
    type: String,
    enum: ['requested', 'scheduled', 'in-progress', 'completed', 'cancelled'],
    default: 'requested'
  },

  surveyType: {
    type: String,
    enum: ['site', 'network', 'security', 'infrastructure'],
    required: true
  },

  scheduledDate: { type: Date },
  scheduledTime: { type: String },

  location: {
    address: { type: String, required: true },
    city: { type: String, required: true },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },

  description: { type: String },

  technician: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

  findings: { type: String },
  recommendations: { type: String },

  photos: [{ type: String }],
  documents: [{ type: String }],

  estimatedCost: { type: Number },

  completionDate: { type: Date }
}, { timestamps: true });

surveySchema.pre('save', async function(next) {
  if (!this.surveyNumber) {
    const count = await mongoose.model('Survey').countDocuments();
    this.surveyNumber = `SV-${Date.now().toString(36).toUpperCase()}-${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

export default mongoose.model('Survey', surveySchema);
