const express = require('express');
const router = express.Router();
const {
  getTestimonials,
  createTestimonial,
  getAllTestimonials
} = require('../controllers/testimonialController');

// Public route - get approved testimonials
router.get('/', getTestimonials);

// Public route - submit testimonial
router.post('/', createTestimonial);

// Admin route - get all testimonials (you can add authentication later)
router.get('/all', getAllTestimonials);

module.exports = router;

