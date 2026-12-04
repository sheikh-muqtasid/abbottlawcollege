import mongoose from 'mongoose';

const LATCalendarSchema = new mongoose.Schema({
  imageUrl: {
    type: String,
    required: true
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.LATCalendar || mongoose.model('LATCalendar', LATCalendarSchema);
