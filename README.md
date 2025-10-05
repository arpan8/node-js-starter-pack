# Hapi.js Server with Prisma and PostgreSQL (TypeScript)

A Node.js REST API server built with Hapi.js framework, Prisma ORM, and PostgreSQL database, written in TypeScript. This project follows the Single Responsibility Principle with separate layers for routes, controllers, and services.

## Features

- **Framework**: Hapi.js v21
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Architecture**: Layered architecture (Routes → Controllers → Services)
- **Modules**: User and Task management
- **Design Pattern**: Service classes with single responsibility
- **API Documentation**: Swagger/OpenAPI with Hapi-Swagger
- **Request Logging**: Comprehensive API logging with timing, method, errors, and response size
- **Testing**: Unit tests with Jest and TypeScript integration, including mocks and coverage reporting

## Project Structure

```
├── coverage/                   # Test coverage reports
├── prisma/
│   └── schema.prisma          # Prisma schema with User and Task models
├── dist/                       # Compiled TypeScript output
├── src/
│   ├── config/
│   │   └── database.ts         # Prisma client configuration
│   ├── controllers/
│   │   ├── user.controller.ts  # User controller
│   │   └── task.controller.ts  # Task controller
│   ├── services/
│   │   ├── user.service.ts     # User service class
│   │   └── task.service.ts     # Task service class
│   ├── routes/
│   │   ├── user.routes.ts      # User routes
│   │   └── task.routes.ts      # Task routes
│   ├── tests/
│   │   ├── __mocks__/
│   │   │   ├── prisma.mock.ts # Prisma client mock
│   │   │   ├── task.mock.ts    # Task mock data
│   │   │   └── user.mock.ts    # User mock data
│   │   ├── services/
│   │   │   ├── user.service.test.ts # User service unit tests
│   │   │   └── task.service.test.ts # Task service unit tests
│   │   └── setup/
│   │       └── jest.setup.ts   # Jest setup file
│   └── server.ts               # Main server file
├── jest.config.ts              # Jest configuration
├── tsconfig.json               # TypeScript configuration
├── .env                        # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites

- Node.js (v20 or higher)
- PostgreSQL database
- npm or yarn

## Installation

1. **Clone or navigate to the project directory**

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Update the `.env` file with your PostgreSQL credentials:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/database_name?schema=public"
PORT=7000
```

4. **Generate Prisma Client**
```bash
npm run prisma:generate
```

5. **Run database migrations**
```bash
npm run prisma:migrate
```
This will create the User and Task tables in your PostgreSQL database.

## TypeScript Development

This project is written in TypeScript for better type safety and developer experience. The development workflow includes:

- **Development**: Use `npm run dev` which runs the server with tsx watch for auto-reloading
- **Production**: Use `npm run build` to compile TypeScript to JavaScript in the `dist/` folder, then `npm start`
- **Type Checking**: TypeScript compilation ensures type safety throughout the codebase

## Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start at `http://localhost:7000`

## API Documentation (Swagger)

The API includes comprehensive Swagger/OpenAPI documentation that is automatically generated. Once the server is running:

- **Documentation URL**: `http://localhost:7000/documentation`
- **Interactive API Testing**: Try out all endpoints directly from the documentation
- **JSON Schema**: View OpenAPI spec at `http://localhost:7000/swagger.json`

The documentation includes:
- Endpoint descriptions and tags
- Request/response schemas
- Authentication requirements (when applicable)
- Example requests and responses

## Request Logging

The server includes comprehensive request/response logging with:

### Log Features
- **Method & Path**: HTTP method and endpoint path
- **Timing**: Request duration in milliseconds/seconds
- **Status Codes**: Color-coded HTTP status codes
- **Response Size**: Size of response payload in bytes
- **IP Address**: Client IP address
- **User Agent**: Browser/client identification
- **Error Details**: Detailed error information for failed requests

### Log Output Example
```
[REQUEST]  2025-01-20T10:30:45.123Z GET /api/users - 127.0.0.1
[RESPONSE] 2025-01-20T10:30:45.145Z GET /api/users 200 - 45ms (1254 bytes)

[REQUEST]  2025-01-20T10:30:46.234Z POST /api/tasks - 127.0.0.1
[RESPONSE] 2025-01-20T10:30:46.289Z POST /api/tasks 201 - 55ms (89 bytes)
```

### Status Code Colors
- 🟢 **Green**: 2xx (Success)
- 🟡 **Yellow**: 4xx (Client Error)
- 🔴 **Red**: 5xx (Server Error)

## Testing

The project includes comprehensive unit testing with Jest and TypeScript integration. Tests are organized under `src/tests/` and cover the service layer with mocked dependencies.

### Testing Features
- **Framework**: Jest with TypeScript support
- **Mocking**: Prisma client and service dependencies are mocked using jest-mock-extended
- **Coverage Reporting**: Generates coverage reports in the `coverage/` directory
- **CI Integration**: Includes scripts for continuous integration

### Test Structure
- **`src/tests/services/`**: Unit tests for service classes
- **`src/tests/__mocks__/`**: Mock data and custom mocks (Prisma, User, Task)
- **`src/tests/setup/`**: Jest setup file for global configuration

### Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run tests for CI (with coverage, single thread)
npm run test:ci

# Run tests without coverage (faster for development)
npm run test:fast
```

### Coverage Reports

After running `npm run test:coverage`, view the HTML coverage reports by opening `coverage/lcov-report/index.html` in your browser. The reports show coverage for statements, branches, functions, and lines.

## API Endpoints

### Health Check
- `GET /` - Server health check

### User Endpoints
- `POST /api/users` - Create a new user
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Task Endpoints
- `POST /api/tasks` - Create a new task
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/{id}` - Get task by ID
- `GET /api/users/{userId}/tasks` - Get all tasks for a specific user
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

## Example API Requests

### Create User
```bash
curl -X POST http://localhost:7000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "name": "John Doe"
  }'
```

### Create Task
```bash
curl -X POST http://localhost:7000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project",
    "description": "Finish the Hapi.js project",
    "userId": 1,
    "completed": false
  }'
```

### Get All Users
```bash
curl http://localhost:7000/api/users
```

### Get User Tasks
```bash
curl http://localhost:7000/api/users/1/tasks
```

## Database Schema

### User Model
- `id`: Integer (Primary Key, Auto-increment)
- `email`: String (Unique)
- `name`: String
- `createdAt`: DateTime
- `updatedAt`: DateTime
- `tasks`: Relation to Task[]

### Task Model
- `id`: Integer (Primary Key, Auto-increment)
- `title`: String
- `description`: String (Optional)
- `completed`: Boolean (Default: false)
- `userId`: Integer (Foreign Key)
- `user`: Relation to User
- `createdAt`: DateTime
- `updatedAt`: DateTime

## Architecture

The project follows a layered architecture with clear separation of concerns:

1. **Routes Layer**: Defines API endpoints and maps them to controller methods
2. **Controllers Layer**: Handles HTTP requests/responses and delegates business logic to services
3. **Services Layer**: Contains business logic implemented as classes following Single Responsibility Principle
4. **Database Layer**: Prisma ORM handles database operations

## Additional Prisma Commands

- **Open Prisma Studio** (Database GUI):
```bash
npm run prisma:studio
```

- **Reset Database**:
```bash
npx prisma migrate reset
```

