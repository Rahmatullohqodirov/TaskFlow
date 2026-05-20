# TaskFlow - Setup Guide

A beautiful, modern task management application with gamification features, XP tracking, and real-time collaboration.

## 🎨 Features

✨ **Modern Dashboard** - Sleek dark theme with gradient accents and smooth animations
📊 **Task Management** - Create, edit, and organize tasks with priorities and categories
⚡ **Gamification** - Earn XP points, level up, and unlock achievements
📈 **Statistics** - Track progress with visual charts and analytics
🏆 **Leaderboards** - Compete with other users and climb the rankings
📅 **Calendar Integration** - View tasks and events in a beautiful calendar interface
🎯 **Categories** - Organize tasks by custom categories
🔐 **Authentication** - Secure JWT-based authentication with refresh tokens
📱 **Responsive** - Beautiful UI on desktop, tablet, and mobile devices

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and pnpm
- Python 3.8+ for the Django backend
- SQLite3 (included with Python)

### Frontend Setup

1. **Install Dependencies**
```bash
pnpm install
```

2. **Start Development Server**
```bash
pnpm dev
```

The frontend will run on `http://localhost:3000`

### Backend Setup

1. **Navigate to backend**
```bash
cd backend
```

2. **Create Virtual Environment**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install Dependencies**
```bash
pip install -r requirements.txt
```

4. **Apply Migrations**
```bash
python manage.py migrate
```

5. **Create Superuser (Optional)**
```bash
python manage.py createsuperuser
```

6. **Start Django Server**
```bash
python manage.py runserver
```

The backend will run on `http://localhost:8000`

## 📚 API Documentation

Available at `http://localhost:8000/api/docs/` (Swagger UI)

### Main Endpoints

- **Authentication**
  - `POST /api/auth/register/` - Register new user
  - `POST /api/auth/login/` - Login user
  - `POST /api/auth/refresh/` - Refresh access token

- **Tasks**
  - `GET /api/tasks/` - List all tasks
  - `POST /api/tasks/` - Create new task
  - `PATCH /api/tasks/{id}/` - Update task
  - `DELETE /api/tasks/{id}/` - Delete task

- **Categories**
  - `GET /api/categories/` - List categories
  - `POST /api/categories/` - Create category

- **XP & Stats**
  - `GET /api/xp/history/` - Get XP history
  - `GET /api/xp/calculator/` - XP calculator info

- **Calendar**
  - `GET /api/celendar/` - Get events
  - `POST /api/celendar/` - Create event

- **Daily Limits**
  - `GET /api/limits/` - Get daily limits

## 🎯 User Guide

### Dashboard
The main hub where you can see all your tasks at a glance. Filter by All, Pending, or Completed tasks.

### Creating Tasks
1. Click "New Task" button
2. Fill in task details (title, description, category, priority, XP reward)
3. Save and start earning XP!

### Tracking Progress
- **Stats Page** - View your XP history, level, and activity
- **Calendar Page** - See tasks and events on a monthly calendar
- **Leaderboard Page** - Check your ranking and compete with others

### Categories
Organize your tasks by creating custom categories. Each category can have its own color for quick identification.

## 🎨 Design Features

- **Dark Theme** - Easy on the eyes with professional dark slate colors
- **Gradient Accents** - Blue to cyan gradients for primary actions
- **Smooth Animations** - Fade-in, slide-in, and blob animations
- **Glass Morphism** - Frosted glass effect on cards and modals
- **Responsive Grid** - Adapts beautifully from mobile to desktop
- **Interactive Elements** - Hover effects, transitions, and visual feedback

## 🔧 Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Data visualization library
- **SWR** - Data fetching and caching
- **Axios** - HTTP client
- **Lucide React** - Beautiful icons
- **TypeScript** - Type safety

### Backend
- **Django 4+** - Python web framework
- **Django REST Framework** - REST API toolkit
- **PostgreSQL/SQLite** - Database
- **JWT Authentication** - Simple JWT for auth
- **drf-spectacular** - OpenAPI schema generation

## 📁 Project Structure

```
/app
  /dashboard
    /page.tsx (main tasks view)
    /stats/page.tsx (statistics)
    /calendar/page.tsx (calendar view)
    /categories/page.tsx (category management)
    /leaderboard/page.tsx (rankings)
    /settings/page.tsx (user settings)
  /login/page.tsx (login page)
  /register/page.tsx (registration page)
  page.tsx (landing page)
  layout.tsx (root layout)
  globals.css (global styles)

/components
  dashboard-header.tsx (top navigation)
  sidebar.tsx (left navigation)
  task-card.tsx (task display)
  task-modal.tsx (task creation/edit)
  /ui (shadcn UI components)

/lib
  auth.ts (authentication service)
  api.ts (API client and endpoints)
  utils.ts (utility functions)

/backend
  /apps
    /tasks (task app)
    /categories (categories app)
    /users (user profiles)
    /xp (XP and rewards)
    /celendar (calendar events)
    /limits (daily limits)
```

## 🔐 Security

- JWT token-based authentication
- Secure password hashing with bcrypt
- HTTP-only cookies for token storage
- CSRF protection on Django backend
- Row-level security for user data
- Input validation and sanitization

## 🚀 Deployment

### Frontend (Vercel)
1. Connect GitHub repository to Vercel
2. Set environment variables
3. Deploy with one click

### Backend (Any Python hosting)
- Heroku, Railway, PythonAnywhere, or DigitalOcean
- Set DATABASE_URL and SECRET_KEY environment variables
- Run migrations: `python manage.py migrate`
- Collect static files: `python manage.py collectstatic`

## 📝 Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### Backend (.env)
```
DEBUG=True
SECRET_KEY=your-secret-key
DATABASE_URL=sqlite:///db.sqlite3
ALLOWED_HOSTS=localhost,127.0.0.1
```

## 🐛 Troubleshooting

### Frontend can't connect to backend
- Ensure Django server is running on port 8000
- Check CORS settings in Django settings.py
- Verify API_URL in lib/auth.ts

### Login/Register errors
- Clear cookies and cache
- Check Django migration status
- Verify user model in Django admin

### Tasks not loading
- Check browser console for errors
- Verify JWT token in cookies
- Check API endpoint in Network tab

## 📞 Support

For issues or questions:
1. Check the backend logs: `python manage.py runserver`
2. Check the frontend console (F12)
3. Review API documentation at `/api/docs/`
4. Check Django admin at `/admin/`

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Credits

Built with modern web technologies and best practices. Special thanks to:
- Django & Django REST Framework
- Next.js & React
- Tailwind CSS
- shadcn/ui

---

**Happy coding! 🚀 Start your journey with TaskFlow today.**
