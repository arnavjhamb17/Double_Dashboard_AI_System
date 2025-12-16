# AI Feedback System - Frontend

Frontend application for the AI Feedback System built with React, Vite, and Tailwind CSS.

## Prerequisites

- Node.js 18+ installed
- Backend API deployed and running

## Environment Variables

Create a `.env` file in the frontend root directory:

```env
# Backend API URL
VITE_API_URL=https://your-backend.onrender.com

# Admin Password (TODO: Replace with secure authentication)
VITE_ADMIN_PASSWORD=admin123
```

For local development:
```env
VITE_API_URL=http://localhost:5000
VITE_ADMIN_PASSWORD=admin123
```

## Installation

```bash
npm install
```

## Running Locally

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server will run on `http://localhost:5173` by default.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── AdminAuth.jsx       # Admin login component
│   ├── pages/
│   │   ├── UserDashboard.jsx   # User review submission page
│   │   └── AdminDashboard.jsx  # Admin analytics and reviews page
│   ├── services/
│   │   └── api.js              # API service functions
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles with Tailwind
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Features

### User Dashboard (`/`)
- Star rating selector (1-5 stars)
- Review text input (max 2000 characters)
- Submit review and receive AI-generated response
- Success confirmation with AI response display

### Admin Dashboard (`/admin`)
- Password-protected access (`/admin/login`)
- Real-time review list (auto-refreshes every 30 seconds)
- Analytics overview:
  - Total reviews count
  - Average rating
  - Rating distribution
- Line graph showing reviews over time
- AI summaries and recommended actions for each review

## Deployment on Vercel

1. Push your code to a GitHub repository
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New" → "Project"
4. Import your GitHub repository
5. Configure the project:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend` (if your frontend is in a subdirectory)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Add environment variables:
   - `VITE_API_URL` (your Render backend URL)
   - `VITE_ADMIN_PASSWORD` (your admin password)
7. Click "Deploy"
8. Once deployed, copy the Vercel URL and update your backend's `FRONTEND_URL` environment variable

## Notes

- The admin password is stored in environment variables but should be replaced with proper authentication (JWT, OAuth, etc.) for production use
- Real-time updates use polling (30-second intervals) - consider WebSockets for true real-time updates
- CORS is configured on the backend to allow requests from your Vercel domain

