# Decision Data APIs

A REST API for managing decision sessions, chat messages, and outcome logs built with Express, TypeScript, and Prisma.

## Features

- **User Management**: Create and manage users
- **Decision Sessions**: Create decision sessions from form inputs with title, description, and context
- **Chat Messages**: Post and retrieve chat messages with support for user, assistant, and system senders
- **Outcome Logs**: Log outcomes tied to decision sessions
- **Full TypeScript Support**: Shared types for frontend consumption
- **Validation**: Request validation using express-validator
- **API Documentation**: Swagger/OpenAPI documentation
- **Database**: SQLite with Prisma ORM
- **Testing**: Integration tests with Jest and Supertest

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **ORM**: Prisma
- **Database**: SQLite (easily switchable to PostgreSQL/MySQL)
- **Validation**: express-validator
- **Documentation**: Swagger (swagger-jsdoc, swagger-ui-express)
- **Testing**: Jest, Supertest

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd decision-data-api
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` file if needed (default uses SQLite):
```
DATABASE_URL="file:./dev.db"
PORT=3000
NODE_ENV=development
```

4. Run database migrations and seed data:
```bash
npm run db:setup
```

This will:
- Create the database schema
- Generate Prisma client
- Seed demo data

### Running the Application

#### Development mode with hot reload:
```bash
npm run dev
```

#### Production mode:
```bash
npm run build
npm start
```

The API will be available at `http://localhost:3000`

### API Documentation

Once the server is running, access the Swagger documentation at:
```
http://localhost:3000/api-docs
```

## API Endpoints

### Users

- `POST /api/users` - Create a new user
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Decision Sessions

- `POST /api/decision-sessions` - Create a new decision session
- `GET /api/decision-sessions` - Get all decision sessions
- `GET /api/decision-sessions/:id` - Get decision session by ID (includes messages and outcome logs)
- `PUT /api/decision-sessions/:id` - Update decision session
- `DELETE /api/decision-sessions/:id` - Delete decision session
- `GET /api/decision-sessions/user/:userId` - Get sessions by user ID
- `GET /api/decision-sessions/status/:status` - Get sessions by status (active, completed, archived)

### Messages (Chat)

- `POST /api/messages` - Create a new message
- `GET /api/messages/:id` - Get message by ID
- `GET /api/messages/session/:sessionId` - Get all messages for a session
- `DELETE /api/messages/:id` - Delete message

### Outcome Logs

- `POST /api/outcome-logs` - Create a new outcome log
- `GET /api/outcome-logs/:id` - Get outcome log by ID
- `GET /api/outcome-logs/session/:sessionId` - Get all outcome logs for a session
- `DELETE /api/outcome-logs/:id` - Delete outcome log

## Request/Response Examples

### Create a Decision Session

**Request:**
```bash
POST /api/decision-sessions
Content-Type: application/json

{
  "title": "Choose tech stack for new project",
  "description": "Evaluating different technology options",
  "context": "Team size: 5 developers, Timeline: 6 months",
  "userId": "uuid-here"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "session-uuid",
    "title": "Choose tech stack for new project",
    "description": "Evaluating different technology options",
    "context": "Team size: 5 developers, Timeline: 6 months",
    "status": "active",
    "userId": "uuid-here",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Post a Chat Message

**Request:**
```bash
POST /api/messages
Content-Type: application/json

{
  "content": "What are the pros and cons of using TypeScript?",
  "sender": "user",
  "decisionSessionId": "session-uuid",
  "userId": "user-uuid"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "message-uuid",
    "content": "What are the pros and cons of using TypeScript?",
    "sender": "user",
    "timestamp": "2024-01-01T00:00:00.000Z",
    "decisionSessionId": "session-uuid",
    "userId": "user-uuid"
  }
}
```

### Retrieve Session History

**Request:**
```bash
GET /api/decision-sessions/{sessionId}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "session-uuid",
    "title": "Choose tech stack for new project",
    "description": "Evaluating different technology options",
    "context": "Team size: 5 developers, Timeline: 6 months",
    "status": "active",
    "userId": "user-uuid",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z",
    "messages": [
      {
        "id": "message-uuid-1",
        "content": "What are the pros and cons of using TypeScript?",
        "sender": "user",
        "timestamp": "2024-01-01T00:00:00.000Z",
        "decisionSessionId": "session-uuid",
        "userId": "user-uuid"
      },
      {
        "id": "message-uuid-2",
        "content": "TypeScript offers strong typing, better IDE support...",
        "sender": "assistant",
        "timestamp": "2024-01-01T00:00:01.000Z",
        "decisionSessionId": "session-uuid",
        "userId": "user-uuid"
      }
    ],
    "outcomeLogs": []
  }
}
```

### Log an Outcome

**Request:**
```bash
POST /api/outcome-logs
Content-Type: application/json

