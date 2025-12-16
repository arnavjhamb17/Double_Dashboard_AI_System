# AI Feedback System - Backend

Backend API for the AI Feedback System built with Node.js, Express, and MongoDB Atlas.

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account
- Google Gemini API key

## Environment Variables

Create a `.env` file in the backend root directory with the following variables:

```env
# MongoDB Atlas Connection String
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/feedback_db?retryWrites=true&w=majority

# Google Gemini API Key
GEMINI_API_KEY=your_gemini_api_key_here

# Frontend URL for CORS (update after Vercel deployment)
FRONTEND_URL=https://your-app.vercel.app

# Server Port (Render will set this automatically)
PORT=5000
```

## Getting a Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key and add it to your `.env` file

## Installation

```bash
npm install
```

## Running Locally

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000` by default.

## API Endpoints

### POST /api/reviews
Submit a new review.

**Request Body:**
```json
{
  "rating": 5,
  "reviewText": "Great experience!"
}
```

**Response:**
```json
{
  "_id": "...",
  "rating": 5,
  "reviewText": "Great experience!",
  "aiResponse": "...",
  "aiSummary": "...",
  "recommendedActions": "...",
  "createdAt": "...",
  "updatedAt": "..."
}
```

### GET /api/reviews
Get all reviews (sorted by newest first).

### GET /api/reviews/analytics
Get analytics data including:
- Total reviews
- Average rating
- Rating distribution
- Timeline data for charts

### GET /health
Health check endpoint.

## Deployment on Render

1. Push your code to a GitHub repository
2. Go to [Render Dashboard](https://dashboard.render.com/)
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Configure the service:
   - **Name**: ai-feedback-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Root Directory**: `backend` (if your backend is in a subdirectory)
6. Add environment variables in the Render dashboard:
   - `MONGO_URI`
   - `GEMINI_API_KEY`
   - `FRONTEND_URL` (your Vercel frontend URL)
7. Click "Create Web Service"
8. Once deployed, copy the service URL and update your frontend's `VITE_API_URL` environment variable

## MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create a database user
4. Whitelist IP addresses (0.0.0.0/0 for Render deployment)
5. Get your connection string from "Connect" → "Connect your application"
6. Replace `<password>` and `<dbname>` in the connection string
7. Add the connection string to your `.env` file as `MONGO_URI`

