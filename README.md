# Fullstack Monorepo

A modern full-stack monorepo scaffold with **Next.js 14**, **Express/TypeScript**, **PostgreSQL**, **Prisma**, and **TurboRepo**.

## 🚀 Features

- **Next.js 14** with App Router
- **Express/TypeScript** API server
- **PostgreSQL** with Prisma ORM
- **TurboRepo** for efficient monorepo management
- **Shared packages** for types and utilities
- **Docker Compose** for database setup
- **ESLint** and **Prettier** configuration
- **Jest** for testing
- **Environment configuration** with examples

## 📋 Prerequisites

- **Node.js** 18+ 
- **pnpm** 8+ (recommended) or npm/yarn
- **Docker** and **Docker Compose**

## 🛠️ Installation

1. **Clone and setup:**
   ```bash
   # Install dependencies
   pnpm install
   
   # or with npm
   npm install
   
   # or with yarn  
   yarn install
   ```

2. **Environment setup:**
   ```bash
   # Copy environment file
   cp .env.example .env
   
   # Edit .env with your configuration
   nano .env
   ```

3. **Database setup:**
   ```bash
   # Start PostgreSQL and Redis with Docker
   pnpm docker:up
   
   # Generate Prisma client
   pnpm db:generate
   
   # Run database migrations
   pnpm db:migrate
   
   # Seed the database with sample data
   pnpm db:seed
   ```

## 🏃‍♂️ Running the Application

### Development Mode

```bash
# Start both frontend and backend concurrently
pnpm dev
```

This will start:
- **Frontend**: http://localhost:3000 (Next.js app)
- **Backend**: http://localhost:3001 (Express API)
- **API Health**: http://localhost:3001/health

### Individual Services

```bash
# Start only the web application
pnpm --filter @fullstack-monorepo/web dev

# Start only the API
pnpm --filter @fullstack-monorepo/api dev

# Start only the shared package in watch mode
pnpm --filter @fullstack-monorepo/shared dev
```

### Production Build

```bash
# Build all applications
pnpm build

# Start production servers
pnpm --filter @fullstack-monorepo/api start
pnpm --filter @fullstack-monorepo/web start
```

## 🗄️ Database Management

```bash
# Generate Prisma client
pnpm db:generate

# Create and apply migrations
pnpm db:migrate

# Reset and reseed database
pnpm db:migrate reset
pnpm db:seed

# Open Prisma Studio (database GUI)
pnpm db:studio

# View database logs
pnpm docker:logs postgres
```

## 🔧 Development Tools

### Code Quality

```bash
# Run ESLint
pnpm lint

# Run type checking
pnpm type-check

# Run tests
pnpm test
```

### Docker Management

```bash
# Start services
pnpm docker:up

# Stop services
pnpm docker:down

# View logs
pnpm docker:logs

# View specific service logs
docker-compose logs -f postgres
```

## 📁 Project Structure

```
/
├── apps/
│   ├── web/              # Next.js 14 frontend
│   │   ├── app/          # App Router pages
│   │   ├── components/   # React components
│   │   ├── lib/          # Utilities
│   │   ├── prisma/       # Database schema
│   │   └── package.json
│   └── api/              # Express backend
│       ├── src/
│       │   ├── routes/   # API routes
│       │   ├── middleware/ # Express middleware
│       │   └── index.ts  # Server entry point
│       └── package.json
├── packages/
│   └── shared/           # Shared types and utilities
│       ├── src/
│       │   ├── types.ts  # Shared TypeScript types
│       │   └── utils.ts  # Shared utilities
│       ├── prisma/       # Database schema & seeds
│       └── package.json
├── .env.example          # Environment variables template
├── docker-compose.yml    # Database services
├── turbo.json           # Turbo configuration
└── pnpm-workspace.yaml  # PNPM workspace config
```

## 🌐 API Endpoints

### Health Check
- **GET** `/health` - API health status

### Users
- **GET** `/users` - Get all users
- **GET** `/users/:id` - Get user by ID
- **POST** `/users` - Create new user
- **PUT** `/users/:id` - Update user
- **DELETE** `/users/:id` - Delete user

### Example Requests

```bash
# Health check
curl http://localhost:3001/health

# Get all users
curl http://localhost:3001/users

# Create user
curl -X POST http://localhost:3001/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'
```

## 🏗️ Adding New Features

### 1. Create new shared types in `packages/shared/src/types.ts`

### 2. Add new API routes in `apps/api/src/routes/`

### 3. Add new pages in `apps/web/app/`

### 4. Update database schema in `packages/shared/prisma/schema.prisma`

### 5. Create migrations:
```bash
pnpm db:migrate
```

## 🔒 Environment Variables

### Required
- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - API server port (default: 3001)
- `WEB_URL` - Frontend URL for CORS

### Optional
- `NODE_ENV` - Environment mode
- `JWT_SECRET` - JWT signing secret
- `REDIS_URL` - Redis connection for caching
- `OPENAI_API_KEY` - OpenAI API key for LLM features
- `OAUTH_*` - OAuth configuration

## 🚨 Troubleshooting

### Port already in use
```bash
# Kill process on port 3000 or 3001
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9
```

### Database connection issues
```bash
# Restart PostgreSQL container
pnpm docker:down
pnpm docker:up

# Check PostgreSQL logs
docker-compose logs postgres
```

### Clean installation
```bash
# Clean all dependencies and rebuild
pnpm clean
rm -rf node_modules
rm -rf apps/*/node_modules
rm -rf packages/*/node_modules
pnpm install
```

## 📚 Technologies Used

- **Framework**: Next.js 14, Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Package Manager**: PNPM
- **Build Tool**: Turbo
- **Linting**: ESLint
- **Formatting**: Prettier
- **Testing**: Jest
- **Containerization**: Docker & Docker Compose

## 🤝 Contributing

1. Create feature branches from `main`
2. Follow the existing code style and patterns
3. Run `pnpm lint` and `pnpm type-check` before committing
4. Write tests for new features
5. Update documentation as needed

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

**Happy coding!** 🚀