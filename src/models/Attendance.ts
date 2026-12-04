import mongoose from 'mongoose';

const AttendanceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
  },
  imageUrl: {
    type: String,
    required: [true, 'Please provide an image URL'],
  },
  department: {
    type: String,
    default: 'LLB',
  },
  type: {
    type: String,
    enum: ['SEMESTER', 'YEAR'],
    required: true,
  },
  level: {
    type: String, // '1st', '2nd', ..., '10th'
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

export default mongoose.models.Attendance || mongoose.model('Attendance', AttendanceSchema);
