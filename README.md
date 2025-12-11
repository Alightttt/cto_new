# Authentication System

A comprehensive authentication system built with Next.js, NextAuth.js, Prisma, and Express.js supporting multiple authentication providers including Google, GitHub, Email, and anonymous guest sessions.

## Features

- 🔐 **Multiple Authentication Providers**
  - Google OAuth
  - GitHub OAuth
  - Email magic link login
  - Anonymous guest sessions

- 🗄️ **Database Integration**
  - Prisma ORM with SQLite (easily switchable to PostgreSQL)
  - User preferences stored as JSON
  - Session management

- 🌐 **Full-Stack Architecture**
  - Next.js frontend with App Router
  - Express.js API server
  - Shared authentication middleware

- 🧪 **Testing Coverage**
  - Unit tests for authentication functions
  - Component testing with Jest and Testing Library

- 🎨 **Modern UI**
  - Responsive design with Tailwind CSS
  - Loading states and error handling
  - User-friendly authentication flows

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Express.js, Node.js, TypeScript
- **Database**: Prisma ORM, SQLite (configurable)
- **Authentication**: NextAuth.js, JWT
- **Testing**: Jest, Testing Library
- **Development**: TypeScript, concurrently, tsx

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Set up environment variables:

```bash
cp .env.example .env
```

Update the `.env` file with your actual configuration values. For local development, the defaults in `.env` should work with SQLite.

3. Initialize the database:

```bash
npm run db:push
npm run db:generate
```

4. Start the development servers:

```bash
npm run dev
```

This starts both the Next.js frontend (http://localhost:3000) and Express API server (http://localhost:3001).

## Configuration

### OAuth Providers

#### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
6. Update `.env` with `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`

#### GitHub OAuth
1. Go to GitHub Settings > Developer settings > OAuth Apps
2. Create a new OAuth App
3. Set Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4. Update `.env` with `GITHUB_ID` and `GITHUB_SECRET`

#### Email Provider
For email magic links, configure SMTP settings in `.env`. For development, you can use services like:
- [Ethereal Email](https://ethereal.email/) (recommended for testing)
- [Mailgun](https://www.mailgun.com/)
- [SendGrid](https://sendgrid.com/)

### Database Configuration

The project uses SQLite by default for easy local development. To switch to PostgreSQL:

1. Update `DATABASE_URL` in `.env`:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/authapp?schema=public"
```

2. Update `datasource db` in `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

3. Run database migrations:
```bash
npm run db:push
```

## API Endpoints

### Next.js API Routes
- `POST /api/auth/create-guest` - Create a guest user session
- `GET /api/users/preferences` - Get user profile
- `PUT /api/users/preferences` - Update user preferences

### Express API Routes
- `GET /api/users/profile` - Get current user profile (authenticated)
- `PUT /api/users/preferences` - Update user preferences (authenticated)
- `GET /api/users/sessions` - Get user sessions (authenticated)
- `POST /api/users/logout` - Logout user
- `GET /api/public` - Public endpoint (optional authentication)

## Architecture

### Authentication Flow

1. **NextAuth Users** (Google, GitHub, Email)
   - Users authenticate through NextAuth.js
   - Sessions stored in database via Prisma adapter
   - JWT tokens managed automatically by NextAuth

2. **Guest Users**
   - Users can continue without authentication
   - Guest accounts created with random IDs
   - JWT tokens issued for guest sessions
   - Preferences stored temporarily

### Middleware

- **Next.js Middleware**: Handles authentication for Next.js API routes
- **Express Middleware**: Provides authentication for Express API routes
- **Shared Logic**: Common authentication validation functions

### Database Schema

#### User Model
- `id`: Unique identifier
- `name`: User's display name
- `email`: Email address (unique for authenticated users)
- `auth_provider`: Authentication provider used
- `preferences`: JSON object for user preferences
- `createdAt`/`updatedAt`: Timestamps

#### Additional Models
- **Account**: OAuth account information
- **Session**: NextAuth session data
- **VerificationToken**: Email verification tokens

## Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Structure
- `__tests__/auth/`: Authentication logic tests
- `__tests__/components/`: React component tests
- `__tests__/api/`: API endpoint tests

## Deployment

### Environment Variables

Ensure all required environment variables are set in production:

- `DATABASE_URL`: Production database connection string
- `NEXTAUTH_SECRET`: Secure random string for JWT encryption
- `NEXTAUTH_URL`: Your production domain
- OAuth provider credentials
- SMTP configuration for email

### Database Migration

For production deployments:

1. Set up your production database
2. Update `DATABASE_URL` environment variable
3. Run migrations:
```bash
npx prisma migrate deploy
```

### Build Process

```bash
# Build the Next.js application
npm run build

# Start production server
npm start
```

## Security Considerations

- ✅ Secure JWT token handling
- ✅ Session validation and expiration
- ✅ SQL injection prevention via Prisma
- ✅ CORS configuration
- ✅ Environment variable protection
- ✅ Input validation and sanitization

⚠️ **Important**: 
- Use strong, unique `NEXTAUTH_SECRET` in production
- Implement proper OAuth redirect URI validation
- Use HTTPS in production
- Regularly rotate API keys and secrets

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make changes and add tests
4. Run the test suite: `npm test`
5. Commit changes: `git commit -am 'Add new feature'`
6. Push to branch: `git push origin feature/new-feature`
7. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For issues and questions:
1. Check existing GitHub issues
2. Create a new issue with detailed information
3. Include error logs and reproduction steps

## Roadmap

- [ ] Add refresh token rotation
- [ ] Implement user roles and permissions
- [ ] Add social login integration testing
- [ ] Implement rate limiting
- [ ] Add audit logging
- [ ] Support for multi-factor authentication (MFA)
- [ ] GraphQL API option
- [ ] Docker containerization