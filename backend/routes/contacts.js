const express = require('express');
const router = express.Router();
const Contact = require('../models/Contacts');

// Debug: Log all incoming requests
router.use((req, res, next) => {
  console.log(`${req.method} /api/contacts${req.path} - Body:`, req.body);
  next();
});

// GET all contacts
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: contacts });
  } catch (err) {
    console.error('GET /contacts error:', err);
    res.status(500).json({ success: false, message: err.message || 'Server error loading contacts' });
  }
});

// GET single contact by ID
router.get('/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    res.json({ success: true, data: contact });
  } catch (err) {
    console.error(`GET /contacts/${req.params.id} error:`, err);
    res.status(500).json({ success: false, message: err.message || 'Server error loading contact' });
  }
});

// POST new contact
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, address } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ success: false, message: 'Name and phone are required' });
    }
    const contact = new Contact({ name, phone, email, address });
    await contact.save();
    res.status(201).json({ success: true, data: contact });
  } catch (err) {
    console.error('POST /contacts error:', err);
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: 'Phone number already exists' });
    }
    res.status(500).json({ success: false, message: err.message || 'Server error saving contact' });
  }
});

// PUT update contact
router.put('/:id', async (req, res) => {
  try {
    const { name, phone, email, address } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ success: false, message: 'Name and phone are required' });
    }
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { name, phone, email, address },
      { new: true, runValidators: true }
    );
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    res.json({ success: true, data: contact });
  } catch (err) {
    console.error(`PUT /contacts/${req.params.id} error:`, err);
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: 'Phone number already exists' });
    }
    res.status(500).json({ success: false, message: err.message || 'Server error updating contact' });
  }
});

// DELETE contact
router.delete('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    res.json({ success: true, message: 'Contact deleted successfully' });
  } catch (err) {
    console.error(`DELETE /contacts/${req.params.id} error:`, err);
    res.status(500).json({ success: false, message: err.message || 'Server error deleting contact' });
  }
});

module.exports = router;