# NestJS Prisma Sample

> **This repository is archived.** Its code now lives as the `server-prisma/` variant inside
> [hantsy/nestjs-rest-sample](https://github.com/hantsy/nestjs-rest-sample/tree/master/server-prisma),
> alongside `server/` (MongoDB/Mongoose) and `client/` (Angular), sharing one CI, Dependabot
> configuration and docker-compose stack.
>
> The port is not a copy: `server-prisma/` adds the authentication layer (JWT access +
> refresh tokens, Passport local/JWT strategies, `RolesGuard`, `@HasRoles`, `@CurrentUser`),
> the `/register`, `/profile` and `/users/:id` endpoints, bcrypt password hashing, and the
> SendGrid welcome email — so it exposes the same 13 endpoints as `server/`, verified by
> diffing the two generated OpenAPI documents. Here, `UserService` existed but no controller
> ever called it.
>
> This repo is kept read-only for its commit history and closed pull requests.

A NestJS REST API demonstrating CRUD operations with **NestJS 12**, **Prisma 7**, and **PostgreSQL**.

## Tech Stack

- [NestJS](https://nestjs.com/) — Progressive Node.js framework
- [Prisma](https://www.prisma.io/) — Next-generation ORM for TypeScript
- [PostgreSQL](https://www.postgresql.org/) — Relational database
- [Swagger](https://swagger.io/) — API documentation

## Features

- RESTful API for blog posts and comments
- User seeding for local development (note: `UserService` had registration and lookup methods
  but no controller ever injected it, so those were not reachable over HTTP here — the
  `server-prisma/` variant adds the endpoints)
- Search posts by keyword (case-insensitive)
- Pagination support
- Swagger API documentation at `/api`
- Input validation with `zod` standard schemas (`StandardSchemaValidationPipe`)
- Rate limiting
- Helmet security headers
- Compression middleware

## Prerequisites

- Node.js 24+
- Docker (for local PostgreSQL)

## Getting Started

```bash
# Install dependencies
npm install

# Start PostgreSQL
docker compose up -d

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# Seed sample data
npx prisma db seed

# Start the development server
npm run start:dev
```

Visit `http://localhost:3000/api` for the Swagger UI.

## API Endpoints

### Posts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/posts` | List posts (search by `?q=keyword`, paginate with `?skip=0&limit=10`) |
| GET | `/posts/:id` | Get a single post with comments |
| POST | `/posts` | Create a new post |
| PUT | `/posts/:id` | Update a post |
| DELETE | `/posts/:id` | Delete a post |
| GET | `/posts/:id/comments` | List comments for a post |
| POST | `/posts/:id/comments` | Add a comment to a post |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users/:id` | Get a user (optionally with `?withPosts=true`) |
| POST | `/register` | Register a new user |

## Running Tests

```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Docker

Build the production image:

```bash
docker build -t nestjs-prisma-sample .
```

## CI/CD

GitHub Actions workflows automate build, test, Docker image publishing, and documentation deployment.

## License

UNLICENSED
