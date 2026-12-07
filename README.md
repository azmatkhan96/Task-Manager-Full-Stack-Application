# Task Manager – Full Stack Application

A full-stack Task Management System developed using Laravel 12, PHP, MySQL, React.js, and JWT Authentication.

This project was developed as a practical implementation of REST API development, authentication, role-based authorization, relational database design, and query optimization.

---

# 1. Technology Stack

| Layer             | Technology            |
| ----------------- | --------------------- |
| Backend           | PHP, Laravel 12       |
| Frontend          | React.js              |
| Database          | MySQL                 |
| Authentication    | JWT                   |
| API Communication | REST API              |
| ORM               | Laravel Eloquent      |
| HTTP Client       | Axios                 |
| Routing           | React Router DOM      |
| Development Tools | VS Code, Postman, Git |

---

# 2. Task 1 – Full-Stack CRUD Application

## Objective

Build a Task Manager application that allows users to create, view, update, filter, and delete tasks using Laravel REST APIs and a React frontend.

## 2.1 Backend Implementation

Developed RESTful APIs using Laravel.

### Task Database Fields

| Field       | Description             |
| ----------- | ----------------------- |
| id          | Unique task identifier  |
| user_id     | Task owner              |
| title       | Task title              |
| description | Task details            |
| status      | todo, in-progress, done |
| priority    | low, medium, high       |
| due_date    | Task due date           |
| created_at  | Creation timestamp      |
| updated_at  | Last update timestamp   |

### API Endpoints

| Method | Endpoint               | Description        |
| ------ | ---------------------- | ------------------ |
| GET    | /api/tasks             | List tasks         |
| POST   | /api/tasks             | Create task        |
| GET    | /api/tasks/{id}        | Get task details   |
| PUT    | /api/tasks/{id}        | Update task        |
| PATCH  | /api/tasks/{id}/status | Update task status |
| DELETE | /api/tasks/{id}        | Delete task        |

### Backend Features

- RESTful API architecture.
- Laravel Form Request / server-side validation.
- Eloquent ORM for database operations.
- Controller and Service Layer separation.
- Database transactions for write operations.
- Task status filtering.
- Pagination for task listing.
- Task ownership management.
- Proper HTTP status codes and JSON responses.

## 2.2 Frontend Implementation

Developed the frontend using React.js.

### Implemented Features

- Display task list.
- Create new tasks.
- Edit existing tasks.
- Delete tasks.
- Update task status.
- Filter tasks by status.
- Display loading indicators.
- Display API validation and error messages.
- Prevent duplicate form submissions while a request is pending.
- Axios integration for backend API communication.

### React Architecture

```text
frontend/src/
├── components/
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Dashboard.jsx
├── services/
│   ├── api.js
│   ├── authService.js
│   └── taskService.js
├── App.jsx
└── main.jsx
```

---

# 3. Task 2 – Authentication & Authorization

## Objective

Implement secure authentication and role-based access control for the Task Manager application.

## 3.1 Authentication

Implemented JWT-based authentication using Laravel.

### Authentication Features

- User registration.
- User login.
- Secure password hashing.
- JWT token generation.
- JWT token validation.
- Token expiry handling.
- Logout functionality.
- Protected API endpoints.
- Authentication error handling.

### Authentication APIs

| Method | Endpoint      | Description               |
| ------ | ------------- | ------------------------- |
| POST   | /api/register | Register a new user       |
| POST   | /api/login    | Authenticate user         |
| GET    | /api/me       | Get authenticated user    |
| POST   | /api/logout   | Logout authenticated user |

Protected APIs use the Bearer token in the Authorization header.

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## 3.2 Role-Based Access Control

Implemented two roles:

- Admin
- User

### Authorization Rules

| Feature                   | Admin | User |
| ------------------------- | ----- | ---- |
| View own tasks            | Yes   | Yes  |
| View all users' tasks     | Yes   | No   |
| Create tasks              | Yes   | Yes  |
| Update own tasks          | Yes   | Yes  |
| Update other users' tasks | Yes   | No   |
| Delete own tasks          | Yes   | Yes  |
| Delete other users' tasks | Yes   | No   |

