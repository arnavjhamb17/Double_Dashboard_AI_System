# AI Feedback System - MERN Stack

A full-stack AI-powered feedback system where users can submit star ratings and reviews, receiving AI-generated responses. Admins can view all submissions with AI-generated summaries and recommended actions in real-time.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Chart.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **AI Service**: Google Gemini API
- **Deployment**: 
  - Frontend: Vercel
  - Backend: Render

## Project Structure

```
fynd_assignment/
├── backend/
│   ├── controllers/
│   │   └── reviewController.js    # Review CRUD operations
│   ├── models/
│   │   └── Review.js              # Mongoose schema
│   ├── routes/
│   │   └── reviewRoutes.js        # API routes
│   ├── utils/
│   │   └── aiUtils.js             # Gemini API integration
│   ├── app.js                      # Express app configuration
│   ├── server.js                   # Server entry point
│   ├── package.json
│   └── .env                        # Environment variables (create this)
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── AdminAuth.jsx      # Admin login
    │   ├── pages/
    │   │   ├── UserDashboard.jsx  # User review submission
    │   │   └── AdminDashboard.jsx # Admin analytics
    │   ├── services/
    │   │   └── api.js             # API service layer
    │   ├── App.jsx                # Router setup
    │   ├── main.jsx               # React entry
    │   └── index.css              # Tailwind styles
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── .env                        # Environment variables (create this)
```

## Quick Start

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/feedback_db?retryWrites=true&w=majority
GEMINI_API_KEY=your_gemini_api_key_here
FRONTEND_URL=http://localhost:5173
PORT=5000
```

4. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
VITE_API_URL=http://localhost:5000
VITE_ADMIN_PASSWORD=admin123
```

4. Start the development server:
```bash
npm run dev
```

5. Open `http://localhost:5173` in your browser

## Getting API Keys

### MongoDB Atlas

1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist IP addresses (0.0.0.0/0 for production)
5. Get connection string from "Connect" → "Connect your application"

### Google Gemini API

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the API key

## Features

### User Dashboard
- ⭐ Interactive star rating (1-5 stars)
- 📝 Review text input with character counter
- 🤖 AI-generated personalized response
- ✅ Success confirmation

### Admin Dashboard
- 🔐 Password-protected access
- 📊 Real-time analytics:
  - Total reviews count
  - Average rating
  - Rating distribution
- 📈 Line graph showing reviews over time
- 📋 Complete review list with:
  - User ratings and reviews
  - AI-generated summaries
  - Recommended actions
- 🔄 Auto-refresh every 30 seconds




## License

MIT

