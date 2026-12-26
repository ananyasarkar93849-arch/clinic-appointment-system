require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sunrise_clinic';
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));


const appointmentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, match: /^[0-9]{10}$/ },
  date: { type: String, required: true },
  department: { type: String, required: true },
  message: { type: String, default: '' },
  status: { type: String, default: 'pending' } // For future admin page
}, { timestamps: true });

const Appointment = mongoose.model('Appointment', appointmentSchema);


app.post('/api/appointments', async (req, res) => {
  try {
    const { name, phone, date, department } = req.body;

    // Backend Validation
    if (!name || name.length < 2) return res.status(400).json({ success: false, error: 'Name must be at least 2 characters' });
    if (!phone || !/^[0-9]{10}$/.test(phone)) return res.status(400).json({ success: false, error: 'Phone must be exactly 10 digits' });
    if (!date) return res.status(400).json({ success: false, error: 'Date is required' });
    if (!department) return res.status(400).json({ success: false, error: 'Please select a department' });

    // Save to Database
    const newAppointment = new Appointment(req.body);
    await newAppointment.save();

    res.status(201).json({ success: true, message: 'Appointment booked successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server Error. Please try again.' });
  }
});


app.get('/api/appointments', async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.json({ success: true, data: appointments });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch appointments' });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend Server is running on port ${PORT}`);
});