{
  "outcome": "Decided to use TypeScript with React",
  "notes": "Team has experience with both technologies",
  "decisionSessionId": "session-uuid",
  "userId": "user-uuid"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "outcome-uuid",
    "outcome": "Decided to use TypeScript with React",
    "notes": "Team has experience with both technologies",
    "timestamp": "2024-01-01T00:00:00.000Z",
    "decisionSessionId": "session-uuid",
    "userId": "user-uuid"
  }
}
```

## Database Schema

### User
- `id` (UUID, Primary Key)
- `email` (String, Unique)
- `name` (String)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### DecisionSession
- `id` (UUID, Primary Key)
- `title` (String)
- `description` (String, Optional)
- `context` (String, Optional)
- `status` (String: active, completed, archived)
- `userId` (UUID, Foreign Key)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### Message
- `id` (UUID, Primary Key)
- `content` (String)
- `sender` (String: user, assistant, system)
- `timestamp` (DateTime)
- `decisionSessionId` (UUID, Foreign Key)
- `userId` (UUID, Foreign Key)

### OutcomeLog
- `id` (UUID, Primary Key)
- `outcome` (String)
- `notes` (String, Optional)
- `timestamp` (DateTime)
- `decisionSessionId` (UUID, Foreign Key)
- `userId` (UUID, Foreign Key)

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests with coverage
- `npm run test:watch` - Run tests in watch mode
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)
- `npm run prisma:seed` - Seed the database with demo data
- `npm run db:setup` - Run migrations and seed data

## Testing

Run the integration tests:

```bash
npm test
```

The tests cover:
- Creating, reading, updating, and deleting users
- Creating and managing decision sessions
- Posting and retrieving chat messages
- Logging and retrieving outcomes
- Input validation
- Error handling

## TypeScript Types

All TypeScript types are exported from `src/types/index.ts` and can be used in frontend applications:

```typescript
import type {
  UserDTO,
  DecisionSessionDTO,
  MessageDTO,
  OutcomeLogDTO,
  CreateDecisionSessionDTO,
  CreateMessageDTO,
  CreateOutcomeLogDTO,
} from './types';
```

## Prisma Commands

### Create a new migration:
```bash
npx prisma migrate dev --name migration_name
```

### Apply migrations in production:
```bash
npx prisma migrate deploy
```

### Reset database:
```bash
npx prisma migrate reset
```

### Open Prisma Studio (Database GUI):
```bash
npm run prisma:studio
```

## Project Structure

```
.
├── prisma/
│   ├── migrations/         # Database migrations
│   ├── schema.prisma       # Database schema
│   └── seed.ts            # Seed data script
├── src/
│   ├── __tests__/         # Integration tests
│   ├── config/            # Configuration files
│   │   ├── database.ts    # Prisma client
│   │   └── swagger.ts     # Swagger configuration
│   ├── controllers/       # Request handlers
│   ├── middleware/        # Express middleware
│   │   ├── error-handler.ts
│   │   └── validation.ts
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── types/             # TypeScript types/DTOs
│   ├── app.ts            # Express app setup
│   └── server.ts         # Server entry point
├── .env                   # Environment variables
├── .gitignore
├── jest.config.js         # Jest configuration
├── package.json
├── README.md
└── tsconfig.json          # TypeScript configuration
```

## Error Handling

The API uses consistent error responses:

```json
{
  "success": false,
  "error": "Error message here"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `409` - Conflict (duplicate entry)
- `500` - Internal Server Error

## Validation

All inputs are validated using express-validator. Validation errors return a 400 status code with details:

```json
{
  "success": false,
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

## License

MIT
