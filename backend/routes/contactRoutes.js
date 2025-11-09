const express = require('express');
const router = express.Router();
const {
  createContact,
  getAllContacts
} = require('../controllers/contactController');

// Public route - submit contact form
router.post('/', createContact);

// Admin route - get all contacts (you can add authentication later)
router.get('/all', getAllContacts);

module.exports = router;

