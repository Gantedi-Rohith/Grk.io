# Portfolio Website PRD

## Overview
An animated personal portfolio website for a Full Stack Developer (Rohith Gantedi) with a futuristic design aesthetic, interactive 3D robot avatar, and a full-featured admin CMS.

## Tech Stack
- **Frontend**: React + Tailwind CSS + Shadcn UI
- **Backend**: FastAPI (Python)
- **Data Storage**: JSON files (no database)
- **Authentication**: bcrypt password hashing

## Core Features

### Public Portfolio (Implemented ✅)
- [x] Interactive particle background
- [x] 3D robotic avatar with cursor-tracking eyes
- [x] Facial expressions reacting to user interactions
- [x] Typing animation for titles
- [x] Responsive navigation
- [x] Sections: Hero, About, Skills, Experience, Projects, Services, Education, Contact
- [x] Social links integration (GitHub, LinkedIn, Twitter, Email)
- [x] Polished hover animations on "View My Work" button (shimmer effect)
- [x] Cursor trail effect (circle removed per user request)
- [x] **Section visibility controlled from admin panel**

### Admin Panel (Redesigned ✅)
- [x] **Modern sidebar navigation layout**
- [x] **Animated blob backgrounds**
- [x] **Collapsible sidebar with smooth animations**
- [x] **Mobile-responsive design**
- [x] Secret access: 5 clicks on robot avatar
- [x] Login page with backend authentication
- [x] Profile management with all fields
- [x] Skills CRUD with gradient progress bars
- [x] Experience CRUD with responsibilities list
- [x] Projects CRUD with technologies list
- [x] Services CRUD with icon selection
- [x] Education CRUD
- [x] **Settings Panel with:**
  - Social Links management (GitHub, LinkedIn, Twitter, Email)
  - Section Visibility toggles (show/hide any section)
  - Password change functionality
- [x] Data persistence via backend API to JSON files
- [x] Loading spinners and success states
- [x] Toast notifications for all operations

### API Endpoints (Implemented ✅)
- `GET /api/health` - Health check
- `POST /api/auth/login` - Admin login
- `POST /api/auth/change-password` - Change password
- `GET /api/portfolio` - Get all portfolio data
- `PUT /api/portfolio/personal-info` - Update personal info (includes visibility settings)
- CRUD for: `/api/portfolio/skills`, `/api/portfolio/experience`, `/api/portfolio/projects`, `/api/portfolio/services`, `/api/portfolio/education`

## Credentials
- **Admin Username**: grk
- **Admin Password**: admin123
- **Access Method**: Click robot 5 times → Navigate to /admin-login

## File Structure
```
/app
├── backend/
│   ├── server.py          # FastAPI backend
│   ├── data/
│   │   ├── portfolio.json  # Portfolio content + visibility settings
│   │   └── credentials.json # Admin credentials (hashed)
├── frontend/
│   ├── src/
│   │   ├── components/     # React components including Education
│   │   ├── admin/          # Admin CRUD managers + SettingsPanel
│   │   ├── context/        # Auth & Portfolio contexts
│   │   ├── services/       # API service layer
│   │   └── pages/          # AdminPanel with sidebar layout
│   └── package.json
└── test_reports/           # Test results
```

## Last Updated
January 19, 2025