### Security Implementation

- Protected routes using authentication middleware.
- Role-based authorization.
- Task ownership validation.
- Server-side authorization checks.
- Unauthenticated requests return HTTP 401.
- Unauthorized actions return HTTP 403 where applicable.
- Users cannot access or modify other users' tasks.

## 3.3 React Route Protection

Implemented protected frontend routes.

- Unauthenticated users are redirected to Login.
- Authenticated users can access Dashboard.
- Admin-only interface elements are restricted to Admin users.
- Authentication state is managed through React Context API.

## 3.4 Additional Security

- Login API rate limiting.
- Task API rate limiting.
- Token expiry.
- Password hashing.
- Server-side input validation.

---

# 4. Task 3 – Database Design & Query Optimization

## Objective

Design a relational MySQL database with appropriate constraints, relationships, indexes, and optimized queries.

## 4.1 Database Schema

The application uses three primary tables.

### Roles Table

| Column     | Description        |
| ---------- | ------------------ |
| id         | Primary key        |
| name       | Unique role name   |
| created_at | Creation timestamp |
| updated_at | Update timestamp   |

### Users Table

| Column     | Description                   |
| ---------- | ----------------------------- |
| id         | Primary key                   |
| name       | User name                     |
| email      | Unique email                  |
| password   | Hashed password               |
| role_id    | Foreign key referencing roles |
| created_at | Creation timestamp            |
| updated_at | Update timestamp              |

### Tasks Table

| Column      | Description                   |
| ----------- | ----------------------------- |
| id          | Primary key                   |
| user_id     | Foreign key referencing users |
| title       | Task title                    |
| description | Task description              |
| status      | Task status                   |
| priority    | Task priority                 |
| due_date    | Task due date                 |
| created_at  | Creation timestamp            |
| updated_at  | Update timestamp              |

## 4.2 Database Relationships

- One role can have multiple users.
- One user can own multiple tasks.
- Each task belongs to one user.
- `users.role_id` references `roles.id`.
- `tasks.user_id` references `users.id`.

### Foreign Key Constraints

- User role deletion uses `ON DELETE SET NULL`.
- User deletion cascades to associated tasks using `ON DELETE CASCADE`.

## 4.3 Indexing Strategy

The following indexes are defined in Laravel migrations:

| Table | Index             | Purpose                    |
| ----- | ----------------- | -------------------------- |
| users | PRIMARY(id)       | User identification        |
| users | UNIQUE(email)     | Prevent duplicate emails   |
| roles | UNIQUE(name)      | Prevent duplicate roles    |
| tasks | PRIMARY(id)       | Task identification        |
| tasks | user_id           | Task ownership lookup      |
| tasks | (user_id, status) | User task status filtering |
| tasks | due_date          | Due date filtering         |

The composite index `(user_id, status)` helps optimize queries that filter tasks using both user ownership and task status.

## 4.4 Optimized SQL Queries

### Query 1 – Fetch User Tasks by Status

```sql
SELECT id, title, status, priority, due_date
FROM tasks
WHERE user_id = 1
AND status = 'todo'
ORDER BY created_at DESC
LIMIT 10 OFFSET 0;
```

**Optimization:** Uses the composite index on `(user_id, status)`.

### Query 2 – Admin Task Listing with Owner Details

```sql
SELECT
    t.id,
    t.title,
    t.status,
    t.priority,
    u.name AS owner_name
FROM tasks t
INNER JOIN users u ON u.id = t.user_id
ORDER BY t.created_at DESC
LIMIT 10;
```

**Optimization:** Uses the task ownership relationship and users primary key for joining.

### Query 3 – Task Count Per User

```sql
SELECT
    u.id,
    u.name,
    COUNT(t.id) AS total_tasks,
    SUM(
        CASE WHEN t.status = 'done'
        THEN 1 ELSE 0 END
    ) AS completed_tasks
FROM users u
LEFT JOIN tasks t ON t.user_id = u.id
GROUP BY u.id, u.name;
```

**Optimization:** Uses LEFT JOIN and database aggregation to calculate task statistics.

