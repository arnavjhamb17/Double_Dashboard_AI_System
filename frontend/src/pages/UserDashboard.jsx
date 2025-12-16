import { useState } from 'react';
import { MessageSquare, Sparkles, CheckCircle2 } from 'lucide-react';
import { submitReview } from '../services/api';

function UserDashboard() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleStarClick = (value) => {
    setRating(value);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setAiResponse('');

    if (rating === 0) {
      setError('Please select a rating');
      return;
    }

    if (!reviewText.trim()) {
      setError('Please enter your review');
      return;
    }

    setIsSubmitting(true);

    try {
      const data = await submitReview(rating, reviewText);
      setAiResponse(data.aiResponse);
      setSubmitted(true);
      setReviewText('');
      setRating(0);
    } catch (err) {
      console.error('Submit review error:', err);
      console.error('Error details:', err.response?.data || err.message);
      setError(
        err.response?.data?.error || err.message || 'Failed to submit review. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewReview = () => {
    setSubmitted(false);
    setAiResponse('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="container mx-auto px-4 py-12 max-w-[600px] mt-16">
        {!submitted ? (
          <div className="bg-bg-secondary border border-border-default rounded-large p-10 shadow-large hover:-translate-y-0.5 transition-all duration-300">
            {/* Header Section */}
            <div className="flex flex-col items-center gap-6 mb-8">
              <MessageSquare className="w-12 h-12 text-accent-primary" />
              <div className="text-center">
                <h1 className="text-[2rem] font-semibold tracking-[-0.02em] mb-2">
                  Share Your Experience
                </h1>
                <p className="text-large text-text-secondary leading-[1.75]">
                  Share your experience and receive AI-powered feedback
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Star Rating Section */}
              <div>
                <label className="block text-small text-text-secondary mb-2">
                  Rate your experience
                </label>
                <div className="flex gap-2 justify-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => handleStarClick(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="text-[2.5rem] transition-all duration-200 cursor-pointer hover:scale-110 active:scale-90 focus:outline-none focus-visible:outline-2 focus-visible:outline-accent-primary focus-visible:outline-offset-2"
                      aria-label={`${star} star${star > 1 ? 's' : ''}`}
                    >
                      {star <= (hoveredRating || rating) ? (
                        <span className="text-accent-warning">★</span>
                      ) : (
                        <span className="text-border-default">☆</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Review Input Section */}
              <div>
                <label
                  htmlFor="review"
                  className="block text-small text-text-secondary mb-2"
                >
                  Tell us more
                </label>
                <textarea
                  id="review"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  rows="6"
                  className="w-full px-4 py-4 bg-bg-tertiary border border-border-default rounded-medium focus:outline-none focus:border-2 focus:border-accent-primary focus:shadow-glow text-text-primary placeholder-text-tertiary resize-y min-h-[150px] text-normal leading-[1.6] transition-all duration-200"
                  placeholder="Tell us about your experience..."
                  maxLength={2000}
                />
                <p className="text-tiny text-text-tertiary mt-1 text-right">
                  {reviewText.length}/2000
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 bg-accent-error/10 border border-accent-error rounded-medium text-accent-error text-small animate-slideUp">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-br from-accent-primary to-accent-secondary text-white text-normal font-semibold rounded-medium border-none cursor-pointer hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-glow-button"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin-slow"></span>
                    Generating response...
                  </span>
                ) : (
                  'Submit Review'
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-bg-secondary border border-border-default rounded-large p-10 shadow-large animate-fadeIn">
            <div className="text-center mb-6">
              <CheckCircle2 className="w-16 h-16 text-accent-success mx-auto mb-4" />
              <h2 className="text-[1.5rem] font-semibold text-accent-success mb-2">
                Thank You!
              </h2>
              <p className="text-text-secondary">
                Your review has been submitted successfully
              </p>
            </div>

            {aiResponse && (
              <div className="bg-bg-tertiary border border-accent-primary rounded-medium p-6 mb-6 animate-fadeIn">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-accent-primary" />
                  <h3 className="text-small font-semibold text-accent-primary">
                    AI Response
                  </h3>
                </div>
                <p className="text-normal text-text-primary leading-[1.6]">{aiResponse}</p>
              </div>
            )}

            <button
              onClick={handleNewReview}
              className="w-full py-4 bg-bg-tertiary hover:bg-hover-state text-text-primary text-normal font-semibold rounded-medium transition-all duration-200"
            >
              Submit Another Review
            </button>
          </div>
        )}

        <div className="mt-6 text-center">
          <a
            href="/admin/login"
            className="text-text-secondary hover:text-text-primary text-small transition-colors duration-200"
          >
            Admin Access
          </a>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
