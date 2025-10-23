# Spiral Oracle Pro - Frontend

React + Vite frontend for A/B Test Prediction System

## Features

- Upload control/variant images
- Select Industry, Page Type, Pattern
- View probability spectrum (Loser/Neutral/Winner)
- See confidence scores
- View supporting examples with links
- Design recommendations (if images uploaded)

## Local Development

```bash
# Install
npm install

# Create .env.local
echo "VITE_API_URL=http://localhost:8080" > .env.local

# Run
npm run dev
```

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variable
vercel env add VITE_API_URL
# Enter your Cloud Run URL: https://your-app.run.app
```

Or connect GitHub repo to Vercel for auto-deploy.

## Environment Variables

Set in Vercel dashboard:
- `VITE_API_URL` - Backend API URL (Cloud Run URL)

## Build

```bash
npm run build
# Output: dist/
```

## Structure

```
src/
├── App.jsx - Main app component
├── main.jsx - Entry point
├── components/
│   ├── PredictionForm.jsx - Input form
│   ├── ResultsDisplay.jsx - Results view
│   └── LoadingIndicator.jsx - Loading state
└── styles/
    ├── index.css - Global styles
    └── App.css - Component styles
```

