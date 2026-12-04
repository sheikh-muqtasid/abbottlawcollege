import mongoose from 'mongoose';

const AttendanceSessionSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: [true, 'Please provide a date'],
  },
  semester: {
    type: String,
    required: [true, 'Please provide semester'],
    enum: ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'],
  },
  section: {
    type: String,
    required: [true, 'Please provide section'],
    trim: true,
    uppercase: true,
  },
  programType: {
    type: String,
    enum: ['SEMESTER', 'YEAR'],
    default: 'SEMESTER',
  },
  department: {
    type: String,
    default: 'LLB',
  },
  isHoliday: {
    type: Boolean,
    default: false,
  },
  holidayReason: {
    type: String,
    default: '',
  },
  markedBy: {
    type: String, // Admin user email/name
    default: '',
  },
}, { timestamps: true });

// Unique session per date + semester + section + programType
AttendanceSessionSchema.index(
  { date: 1, semester: 1, section: 1, programType: 1 },
  { unique: true }
);

export default mongoose.models.AttendanceSession || mongoose.model('AttendanceSession', AttendanceSessionSchema);
