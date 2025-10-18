const express = require('express');
const Comment = require('../models/Comment');
const Property = require('../models/Property');

const router = express.Router();

// Get comments for a property
router.get('/:propertyId', async (req, res) => {
  try {
    const comments = await Comment.find({ property: req.params.propertyId })
      .populate('user', 'name avatar');
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Add comment to property
router.post('/:propertyId', async (req, res) => {
  try {
    const { text } = req.body;
    
    const newComment = new Comment({
      text,
      property: req.params.propertyId,
      user: req.session.user.id
    });

    await newComment.save();
    await newComment.populate('user', 'name avatar').execPopulate();
    
    res.status(201).json(newComment);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;