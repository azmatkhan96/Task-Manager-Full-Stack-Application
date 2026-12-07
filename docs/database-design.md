# Task Manager – Database Design

## 1. Database Overview

The application uses MySQL as its relational database.

Three main tables are used:

- `roles`
- `users`
- `tasks`

## 2. Tables and Columns

### roles

| Column     | Type            | Constraint  |
| ---------- | --------------- | ----------- |
| id         | BIGINT UNSIGNED | Primary Key |
| name       | VARCHAR(255)    | Unique      |
| created_at | TIMESTAMP       | Nullable    |
| updated_at | TIMESTAMP       | Nullable    |

### users

| Column            | Type            | Constraint            |
| ----------------- | --------------- | --------------------- |
| id                | BIGINT UNSIGNED | Primary Key           |
| name              | VARCHAR(255)    | Not Null              |
| email             | VARCHAR(255)    | Unique                |
| password          | VARCHAR(255)    | Not Null              |
| role_id           | BIGINT UNSIGNED | Foreign Key, Nullable |
| email_verified_at | TIMESTAMP       | Nullable              |
| remember_token    | VARCHAR(100)    | Nullable              |
| created_at        | TIMESTAMP       | Nullable              |
| updated_at        | TIMESTAMP       | Nullable              |

### tasks

| Column      | Type            | Constraint              |
| ----------- | --------------- | ----------------------- |
| id          | BIGINT UNSIGNED | Primary Key             |
| user_id     | BIGINT UNSIGNED | Foreign Key             |
| title       | VARCHAR(255)    | Not Null                |
| description | TEXT            | Nullable                |
| status      | ENUM            | todo, in-progress, done |
| priority    | VARCHAR(255)    | Default medium          |
| due_date    | DATE            | Nullable                |
| created_at  | TIMESTAMP       | Nullable                |
| updated_at  | TIMESTAMP       | Nullable                |

## 3. Relationships

- One role can belong to multiple users.
- One user can own multiple tasks.
- Each task belongs to one user.
- `users.role_id` references `roles.id`.
- `tasks.user_id` references `users.id`.

### Foreign Key Behaviour

- Deleting a role sets the corresponding `users.role_id` to NULL.
- Deleting a user deletes their associated tasks through cascade delete.

## 4. Database Indexes

| Table | Index             | Purpose                          |
| ----- | ----------------- | -------------------------------- |
| users | PRIMARY(id)       | User lookup                      |
| users | UNIQUE(email)     | Prevent duplicate email          |
| roles | PRIMARY(id)       | Role lookup                      |
| roles | UNIQUE(name)      | Prevent duplicate roles          |
| tasks | PRIMARY(id)       | Task lookup                      |
| tasks | user_id           | Foreign key lookup               |
| tasks | (user_id, status) | Filter tasks by owner and status |
| tasks | due_date          | Due date filtering               |

The composite index `(user_id, status)` supports queries that filter tasks by both owner and status.

The `due_date` index supports queries that filter or sort tasks by due date.

## 5. Referential Integrity

Foreign key constraints maintain relationships between the tables and prevent invalid references.

## 6. Optimization Strategy

- Use composite indexes for frequently filtered columns.
- Retrieve only required columns instead of using SELECT \*.
- Use pagination for large task lists.
- Use joins to retrieve task owner information.
- Use aggregate functions in MySQL for dashboard statistics.
- Use EXPLAIN to inspect query execution plans.

## 7. Notes

This documentation describes the database structure implemented by the Laravel migrations. Query execution plans and actual index usage should be verified against the running MySQL database.
