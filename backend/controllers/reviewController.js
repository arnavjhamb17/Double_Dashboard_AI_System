const Review = require('../models/Review');
const { generateAIResponse } = require('../utils/aiUtils');

exports.submitReview = async (req, res) => {
  try {
    const { rating, reviewText } = req.body;

    // Validation
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    if (!reviewText || reviewText.trim().length === 0) {
      return res.status(400).json({ error: 'Review text is required' });
    }

    if (reviewText.length > 2000) {
      return res.status(400).json({ error: 'Review text must be less than 2000 characters' });
    }

    // Generate AI response, summary, and recommended actions
    const { aiResponse, aiSummary, recommendedActions } = await generateAIResponse(
      reviewText.trim(),
      rating
    );

    const review = new Review({
      rating: parseInt(rating),
      reviewText: reviewText.trim(),
      aiResponse,
      aiSummary,
      recommendedActions,
    });

    await review.save();
    res.status(201).json(review);
  } catch (error) {
    console.error('Error submitting review:', error);
    res.status(500).json({ error: 'Failed to submit review. Please try again later.' });
  }
};

exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.status(200).json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const reviews = await Review.find();
    
    const totalReviews = reviews.length;
    const averageRating = totalReviews > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews
      : 0;

    const ratingDistribution = reviews.reduce((acc, review) => {
      acc[review.rating] = (acc[review.rating] || 0) + 1;
      return acc;
    }, {});

    // Group reviews by date for line chart
    const reviewsByDate = reviews.reduce((acc, review) => {
      const date = new Date(review.createdAt).toISOString().split('T')[0];
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {});

    const dates = Object.keys(reviewsByDate).sort();
    const reviewCounts = dates.map(date => reviewsByDate[date]);

    res.status(200).json({
      totalReviews,
      averageRating: parseFloat(averageRating.toFixed(2)),
      ratingDistribution,
      timelineData: {
        dates,
        counts: reviewCounts
      }
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
};
