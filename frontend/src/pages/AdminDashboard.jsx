import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { BarChart3, TrendingUp, LogOut, FileText, Clock, RefreshCw } from 'lucide-react';
import { getReviews, getAnalytics } from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function AdminDashboard() {
  const [reviews, setReviews] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem('adminAuthenticated');
    if (isAuthenticated !== 'true') {
      navigate('/admin/login');
      return;
    }

    fetchData();
    const interval = setInterval(() => {
      fetchData();
      setLastUpdated(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, [navigate]);

  const fetchData = async () => {
    try {
      const [reviewsData, analyticsData] = await Promise.all([
        getReviews(),
        getAnalytics(),
      ]);
      setReviews(reviewsData);
      setAnalytics(analyticsData);
      setError('');
    } catch (err) {
      setError('Failed to fetch data. Please refresh the page.');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuthenticated');
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-primary text-text-primary flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-6 h-6 border-2 border-border-default border-t-accent-primary rounded-full animate-spin-slow"></div>
          <div className="text-large">Loading...</div>
        </div>
      </div>
    );
  }

  const chartData = analytics?.ratingDistribution
    ? {
        labels: ['1 Star', '2 Stars', '3 Stars', '4 Stars', '5 Stars'],
        datasets: [
          {
            label: 'Number of Reviews',
            data: [
              analytics.ratingDistribution[1] || 0,
              analytics.ratingDistribution[2] || 0,
              analytics.ratingDistribution[3] || 0,
              analytics.ratingDistribution[4] || 0,
              analytics.ratingDistribution[5] || 0,
            ],
            borderColor: 'rgb(59, 130, 246)',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            tension: 0.4,
            fill: true,
            pointRadius: 6,
            pointHoverRadius: 8,
          },
        ],
      }
    : null;

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: 'rgb(163, 163, 163)',
        },
      },
      title: {
        display: true,
        text: 'Rating Distribution',
        color: 'rgb(163, 163, 163)',
        font: {
          size: 18,
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Rating',
          color: 'rgb(163, 163, 163)',
        },
        ticks: {
          color: 'rgb(163, 163, 163)',
        },
        grid: {
          color: 'rgba(38, 38, 38, 0.3)',
        },
      },
      y: {
        title: {
          display: true,
          text: 'Number of Reviews',
          color: 'rgb(163, 163, 163)',
        },
        ticks: {
          color: 'rgb(163, 163, 163)',
          stepSize: 1,
          beginAtZero: true,
        },
        grid: {
          color: 'rgba(38, 38, 38, 0.3)',
        },
      },
    },
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <div className="container mx-auto px-8 py-8 max-w-[1400px]">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-[3rem] font-bold tracking-[-0.025em] mb-2">
              Admin Dashboard
            </h1>
            <p className="text-large text-text-secondary mb-1">
              Real-time feedback analytics
            </p>
            <div className="flex items-center gap-2 text-tiny text-text-tertiary">
              <Clock className="w-3 h-3" />
              <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
              <span className="flex items-center gap-1 ml-2">
                <span className="w-2 h-2 bg-accent-success rounded-full animate-pulse-slow"></span>
                Live
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-accent-error hover:bg-accent-error/90 text-white rounded-small font-semibold transition-all duration-200 flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-accent-error/10 border border-accent-error rounded-medium text-accent-error animate-slideUp">
            {error}
          </div>
        )}

        {/* Analytics Grid */}
        {analytics && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-bg-secondary border border-border-default rounded-medium p-6 hover:border-accent-primary hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <BarChart3 className="w-8 h-8 text-accent-primary" />
              </div>
              <p className="text-[2.5rem] font-bold text-text-primary mb-1">
                {analytics.totalReviews}
              </p>
              <p className="text-small text-text-secondary">Total Reviews</p>
            </div>

            <div className="bg-bg-secondary border border-border-default rounded-medium p-6 hover:border-accent-primary hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <TrendingUp className="w-8 h-8 text-accent-success" />
              </div>
              <p className="text-[2.5rem] font-bold text-text-primary mb-1">
                {analytics.averageRating.toFixed(2)}
                <span className="text-accent-warning text-xl ml-1">★</span>
              </p>
              <p className="text-small text-text-secondary">Average Rating</p>
            </div>

            <div className="bg-bg-secondary border border-border-default rounded-medium p-6 hover:border-accent-primary hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <BarChart3 className="w-8 h-8 text-accent-secondary" />
              </div>
              <div className="flex flex-wrap gap-2">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <span
                    key={rating}
                    className="text-small bg-bg-tertiary px-2 py-1 rounded-small border border-border-default"
                  >
                    {rating}★: {analytics.ratingDistribution[rating] || 0}
                  </span>
                ))}
              </div>
              <p className="text-small text-text-secondary mt-2">Rating Distribution</p>
            </div>

            <div className="bg-bg-secondary border border-border-default rounded-medium p-6 hover:border-accent-primary hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <RefreshCw className="w-8 h-8 text-accent-primary" />
              </div>
              <p className="text-[2.5rem] font-bold text-text-primary mb-1">30s</p>
              <p className="text-small text-text-secondary">Auto-refresh interval</p>
            </div>
          </div>
        )}

        {/* Chart */}
        {chartData && (
          <div className="bg-bg-secondary border border-border-default rounded-large p-6 mb-8 shadow-large">
            <div style={{ height: '300px' }}>
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>
        )}

        {/* Reviews Section */}
        <div className="mb-4">
          <h2 className="text-[2rem] font-semibold tracking-[-0.02em] mb-4">All Reviews</h2>
          <p className="text-small text-text-secondary mb-4">
            Auto-refreshes every 30 seconds
          </p>
        </div>

        {reviews.length === 0 ? (
          <div className="bg-bg-secondary border border-border-default rounded-large p-16 text-center">
            <FileText className="w-16 h-16 text-border-default mx-auto mb-4" />
            <h3 className="text-[1.5rem] font-semibold text-text-tertiary mb-2">
              No reviews yet
            </h3>
            <p className="text-small text-text-tertiary">
              Reviews will appear here once submitted
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="bg-bg-secondary border border-border-default rounded-large p-6 hover:border-accent-primary hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-[2rem] font-bold text-accent-warning">
                      {review.rating}★
                    </div>
                    <div>
                      <p className="text-small text-text-secondary">
                        {new Date(review.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h3 className="text-small font-semibold text-text-secondary mb-1">
                    Review
                  </h3>
                  <p className="text-normal text-text-primary leading-[1.6]">{review.reviewText}</p>
                </div>

                {review.aiResponse && (
                  <div className="mb-4 p-4 bg-bg-tertiary border border-accent-primary rounded-medium">
                    <h3 className="text-small font-semibold text-accent-primary mb-1">
                      AI Response to User
                    </h3>
                    <p className="text-small text-text-primary leading-[1.6]">{review.aiResponse}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-bg-tertiary border-l-4 border-accent-secondary rounded-medium">
                    <h3 className="text-small font-semibold text-accent-success mb-1">
                      AI Summary
                    </h3>
                    <p className="text-small text-text-primary leading-[1.5]">{review.aiSummary}</p>
                  </div>
                  <div className="p-4 bg-bg-tertiary border-l-4 border-accent-primary rounded-medium">
                    <h3 className="text-small font-semibold text-accent-secondary mb-1">
                      Recommended Actions
                    </h3>
                    <p className="text-small text-text-primary leading-[1.5] whitespace-pre-line">
                      {review.recommendedActions}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
