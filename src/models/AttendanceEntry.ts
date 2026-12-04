import mongoose from 'mongoose';

const AttendanceEntrySchema = new mongoose.Schema({
  sessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AttendanceSession',
    required: [true, 'Please provide session ID'],
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: [true, 'Please provide student ID'],
  },
  status: {
    type: String,
    enum: ['P', 'A', 'L'], // Present, Absent, Leave
    required: [true, 'Please provide attendance status'],
    default: 'A',
  },
}, { timestamps: true });

// Unique entry per session + student
AttendanceEntrySchema.index({ sessionId: 1, studentId: 1 }, { unique: true });

export default mongoose.models.AttendanceEntry || mongoose.model('AttendanceEntry', AttendanceEntrySchema);
