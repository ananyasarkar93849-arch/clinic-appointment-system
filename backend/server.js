require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ---------- Database connect ----------
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sunrise_clinic';

let dbPromise = null;
const connectDB = () => {
  if (!dbPromise || mongoose.connection.readyState === 0) {
    dbPromise = mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 10000 })
      .then(() => console.log('✅ MongoDB Connected Successfully'))
      .catch((err) => {
        dbPromise = null; 
        throw err;
      });
  }
  return dbPromise;
};


app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    res.status(500).json({ success: false, error: 'Database connection failed' });
  }
});

const DEPARTMENTS = ['General', 'Cardiology', 'Dermatology', 'Pediatrics', 'Orthopedics'];

const appointmentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, match: /^[0-9]{10}$/ },
  date: { type: String, required: true },
  department: { type: String, required: true, enum: DEPARTMENTS },
  message: { type: String, default: '' },
  status: { type: String, enum: ['pending', 'done'], default: 'pending' }
}, { timestamps: true });

const Appointment = mongoose.model('Appointment', appointmentSchema);

// ---------- Password check ----------
const requireAdmin = (req, res, next) => {
  const key = process.env.ADMIN_KEY;
  if (!key || req.get('x-admin-key') !== key) {
    return res.status(401).json({ success: false, error: 'Wrong password' });
  }
  next();
};

const fail = (res, error) => res.status(400).json({ success: false, error });

// ---------- 1. new appointment save ----------
app.post('/api/appointments', async (req, res) => {
  try {
    const { name, phone, date, department, message = '' } = req.body || {};
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

    if (typeof name !== 'string' || name.trim().length < 2) return fail(res, 'Name must be at least 2 characters');
    if (typeof phone !== 'string' || !/^[0-9]{10}$/.test(phone)) return fail(res, 'Phone must be exactly 10 digits');
    if (
      typeof date !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      isNaN(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date
    ) return fail(res, 'Please enter a valid date');
    if (date < today) return fail(res, 'Date cannot be in the past');
    if (!DEPARTMENTS.includes(department)) return fail(res, 'Please select a department');
    if (typeof message !== 'string' || message.length > 500) return fail(res, 'Message must be under 500 characters');

    await Appointment.create({ name, phone, date, department, message });
    res.status(201).json({ success: true, message: 'Appointment booked successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server Error. Please try again.' });
  }
});

// ---------- 2. all appointment (admin) ----------
app.get('/api/appointments', requireAdmin, async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.json({ success: true, data: appointments });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Failed to fetch appointments' });
  }
});

// ---------- 3. Mark as done (admin) ----------
app.patch('/api/appointments/:id/done', requireAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return fail(res, 'Invalid appointment id');

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: 'done' },
      { returnDocument: 'after' }
    );
    if (!appointment) return res.status(404).json({ success: false, error: 'Appointment not found' });

    res.json({ success: true, data: appointment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Failed to update appointment' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend Server is running on port ${PORT}`);
});