const express = require('express');
const multer = require('multer');
const Property = require('../models/Property');
const User = require('../models/User');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });
 
// Get all properties
router.get('/', async (req, res) => {
  try {
    const properties = await Property.find().populate('agent', 'name avatar');
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single property
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate('agent', 'name avatar');
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new property
router.post('/', upload.array('images'), async (req, res) => {
  try {
    const { title, description, price, location, bedrooms, bathrooms, area, type, category } = req.body;
    const images = req.files.map(file => `/uploads/${file.filename}`);

    const newProperty = new Property({
      title,
      description,
      price,
      location,
      bedrooms,
      bathrooms,
      area,
      type,
      category,
      images,
      agent: req.session.user.id
    });

    await newProperty.save();
    res.status(201).json(newProperty);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Save property to wishlist
router.post('/:id/save', async (req, res) => {
  try {
    const user = await User.findById(req.session.user.id);
    const propertyId = req.params.id;

    if (user.savedProperties.includes(propertyId)) {
      user.savedProperties = user.savedProperties.filter(id => id.toString() !== propertyId);
    } else {
      user.savedProperties.push(propertyId);
    }
    
    await user.save();
    res.json(user.savedProperties);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Book property
router.post('/:id/book', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (property.bookedBy) {
      return res.status(400).json({ message: 'Property already booked' });
    }
    
    property.bookedBy = req.session.user.id;
    await property.save();
    res.json({ message: 'Property booked successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;