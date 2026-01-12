const express = require('express');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get user's appointments
router.get('/', auth, async (req, res) => {
    try {
        const appointments = await Appointment.find({ userId: req.user._id })
            .populate('doctorId', 'name department')
            .sort({ date: 1, time: 1 });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Book appointment
router.post('/', auth, async (req, res) => {
    try {
        const { department, doctorId, date, time, notes } = req.body;
        const doctor = await Doctor.findById(doctorId);
        
        if (!doctor) return res.status(404).json({ error: 'Doctor not found' });

        // Check for conflicts
        const conflict = await Appointment.findOne({
            doctorId,
            date,
            time,
            status: { $ne: 'cancelled' }
        });

        if (conflict) {
            return res.status(400).json({ error: 'Slot already booked' });
        }

        const appointment = new Appointment({
            bookingId: 'MC' + Date.now().toString().slice(-6),
            userId: req.user._id,
            doctorId,
            department,
            doctorName: doctor.name,
            date,
            time,
            notes
        });

        await appointment.save();
        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update status
router.patch('/:id/status', auth, async (req, res) => {
    try {
        const { status } = req.body;
        const appointment = await Appointment.findOneAndUpdate(
            { _id: req.params.id, userId: req.user._id },
            { status },
            { new: true }
        ).populate('doctorId');
        
        if (!appointment) {
            return res.status(404).json({ error: 'Appointment not found' });
        }
        
        res.json(appointment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
