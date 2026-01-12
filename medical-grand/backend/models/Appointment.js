const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    bookingId: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    department: { type: String, required: true },
    doctorName: String,
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: { 
        type: String, 
        enum: ['scheduled', 'completed', 'cancelled'], 
        default: 'scheduled' 
    },
    notes: String
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
