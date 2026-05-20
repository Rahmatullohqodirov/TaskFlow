# Backend Integration Guide

## Overview

The TaskFlow frontend is fully integrated with the Django REST API backend. All API calls are properly configured and type-safe.

## API Configuration

**Base URL:** `http://localhost:8000/api`

The frontend uses axios with JWT token-based authentication. Tokens are stored in HTTP-only cookies for security.

## Authentication Flow

### 1. Register (POST /api/auth/register/)

```bash
POST /api/auth/register/
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secure_password",
  "password2": "secure_password"
}

Response:
{
  "detail": "Successfully registered!",
  "username": "john_doe",
  "email": "john@example.com"
}
```

### 2. Login (POST /api/auth/login/)

```bash
POST /api/auth/login/
{
  "email": "john@example.com",
  "password": "secure_password"
}

Response:
{
  "access": "eyJhbGc...",
  "refresh": "eyJhbGc..."
}
```

Tokens are automatically stored in cookies with:
- `access_token`: Expires in 1 day
- `refresh_token`: Expires in 30 days

### 3. Token Refresh (POST /api/auth/refresh/)

Automatically handled by axios interceptors when access token expires.

### 4. Get User Profile (GET /api/users/me/)

```bash
GET /api/users/me/
Authorization: Bearer {access_token}

Response:
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "xp": 1500,
  "level": 5,
  "streak_days": 10,
  "daily_task_limit": 5,
  "bio": "Task master",
  "avatar": "https://...",
  "xp_to_next_level": 500,
  "level_progress_percent": 75,
  "tasks_today": 3,
  "can_create_today": true,
  "last_login_date": "2024-05-17T10:30:00Z",
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-05-17T10:30:00Z"
}
```

## API Endpoints

### Tasks

#### List Tasks (GET /api/tasks/)

```bash
GET /api/tasks/?status=DONE&priority=HIGH&ordering=-created_at
Authorization: Bearer {access_token}

Response:
[
  {
    "id": 1,
    "title": "Complete project",
    "description": "Finish the frontend",
    "priority": "HIGH",
    "status": "DONE",
    "completed": true,
    "due_date": "2024-05-20",
    "completed_at": "2024-05-17T14:30:00Z",
    "xp_earned": 100,
    "category": 2,
    "category_detail": {
      "id": 2,
      "name": "Work",
      "color": "#FF6B6B",
      "description": "Work-related tasks"
    },
    "is_overdue": false,
    "xp_reward": 100,
    "created_at": "2024-05-15T10:00:00Z",
    "updated_at": "2024-05-17T14:30:00Z"
  }
]
```

**Query Parameters:**
- `status`: `todo`, `IN_PROGRESS`, `DONE`
- `priority`: `LOW`, `MEDIUM`, `HIGH`
- `ordering`: `-created_at`, `due_date`, `priority`
- `search`: Search in title and description

#### Create Task (POST /api/tasks/)

```bash
POST /api/tasks/
Authorization: Bearer {access_token}

{
  "title": "New task",
  "description": "Task description",
  "priority": "MEDIUM",
  "status": "todo",
  "due_date": "2024-05-25",
  "category": 2
}

Response: (same as list)
```

**Valid Values:**
- `priority`: `LOW`, `MEDIUM`, `HIGH`
- `status`: `todo`, `IN_PROGRESS`, `DONE`

#### Update Task (PATCH /api/tasks/{id}/)

```bash
PATCH /api/tasks/1/
Authorization: Bearer {access_token}

{
  "status": "DONE",
  "priority": "HIGH"
}

Response: (same as list)
```

#### Delete Task (DELETE /api/tasks/{id}/)

```bash
DELETE /api/tasks/1/
Authorization: Bearer {access_token}
```

### Categories

#### List Categories (GET /api/categories/)

```bash
GET /api/categories/
Authorization: Bearer {access_token}

Response:
[
  {
    "id": 1,
    "name": "Personal",
    "color": "#3B82F6",
    "description": "Personal tasks",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-05-17T10:30:00Z"
  }
]
```

#### Create Category (POST /api/categories/)

```bash
POST /api/categories/
Authorization: Bearer {access_token}

{
  "name": "Shopping",
  "color": "#10B981",
  "description": "Shopping list items"
}

Response: (same as list)
```

### XP & Stats

