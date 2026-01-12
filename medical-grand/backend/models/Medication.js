const mongoose = require('mongoose');

const medicationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    dosage: { type: String, required: true },
    frequency: { type: String, enum: ['once', 'twice', 'thrice'], required: true },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    reminderTimes: [String],
    takenHistory: [Date]
}, { timestamps: true });

module.exports = mongoose.model('Medication', medicationSchema);
