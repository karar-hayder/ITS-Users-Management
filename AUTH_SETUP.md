# Users Management - Simple Svelte Auth App

A minimal, production-ready authentication and user account management system built with SvelteKit.

## Features

- ✅ User Registration with email validation
- ✅ User Login with session management
- ✅ Account Management (update profile, change password)
- ✅ Account Deletion
- ✅ Password Hashing with bcryptjs
- ✅ Protected Routes
- ✅ Server-side Session Management
- ✅ Responsive UI with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
pnpm run build
```

### Preview Production Build

```bash
pnpm run preview
```

## Project Structure

```
src/
├── lib/
│   └── server/
│       ├── auth.ts           # Authentication utilities (login, register)
│       ├── db.ts             # Database operations (file-based JSON)
│       └── sessions.ts       # Session type definitions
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
└── app.d.ts                  # TypeScript type definitions
```

## Authentication Flow

### Registration

1. User fills registration form with email, name, and password
2. Password is hashed using bcryptjs
3. User is stored in `.data/users.json`
4. Session is created and stored in memory
5. Session cookie is set (httpOnly, 7 days expiry)

### Login

1. User provides email and password
2. Email is looked up in database
3. Password is verified using bcryptjs
4. Session is created on success
5. User is redirected to home page

### Session Management

- Sessions are stored in-memory (Map)
- Each session has a 7-day expiry
- Expired sessions are automatically cleaned up
- Session ID is stored in an httpOnly cookie
- User data is reconstructed on each request from the session ID

## Database

The app uses a file-based JSON database stored in `.data/users.json`. For production, you should replace this with a proper database like PostgreSQL, MongoDB, etc.

### User Schema

```typescript
interface User {
	id: string;
	email: string;
	name: string;
	password: string; // bcrypt hash
	createdAt: string; // ISO timestamp
}
```

## API Endpoints

### Authentication

#### POST `/api/auth/register`

Register a new user.

**Request Body:**

```json
{
	"email": "user@example.com",
	"name": "John Doe",
	"password": "password123",
	"confirmPassword": "password123"
}
```

**Response:** User object (without password)

#### POST `/api/auth/login`

Login with email and password.

**Request Body:**

```json
{
	"email": "user@example.com",
	"password": "password123"
}
```

**Response:** User object (without password)

#### POST `/api/auth/logout`

Logout the current user.

**Response:** `{ success: true }`

### Account Management

#### POST `/api/account/update`

Update user profile or password. Requires authentication.

**Request Body:**

```json
{
	"name": "Jane Doe",
	"currentPassword": "password123",
	"newPassword": "newpassword123"
}
```

**Response:** Updated user object

#### POST `/api/account/delete`

Delete the user account. Requires authentication.

**Response:** `{ success: true }`

## Pages

### `/` - Home

- Welcome page for logged-out users
- Dashboard for logged-in users

### `/login`

- Login form
- Link to registration page
- Error handling for invalid credentials

### `/register`

- Registration form
- Email validation
- Password confirmation
- Link to login page

### `/account`

- Update profile name
- Change password
- Delete account
- Protected route (requires login)

## Security Considerations

- ✅ Passwords are hashed with bcryptjs (10 salt rounds)
- ✅ Session cookies are httpOnly
- ✅ CSRF protection via SvelteKit
- ⚠️ For production: Use HTTPS, secure database, rate limiting
- ⚠️ Session storage is in-memory; use Redis/database for production
- ⚠️ Add email verification for production

## Customization

### Styling

The app uses Tailwind CSS. Modify the classes in `.svelte` files to change the styling.

### Database

Replace the file-based DB in `src/lib/server/db.ts` with your preferred database:

- PostgreSQL
- MongoDB
- Firebase
- Supabase

### Session Storage

Replace in-memory session storage in `src/hooks.server.ts` with:

- Redis
- Database
- Session middleware (e.g., iron-session)

## Troubleshooting

### Port already in use

```bash
pnpm run dev -- --port 3000
```

### Clear session storage

Sessions are stored in-memory, so they'll be cleared on server restart.

### Database issues

Check that the `.data` directory exists and is writable.

## Next Steps

For production deployment:

1. **Switch to a proper database** (PostgreSQL, MongoDB, etc.)
2. **Implement email verification**
3. **Add password reset functionality**
4. **Set up HTTPS**
5. **Add rate limiting** to auth endpoints
6. **Implement refresh token rotation**
7. **Add 2FA (Two-Factor Authentication)**
8. **Set up logging and monitoring**

## License

MIT
