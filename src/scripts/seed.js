const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables from .env.local and .env
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Please define the MONGODB_URI environment variable inside .env.local');
  process.exit(1);
}

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['ADMIN', 'UNIVERSITY', 'HEC'], default: 'UNIVERSITY' },
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // ── Admin ──────────────────────────────────────────────────────────────
    const adminEmail    = 'admin@abbotlaw.edu.pk';
    const adminPassword = await bcrypt.hash('admin1234', 10);
    await User.findOneAndUpdate(
      { email: adminEmail },
      { name: 'System Admin', email: adminEmail, password: adminPassword, role: 'ADMIN' },
      { upsert: true, new: true }
    );
    console.log('Admin user seeded (password updated)');

    // ── University ─────────────────────────────────────────────────────────
    const universityEmail    = 'university@uoh.edu.pk';
    const universityPassword = await bcrypt.hash('uni123', 10);
    await User.findOneAndUpdate(
      { email: universityEmail },
      { name: 'University of Haripur', email: universityEmail, password: universityPassword, role: 'UNIVERSITY' },
      { upsert: true, new: true }
    );
    console.log('University user seeded (password updated)');

    // ── HEC ────────────────────────────────────────────────────────────────
    const hecEmail    = 'hec@gov.pk';
    const hecPassword = await bcrypt.hash('hec123', 10);
    await User.findOneAndUpdate(
      { email: hecEmail },
      { name: 'Higher Education Commission (HEC)', email: hecEmail, password: hecPassword, role: 'HEC' },
      { upsert: true, new: true }
    );
    console.log('HEC user seeded (password updated)');

    console.log('Seeding completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
