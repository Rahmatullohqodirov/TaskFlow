# TaskFlow Quick Reference Guide

## 🚀 Quick Start (2 minutes)

### Start Backend
```bash
cd backend
python manage.py migrate
python manage.py runserver
# Runs on http://localhost:8000
```

### Start Frontend
```bash
cd /vercel/share/v0-project
pnpm dev
# Runs on http://localhost:3000
```

**Done!** Open http://localhost:3000 in your browser.

---

## 📝 API Quick Reference

### Auth Endpoints
```
POST   /api/auth/register/    → Register user
POST   /api/auth/login/       → Login (returns tokens)
POST   /api/auth/refresh/     → Refresh access token
GET    /api/users/me/         → Get current user
```

### Task Endpoints
```
GET    /api/tasks/            → List all tasks
POST   /api/tasks/            → Create task
PATCH  /api/tasks/{id}/       → Update task
DELETE /api/tasks/{id}/       → Delete task
```

### Other Endpoints
```
GET    /api/categories/       → List categories
POST   /api/categories/       → Create category
GET    /api/xp/history/       → Get XP history
GET    /api/limits/           → Get daily limits
GET    /api/celendar/         → Get calendar events
POST   /api/celendar/         → Create event
GET    /api/users/leaderboard/ → Get leaderboard
```

---

## 🔐 Task Status Values

```
'todo'          → Task not started
'IN_PROGRESS'   → Task in progress
'DONE'          → Task completed
```

## 📊 Task Priority Values

```
'LOW'      → Low priority
'MEDIUM'   → Medium priority
'HIGH'     → High priority
```

---

## 📁 Key Files

### Frontend Files
- `lib/auth.ts` - Authentication service
- `lib/api.ts` - API client
- `app/login/page.tsx` - Login page
- `app/dashboard/page.tsx` - Main dashboard
- `components/task-card.tsx` - Task display
- `components/task-modal.tsx` - Task form
- `app/globals.css` - Styling

### Backend Files
- `apps/users/` - User management
- `apps/tasks/` - Task management
- `apps/categories/` - Categories
- `apps/xp/` - XP system
- `config/settings.py` - Django config
- `config/urls.py` - URL routing

---

## 🧪 Testing Workflow

1. **Register** → `http://localhost:3000/register`
2. **Login** → `http://localhost:3000/login`
3. **Create Task** → Click "New Task" on dashboard
4. **Complete Task** → Check the checkbox
5. **View Stats** → Go to "Stats" page
6. **Check Leaderboard** → Go to "Leaderboard" page

---

## 🐛 Debugging

### Check API Docs
```
http://localhost:8000/api/docs/
```

### View Console Logs
```
Browser DevTools → Console → Look for [v0] messages
```

### Check Django Logs
```
Terminal where Django is running
```

---

## 🔧 Common Issues

| Issue | Fix |
|-------|-----|
| 401 Unauthorized | Re-login, token expired |
| 404 Not Found | Check endpoint URL |
| CORS Error | Add origin to Django CORS settings |
| Django not running | Start: `python manage.py runserver` |
| Frontend errors | Check browser console, look for [v0] logs |

---

## 📱 File Structure

```
/vercel/share/v0-project/
├── app/                    # Next.js app folder
│   ├── page.tsx           # Landing page
│   ├── login/             # Login page
│   ├── register/          # Register page
│   └── dashboard/         # Dashboard & sub-pages
├── components/            # Reusable components
│   ├── task-card.tsx
│   ├── task-modal.tsx
│   ├── dashboard-header.tsx
│   └── sidebar.tsx
├── lib/                   # Utilities
│   ├── auth.ts           # Auth service
│   ├── api.ts            # API client
│   └── utils.ts          # Helper functions
├── backend/              # Django REST API
├── package.json
└── *.md                  # Documentation
```

---

## 🎨 Color Scheme

- **Primary**: `#3B82F6` (Blue)
- **Accent**: `#06B6D4` (Cyan)
- **Background**: `#0F172A` (Dark Slate)
- **Card**: `#1E293B` (Light Slate)
- **Text**: `#F8FAFC` (Off White)

---

## 🔑 Environment Variables

### `.env.local`
```
NEXT_PUBLIC_API_BASE=http://localhost:8000/api
```

### Django `settings.py`
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
```

---

## 🚢 Production Checklist

- [ ] Update API URLs in `.env.local`
- [ ] Set `DEBUG = False` in Django
- [ ] Configure CORS for production domain
- [ ] Set unique Django secret key
- [ ] Use strong database passwords
- [ ] Enable HTTPS
- [ ] Set up environment variables
- [ ] Test full authentication flow
- [ ] Test all API endpoints
- [ ] Minify and optimize assets

---

## 📞 Support Resources

- **Frontend Docs**: See README.md
- **API Docs**: `http://localhost:8000/api/docs/`
- **Setup Guide**: See QUICK_START.md
- **Integration**: See BACKEND_INTEGRATION.md
- **Full Checklist**: See INTEGRATION_CHECKLIST.md

---

## ⚡ Performance Tips

1. Use SWR caching (already implemented)
2. Lazy load images
3. Code split routes
4. Monitor bundle size
5. Enable compression
6. Use CDN for static files

---

## 🎯 Feature Checklist

- ✅ User authentication
- ✅ Task CRUD operations
- ✅ Task categories
- ✅ Priority levels
- ✅ Status tracking
- ✅ XP earning
- ✅ Level progression
- ✅ Daily streaks
- ✅ Leaderboard
- ✅ User profiles
- ✅ Statistics
- ✅ Calendar events

---

## 📊 API Response Format

### Success (200)
```json
{
  "id": 1,
  "field": "value",
  "created_at": "2024-05-17T10:00:00Z"
}
```

### Paginated (200)
```json
{
  "count": 10,
  "results": [{...}, {...}]
}
```

### Error (400+)
```json
{
  "detail": "Error message here",
  "error": "error_code"
}
```

---

**Last Updated**: May 17, 2024  
**Status**: ✅ Production Ready  
**Version**: 1.0.0
