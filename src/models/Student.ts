import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide student name'],
    trim: true,
  },
  rollNo: {
    type: String,
    required: [true, 'Please provide roll number'],
    trim: true,
  },
  fatherName: {
    type: String,
    required: [true, 'Please provide father name'],
    trim: true,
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
  isActive: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

// Index for faster student lookups by roll number, semester and program type
StudentSchema.index({ rollNo: 1, semester: 1, programType: 1 });

export default mongoose.models.Student || mongoose.model('Student', StudentSchema);