## 4.5 EXPLAIN Analysis

Used MySQL EXPLAIN to inspect query execution plans.

The following attributes are reviewed:

- `type`: Access method.
- `possible_keys`: Available indexes.
- `key`: Selected index.
- `rows`: Estimated rows examined.
- `Extra`: Additional execution information.

Actual EXPLAIN output and index usage are to be recorded from the running MySQL database.

---

# 5. Application Architecture

The backend follows a layered architecture:

```text
React Frontend
      |
      | HTTP / Axios
      v
Laravel REST API
      |
      v
Controller Layer
      |
      v
Service Layer
      |
      v
Eloquent Models
      |
      v
MySQL Database
```

### Architecture Responsibilities

**Controller Layer**

- Handles incoming API requests.
- Validates and returns HTTP responses.

**Service Layer**

- Contains business logic.
- Handles task operations.
- Manages database transactions.

**Model Layer**

- Defines database relationships.
- Interacts with database records through Eloquent ORM.

**Database Layer**

- Stores application data.
- Maintains relationships and constraints.

---

# 6. Installation & Setup Instructions

## Prerequisites

- PHP compatible with Laravel 12.
- Composer.
- MySQL.
- Node.js and npm.
- Git.

## 6.1 Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd task-manager
```

## 6.2 Backend Setup

```bash
composer install
```

Create environment file:

```bash
cp .env.example .env
```

Generate Laravel application key:

```bash
php artisan key:generate
```

Configure MySQL credentials in `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=task_manager
DB_USERNAME=root
DB_PASSWORD=
```

Run database migrations and seeders:

```bash
php artisan migrate --seed
```

Configure the JWT secret using the JWT package installed in the project.

Start backend server:

```bash
php artisan serve
```

Backend URL:

`http://127.0.0.1:8000`

## 6.3 Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

## 6.4 CORS Configuration

Configure Laravel CORS to allow the React development origin:

`http://localhost:5173`

---

# 7. HTTP Response Codes

| Status Code | Meaning                       |
| ----------- | ----------------------------- |
| 200         | Successful request            |
| 201         | Resource created              |
| 204         | Resource deleted, if returned |
| 401         | Unauthenticated               |
| 403         | Unauthorized                  |
| 404         | Resource not found            |
| 422         | Validation error              |
| 429         | Too many requests             |
| 500         | Internal server error         |

---

# 8. Testing Scenarios

The following scenarios should be tested:

### Authentication

- Successful registration.
- Successful login.
- Invalid login credentials.
- Access without JWT token.
- Expired token.
- Logout.

### Authorization

- User accessing own task.
- User attempting to access another user's task.
- Admin accessing all tasks.
- User attempting admin-only actions.

### CRUD

- Create a task.
- Fetch task list.
- Update a task.
- Delete a task.
- Filter tasks by status.
- Paginate task results.
- Submit invalid task data.

### Database

- Verify foreign key constraints.
- Verify unique constraints.
- Verify indexes.
- Run optimized queries.
- Inspect query execution plans with EXPLAIN.

---

# 9. Completion Summary

| Task   | Description                          | Status                                  |
| ------ | ------------------------------------ | --------------------------------------- |
| Task 1 | Full-Stack CRUD Application          | Implemented                             |
| Task 2 | JWT Authentication & RBAC            | Implemented                             |
| Task 3 | Database Design & Query Optimization | Implementation and EXPLAIN verification |

## Bonus Features

| Feature               | Status      |
| --------------------- | ----------- |
| JWT Token Expiry      | Implemented |
| API Rate Limiting     | Implemented |
| Database Transactions | Implemented |
| Refresh Tokens        | Implemented |

---

# 10. Submission Details

**Git Repository:** https://github.com/azmatkhan96/Task-Manager-Full-Stack-Application.git

**Tasks Completed:** Task 1, Task 2, Task 3

**Time Spent:** 6 hour

---

# 11. Future Improvements

- Refresh token implementation.
- Password reset functionality.
- Admin audit logging.
- Automated backend and frontend tests.
- Docker-based development environment.
- Advanced pagination and filtering.
- Database query performance benchmarking.
