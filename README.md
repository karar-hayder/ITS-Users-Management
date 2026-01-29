# Users Management - Minimal Auth System

A simple and production-ready authentication system built with SvelteKit and SQLite.

## Features

- ✅ User Registration with email validation
- ✅ User Login with persistent sessions
- ✅ Account Management (update profile, change password)
- ✅ Account Deletion
- ✅ Password Hashing with bcryptjs
- ✅ SQLite Database with WAL mode
- ✅ Protected Routes with Server-side Sessions
- ✅ Responsive UI with Tailwind CSS
- ✅ TypeScript Support

## Tech Stack

- **Frontend**: Svelte 5 with Runes
- **Backend**: SvelteKit
- **Database**: SQLite (better-sqlite3)
- **Styling**: Tailwind CSS
- **Authentication**: bcryptjs for password hashing
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended)

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm run dev
```

Visit `http://localhost:5173` to see the app.

### Build

```bash
pnpm run build
```

### Preview Production

```bash
pnpm run preview
```

## Project Structure

```
src/
├── lib/
│   └── server/
│       ├── auth.ts           # Login, register, password utilities
│       ├── db.ts             # SQLite database operations
│       └── sessions.ts       # Session management
├── routes/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/        # POST /api/auth/login
│   │   │   ├── register/     # POST /api/auth/register
│   │   │   └── logout/       # POST /api/auth/logout
│   │   └── account/
│   │       ├── update/       # POST /api/account/update
│   │       └── delete/       # POST /api/account/delete
│   ├── login/                # Login page
│   ├── register/             # Register page
│   ├── account/              # Account settings page
│   ├── logout/               # Logout endpoint
│   └── +page.svelte          # Home page
├── hooks.server.ts           # Server hooks for session management
├── app.d.ts                  # TypeScript definitions
└── app.html                  # HTML template
```

## Database

Uses SQLite stored at `.data/app.db` with the following schema:

```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  password TEXT NOT NULL,
  createdAt TEXT NOT NULL
)
```

## Authentication Flow

### Registration

1. User submits email, name, password
2. Validation checks (email format, password length)
3. Password is hashed with bcryptjs
4. User is stored in SQLite
5. Session is created and stored in memory
6. Session cookie is set with 7-day expiry

### Login

1. User provides email and password
2. Email lookup in database
3. Password verification with bcryptjs
4. Session created on success
5. User redirected to home

### Session Management

- Sessions stored in-memory (Map)
- 7-day expiry per session
- Automatic cleanup of expired sessions
- httpOnly cookies for security
- User data reconstructed per request

## API Endpoints

### POST `/api/auth/register`

Register a new user.

```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### POST `/api/auth/login`

Login with credentials.

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### POST `/api/auth/logout`

Logout the current user.

### POST `/api/account/update`

Update profile or password (requires authentication).

```json
{
  "name": "Jane Doe",
  "currentPassword": "password123",
  "newPassword": "newpassword123"
}
```

### POST `/api/account/delete`

Delete user account (requires authentication).

## Pages

| Route     | Description              | Auth Required |
|-----------|--------------------------|---------------|
| `/`       | Home / Dashboard         | No            |
| `/login`  | Login form               | No            |
| `/register` | Registration form        | No            |
| `/account`| Account settings         | Yes           |
| `/logout` | Logout endpoint          | Yes           |

## Security Notes

- ✅ Passwords hashed with bcryptjs (10 salt rounds)
- ✅ Session cookies are httpOnly
- ✅ CSRF protection via SvelteKit
- ✅ SQLite with WAL mode for data integrity

## Scripts

```bash
pnpm run dev          # Start dev server
pnpm run build        # Build for production
pnpm run preview      # Preview production build
pnpm run check        # Type check
pnpm run lint         # Lint code
pnpm run format       # Format code
```

## License

MIT
