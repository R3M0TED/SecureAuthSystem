# Secure Authentication System Demo

## Overview

This project demonstrates a secure, production-style authentication architecture using a Next.js Backend-for-Frontend (BFF) and a .NET authentication backend.

The system is designed so that no access tokens or refresh tokens are ever exposed to the browser.
The browser stores only a session ID, while all authentication logic and credentials are handled server-side.

---

## Architecture

### Frontend (Backend-for-Frontend)

Technologies
- Next.js
- React
- Mantine
- NextAuth
- Redis (session storage)

Responsibilities
- Acts as a Backend-for-Frontend (BFF)
- Manages authentication sessions
- Communicates with the backend authentication service
- Stores session state in Redis
- Exposes only a session ID to the browser via an HTTP-only cookie

---

### Backend (Authentication Service)

Technologies
- .NET (C#)
- Entity Framework Core
- PostgreSQL

Responsibilities
- User authentication and authorization
- Credential validation
- Token issuance (server-to-server only)
- Persistent storage of users and authentication-related data

---

## Authentication Flow

1. User submits credentials via the frontend
2. NextAuth forwards credentials to the .NET authentication service
3. Backend validates credentials and returns authentication results
4. Frontend server stores session data in Redis
5. Browser receives only a session ID via an HTTP-only cookie
6. Subsequent requests are authenticated using the server-side session

At no point are tokens exposed to client-side JavaScript.

---

## Security Model

- No JWTs stored in localStorage
- No JWTs stored in sessionStorage
- No JWTs stored in JavaScript-accessible cookies
- Session ID stored in HTTP-only cookies
- Redis used for short-lived server-side session storage
- Tokens are strictly server-to-server
- Backend APIs are never accessed directly by the browser

This reduces:
- XSS token theft
- Token replay attacks
- Frontend authentication complexity

---

## Technology Stack

### Frontend
- Next.js
- React
- Mantine
- NextAuth
- Redis (frontend server session storage)

### Backend
- .NET 9
- C#
- Entity Framework Core
- PostgreSQL

---

## Environment Variables

### Frontend (Next.js / BFF)

AUTHENTICATION_SERVICE_HOST=http://auth-service:8080  
NEXTAUTH_SECRET=your_nextauth_secret  
NEXTAUTH_URL=http://localhost:3000  
REDIS_HOST=redis  
REDIS_PORT=6379  

Descriptions

- AUTHENTICATION_SERVICE_HOST  
  URL of the authentication service (Docker service name + internal port)

- NEXTAUTH_SECRET  
  Secret key used by NextAuth to sign and encrypt session data

- NEXTAUTH_URL  
  Public URL of the Next.js application

- REDIS_HOST  
  Redis hostname (use redis when running in Docker)

- REDIS_PORT  
  Redis port

---

### Backend (.NET)

DB__DEFAULTCONNECTION=Host=db;Database=auth_db;Username=db_user;Password=db_pass  
JWT__SECRETKEY=your_jwt_secret  
JWT__ISSUER=TestFluxServer  
JWT__AUDIENCE=TestFluxClient  

---

## Running with Docker

Prerequisites
- Docker
- Docker Compose

Start all services

docker-compose up --build

Available Services
- Frontend: http://localhost:3000
- Backend: http://localhost:5185 (host) / http://auth-service:8080 (internal)
- PostgreSQL: containerized
- Redis: containerized (frontend only)

---

## Why Redis Is Used by the Frontend Instead of the Backend Database

- Session data is ephemeral and short-lived
- Redis provides fast access with built-in TTL expiration
- Session state belongs to the BFF layer
- Backend remains focused on durable relational data

This separation improves performance, scalability, and architectural clarity.

---

## Summary

- Secure BFF-based authentication architecture
- Server-side session management using Redis
- Zero token exposure to the browser
- Clear separation between frontend and backend concerns
- Production-ready design aligned with modern security best practices
