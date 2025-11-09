const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    trim: true
  },
  eventType: {
    type: String,
    required: true,
    enum: ['birthday', 'anniversary', 'engagement', 'graduation', 'retirement', 'baby-shower', 'corporate', 'other']
  },
  eventDate: {
    type: Date
  },
  guestCount: {
    type: Number,
    min: 1
  },
  message: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Contact', contactSchema);

