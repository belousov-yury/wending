# Deploying to Vercel

This document explains how to deploy the wedding invitation application to Vercel.

## Prerequisites

- A Vercel account (sign up at [vercel.com](https://vercel.com))
- The Vercel CLI installed globally (`npm install -g vercel`)
- Or access to the Vercel dashboard

## Deployment Process

### Option 1: Using Vercel CLI

1. Install the Vercel CLI if you haven't already:
   ```bash
   npm install -g vercel
   ```

2. Navigate to the project directory:
   ```bash
   cd h:/JSProject/wending
   ```

3. Run the deploy command:
   ```bash
   vercel
   ```

4. Follow the prompts to link your project to a Vercel account and configure settings.

### Option 2: Using Git Integration (Recommended)

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [vercel.com](https://vercel.com) and import your project
3. Vercel will automatically detect the project and use the `vercel.json` configuration
4. The site will be deployed automatically, and future deployments will happen automatically on git pushes

## Configuration Details

The project is configured for deployment with the following settings:

- **Frontend**: Built with Vite and React
- **Build Command**: `cd frontend && npm install && npm run build`
- **Output Directory**: `frontend/dist`
- **Install Command**: `cd frontend && npm install`
- **API Routes**: Located in the `/api` directory, deployed as serverless functions

## Environment Variables

The application uses the following environment variable:

- `VITE_API_BASE_URL`: Base URL for API requests (defaults to empty string for Vercel deployment)

## API Endpoints

The following API endpoints will be available after deployment:

- `POST /api/rsvp` - Submit RSVP form
- `GET /api/health` - Health check
- `GET /api/admin/rsvp` - Get all RSVP submissions (admin)
- `GET /api/admin/rsvp/{id}` - Get specific RSVP submission (admin)

## Notes

- The frontend is served statically
- API routes are handled by Vercel serverless functions using Node.js 20.x runtime
- The application is configured to work with Vercel's routing system
- Data is stored in memory for demo purposes (consider using a database for production)