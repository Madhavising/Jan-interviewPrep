# 🔐 Authentication Overview (Node.js + MongoDB)

This project implements authentication using:
- Node.js
- Express.js
- MongoDB (Mongoose)
- bcrypt (password hashing)
- JWT (JSON Web Token)

## Authentication Flow

### Registration
1. Validate request body
2. Check if email already exists
3. Hash password using bcrypt
4. Save user in MongoDB

### Login
1. Validate credentials
2. Find user by email
3. Compare password using bcrypt
4. Generate JWT token
5. Send token to frontend

### Protected Routes
- Frontend sends token in Authorization header
- Backend verifies token using JWT middleware
