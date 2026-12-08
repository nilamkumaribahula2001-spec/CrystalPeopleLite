# CrystalPeopleLite
### AI-Powered Employee Performance Management Dashboard

CrystalPeopleLite is a web-based employee performance management application designed to simplify monthly employee check-ins, track team performance, and generate AI-powered performance insights.

## Project Overview

The application provides an interactive dashboard for managing a team of 20 employees. Managers can review employee information, record monthly performance check-ins, monitor progress, and generate AI-based performance reports.

## Key Features

- Interactive dashboard with performance statistics.
- Employee management for 20 employees.
- Employee search and filtering.
- Monthly employee performance check-ins.
- Performance score, achievements, challenges, and future goals tracking.
- Supabase database integration.
- AI-powered performance reports using Google Gemini API.
- Responsive desktop and mobile design.

## Technology Stack

- React.js
- Vite
- JavaScript
- CSS
- Node.js
- Express.js
- Supabase
- Google Gemini API

## Project Structure

```text
CrystalPeopleLite/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── supabase.js
├── .env
├── .gitignore
├── index.html
├── package.json
├── server.js
└── README.md
```

## Database Structure

The project uses Supabase with two main tables:

### 1. Employees
Stores employee names, roles, departments, check-in status, and performance scores.

### 2. Check-ins
Stores monthly performance scores, achievements, challenges, and next-month goals.

## AI Integration

The application integrates Google Gemini API through a Node.js and Express backend.

AI Insights provide:

- Overall team performance summary.
- Key employee achievements.
- Recurring challenges.
- Development goals.
- Actionable recommendations.

The Gemini API key is stored in the backend environment variables and is not exposed in frontend code.

## Installation and Setup

### Step 1: Install dependencies

```bash
npm install
```

### Step 2: Configure environment variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key
```

Do not upload your actual `.env` file or secret API keys to GitHub.

### Step 3: Start the frontend

```bash
npm run dev
```

### Step 4: Start the backend

Open another terminal and run:

```bash
node server.js
```

## Security

- Gemini API key is kept on the backend.
- Environment variables are used for configuration.
- Supabase Row Level Security is enabled.
- Current anonymous database policies are intended only for this sample-data demo. Production use requires authentication and more restrictive policies.

## Project Status

The core dashboard, employee search, monthly check-ins, Supabase database integration, Gemini AI insights, and responsive layout have been implemented and tested locally.

## Author

Developed as a Software Developer Assessment Project.