# Task Management Full Stack Application

## Project Description
A complete full stack task management application with a React TypeScript frontend and a Spring Boot backend. This project demonstrates professional full stack development skills, including JWT authentication, real-time updates, drag-and-drop task management, and responsive design.

## Features

### Backend (Spring Boot)
- JWT authentication with refresh tokens
- REST API for task CRUD operations
- WebSocket for real-time updates
- PostgreSQL database with Flyway migrations
- Spring Security with role-based access
- Comprehensive error handling
- API documentation with Swagger

### Frontend (React TypeScript)
- JWT authentication flow
- Drag-and-drop task management
- Real-time updates via WebSocket
- Responsive design with Tailwind CSS
- Form validation with React Hook Form
- State management with Context API
- Error boundaries and loading states
- Dark/light mode theme

## Technology Stack

### Backend
- Java 17, Spring Boot 3.x, Spring Security, Spring Data JPA
- PostgreSQL, Flyway, JWT, WebSocket
- Docker, Maven, JUnit, Mockito

### Frontend
- React 18, TypeScript, Vite
- Tailwind CSS, React Hook Form, React Query
- Axios, React Router, WebSocket API
- Docker, Vitest, Testing Library

## Quick Start

### Using Docker Compose
```bash
# Start all services
docker-compose up -d

# Frontend: http://localhost:3000
# Backend API: http://localhost:8080
# PostgreSQL: localhost:5432
```

### Manual Setup
```bash
# Backend
cd backend
mvn spring-boot:run

# Frontend
cd frontend
npm install
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - User logout

### Tasks
- `GET /api/tasks` - Get tasks with filtering
- `POST /api/tasks` - Create new task
- `GET /api/tasks/{id}` - Get task by ID
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `PUT /api/tasks/{id}/status` - Update task status

### WebSocket
- `ws://localhost:8080/ws` - WebSocket endpoint
- Topics: `/topic/tasks`, `/topic/notifications`

## Frontend Features

### Task Management
- Create, read, update, delete tasks
- Drag-and-drop between status columns
- Filter by status, priority, assignee
- Search tasks by title or description
- Due date reminders and notifications

### User Experience
- Real-time updates without page refresh
- Collaborative task assignment
- Keyboard shortcuts for common actions
- Responsive design for all devices
- Offline capability with local storage
- Progressive Web App features

## Security Features
- JWT authentication with refresh tokens
- Password encryption with BCrypt
- CORS configuration for frontend
- Rate limiting on authentication endpoints
- Input validation and sanitization
- SQL injection prevention
- XSS protection

## Deployment

### Backend
- Docker container with multi-stage build
- Environment-based configuration
- Health check endpoints
- Connection pooling with HikariCP
- Database migration on startup

### Frontend
- Static build optimized for production
- CDN for assets
- Environment variables for API URL
- Service worker for offline support
- Compression and minification

## Monitoring and Logging
- Application logs with correlation IDs
- Performance metrics with Micrometer
- Error tracking with Sentry (optional)
- Health check endpoints
- Database query logging in development


### Backend
- Unit tests with JUnit and Mockito
- Integration tests with Testcontainers
- Security tests for authentication
- API tests with RestAssured
- Database migration tests

### Frontend
- Component tests with Vitest
- Integration tests with Testing Library
- E2E tests with Cypress
- API mock tests with MSW
- Accessibility tests
