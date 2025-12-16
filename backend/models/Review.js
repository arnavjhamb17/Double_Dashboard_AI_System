const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
    validate: {
      validator: Number.isInteger,
      message: 'Rating must be an integer between 1 and 5'
    }
  },
  reviewText: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 2000
  },
  aiResponse: {
    type: String,
    default: ''
  },
  aiSummary: {
    type: String,
    default: ''
  },
  recommendedActions: {
    type: String,
    default: ''
  },
}, {
  timestamps: true
});

module.exports = mongoose.model('Review', reviewSchema);
