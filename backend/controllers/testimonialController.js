const mongoose = require('mongoose');
const Testimonial = require('../models/Testimonial');

// Get all approved testimonials
exports.getTestimonials = async (req, res) => {
  try {
    // Check if mongoose is connected
    if (mongoose.connection.readyState !== 1) {
      // Return empty array if not connected - frontend will use sample data
      return res.status(200).json([]);
    }

    const testimonials = await Testimonial.find({ approved: true })
      .sort({ date: -1 })
      .limit(50);
    
    res.status(200).json(testimonials || []);
  } catch (error) {
    // If database error, return empty array instead of error
    console.error('Error fetching testimonials:', error);
    res.status(200).json([]);
  }
};

// Create a new testimonial
exports.createTestimonial = async (req, res) => {
  try {
    const testimonial = new Testimonial(req.body);
    await testimonial.save();
    res.status(201).json({
      success: true,
      message: 'Testimonial submitted successfully',
      data: testimonial
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to submit testimonial'
    });
  }
};

// Get all testimonials including unapproved (admin only - you can add auth later)
exports.getAllTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: testimonials.length,
      data: testimonials
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch testimonials'
    });
  }
};

