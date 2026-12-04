import mongoose from 'mongoose';

const AdmissionDateSchema = new mongoose.Schema({
  event: {
    type: String,
    required: true,
    unique: true
  },
  earlyAction: {
    type: String,
    default: 'TBA'
  },



  regularDecision: {
    type: String,
    default: 'TBA'
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.AdmissionDate || mongoose.model('AdmissionDate', AdmissionDateSchema);