#### Get XP History (GET /api/xp/history/)

```bash
GET /api/xp/history/
Authorization: Bearer {access_token}

Response:
[
  {
    "id": 1,
    "user": 1,
    "task": 5,
    "xp_points": 100,
    "action": "task_completed",
    "created_at": "2024-05-17T14:30:00Z",
    "updated_at": "2024-05-17T14:30:00Z"
  }
]
```

#### XP Calculator (GET /api/xp/calculator/)

Returns XP calculation formulas and rules.

### Daily Limits

#### Get Daily Limits (GET /api/limits/)

```bash
GET /api/limits/
Authorization: Bearer {access_token}

Response:
[
  {
    "id": 1,
    "user": 1,
    "date": "2024-05-17",
    "max_tasks": 5,
    "completed_count": 3,
    "created_at": "2024-05-17T00:00:00Z",
    "updated_at": "2024-05-17T14:30:00Z"
  }
]
```

### Calendar

#### Get Calendar Events (GET /api/celendar/)

```bash
GET /api/celendar/
Authorization: Bearer {access_token}

Response:
[
  {
    "id": 1,
    "task": 5,
    "task_title": "Complete project",
    "user": 1,
    "created_at": "2024-05-17T10:00:00Z",
    "updated_at": "2024-05-17T10:00:00Z"
  }
]
```

#### Create Calendar Event (POST /api/celendar/)

```bash
POST /api/celendar/
Authorization: Bearer {access_token}

{
  "task": 5
}

Response: (same as list)
```

### Leaderboard

#### Get Leaderboard (GET /api/users/leaderboard/)

```bash
GET /api/users/leaderboard/
Authorization: Bearer {access_token}

Response:
[
  {
    "rank": 1,
    "username": "john_doe",
    "xp": 5000,
    "level": 10,
    "streak": 30
  }
]
```

## Frontend Integration Details

### Auth Service (`lib/auth.ts`)

- Handles JWT authentication
- Manages token storage in cookies
- Auto-refreshes tokens on 401 responses
- Provides axios client with auth headers

### API Service (`lib/api.ts`)

- Type-safe API calls with TypeScript interfaces
- Handles DRF pagination (`results` array)
- Error handling with console logging
- All endpoints require authentication (except register/login)

### Components Using API

- **Dashboard Page**: Fetches tasks, categories, and user profile
- **Task Modal**: Creates and updates tasks
- **Task Card**: Manages individual task interactions
- **Stats Page**: Shows XP history and statistics
- **Categories Page**: Manages task categories
- **Calendar Page**: Displays calendar events
- **Leaderboard Page**: Shows top users
- **Settings Page**: Updates user profile

## Error Handling

All API calls include try-catch blocks with console logging:

```typescript
try {
  const data = await api.getTasks();
} catch (error) {
  console.error('[v0] Error fetching tasks:', error);
}
```

## Running the Project

### Prerequisites

1. Django backend running on `http://localhost:8000`
2. Database migrations applied
3. Static files collected

### Start Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Start Frontend

```bash
cd /vercel/share/v0-project
pnpm install
pnpm dev
```

Frontend will be available at `http://localhost:3000`

## CORS Configuration

Ensure your Django `CORS_ALLOWED_ORIGINS` includes:
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
```

## Authentication Headers

All API requests (except register/login) include:

```
Authorization: Bearer {access_token}
```

Tokens are stored in:
- `access_token`: Short-lived (1 day)
- `refresh_token`: Long-lived (30 days)

## Testing API Endpoints

Use the Swagger documentation:
```
http://localhost:8000/api/docs/
```

Or use curl:
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password"}'
```

## Troubleshooting

### 401 Unauthorized
- Token expired: Refresh automatically handled by axios interceptor
- Invalid credentials: Check email/password in login

### 403 Forbidden
- User doesn't have permission for this action
- Check user authentication status

### 404 Not Found
- Resource doesn't exist
- Check resource ID and URL spelling

### 500 Server Error
- Backend error occurred
- Check Django server logs for details

## Production Deployment

Before deploying:

1. Update `API_BASE` in `lib/api.ts` to production backend URL
2. Set `CORS_ALLOWED_ORIGINS` in Django settings
3. Configure HTTPS for secure token transmission
4. Use environment variables for API endpoints
5. Enable secure cookie settings (Secure, HttpOnly, SameSite)
