const express = require('express');
const { submitReview, getReviews, getAnalytics } = require('../controllers/reviewController');

const router = express.Router();

router.post('/', submitReview);
router.get('/', getReviews);
router.get('/analytics', getAnalytics);

module.exports = router;
