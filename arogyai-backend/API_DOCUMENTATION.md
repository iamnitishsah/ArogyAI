# ArogyAI API Documentation

## Overview

ArogyAI is a healthcare API gateway built with FastAPI that provides authentication and user management services. The API is designed to be secure, scalable, and easy to integrate with healthcare applications.

**API Version:** 1.0  
**Base URL:** `http://localhost:8000`  
**Default Port:** `8000`

---

## Table of Contents

1. [Authentication](#authentication)
2. [Endpoints](#endpoints)
   - [Health Check](#health-check)
   - [Authentication Routes](#authentication-routes)
3. [Data Models](#data-models)
4. [Error Handling](#error-handling)
5. [Technology Stack](#technology-stack)
6. [Setup and Installation](#setup-and-installation)
7. [Configuration](#configuration)

---

## Authentication

The API uses **JWT (JSON Web Tokens)** for authentication. Two types of tokens are issued:

- **Access Token:** Used for API requests (expires in 60 minutes)
- **Refresh Token:** Used to obtain a new access token (expires in 7 days)

### Token Structure

Tokens are encoded using the **HS256** algorithm and contain:
- `sub`: User ID
- `iat`: Issued at timestamp
- `exp`: Expiration timestamp

### Using Tokens

Include the access token in the `Authorization` header for protected endpoints:

```
Authorization: Bearer <access_token>
```

---

## Endpoints

### Health Check

#### Get Root Status

```http
GET /
```

**Description:** Verifies that the API gateway is running.

**Response:**
```json
{
  "message": "ArogyAI Gateway is live"
}
```

**Status Code:** `200 OK`

---

### Authentication Routes

All authentication endpoints are prefixed with `/auth`.

#### User Registration

```http
POST /auth/register
```

**Description:** Register a new user account.

**Request Body:**
```json
{
  "name": "string",
  "age": "string",
  "gender": "string",
  "phone": "string",
  "email": "string (valid email)",
  "password": "string"
}
```

**Request Parameters:**

| Parameter | Type   | Required | Description                          |
|-----------|--------|----------|--------------------------------------|
| name      | string | Yes      | User's full name                     |
| age       | string | Yes      | User's age                           |
| gender    | string | Yes      | User's gender (M/F/Other)           |
| phone     | string | Yes      | User's phone number                  |
| email     | string | Yes      | User's email address (must be unique)|
| password  | string | Yes      | User's password (will be hashed)     |

**Response (Success):**
```json
{
  "message": "User Registered Successfully",
  "user_id": "507f1f77bcf86cd799439011"
}
```

**Status Code:** `200 OK`

**Response (Error):**
```json
{
  "detail": "Email already exists"
}
```

**Status Code:** `400 Bad Request`

**Error Cases:**
- Invalid email format
- Email already registered
- Missing required fields
- Database connection error

---

#### User Login

```http
POST /auth/login
```

**Description:** Authenticate a user and receive access and refresh tokens.

**Request Body:**
```json
{
  "email": "string (valid email)",
  "password": "string"
}
```

**Request Parameters:**

| Parameter | Type   | Required | Description              |
|-----------|--------|----------|--------------------------|
| email     | string | Yes      | User's email address     |
| password  | string | Yes      | User's password          |

**Response (Success):**
```json
{
  "message": "Login Successfully",
  "response": {
    "user_id": "507f1f77bcf86cd799439011",
    "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "age": "30",
      "gender": "M",
      "phone": "1234567890",
      "email": "john@example.com",
      "created_at": "2024-03-12T10:30:00",
      "last_login": "2024-03-12T14:45:30",
      "updated_on": "2024-03-12T14:45:30"
    }
  }
}
```

**Status Code:** `200 OK`

**Response (Error - User Not Found):**
```json
{
  "detail": "User does not exist"
}
```

**Status Code:** `400 Bad Request`

**Response (Error - Incorrect Password):**
```json
{
  "detail": "Incorrect password"
}
```

**Status Code:** `400 Bad Request`

**Error Cases:**
- Invalid email format
- User does not exist
- Incorrect password
- Missing required fields

---

## Data Models

### User Model

Used for user registration.

```json
{
  "name": "string",
  "age": "string",
  "gender": "string",
  "phone": "string",
  "email": "string (EmailStr)",
  "password": "string"
}
```

**Field Descriptions:**

| Field    | Type   | Validation                      | Description           |
|----------|--------|--------------------------------|-----------------------|
| name     | string | Required, non-empty            | User's full name      |
| age      | string | Required                       | User's age            |
| gender   | string | Required                       | User's gender         |
| phone    | string | Required                       | User's phone number   |
| email    | string | Required, valid email format   | User's email address  |
| password | string | Required, non-empty            | User's password       |

### Login Model

Used for user authentication.

```json
{
  "email": "string (EmailStr)",
  "password": "string"
}
```

**Field Descriptions:**

| Field    | Type   | Validation                     | Description          |
|----------|--------|-------------------------------|----------------------|
| email    | string | Required, valid email format  | User's email address |
| password | string | Required, non-empty           | User's password      |

### User Response Model

Returned after successful login (password excluded for security).

```json
{
  "_id": "string (ObjectId)",
  "name": "string",
  "age": "string",
  "gender": "string",
  "phone": "string",
  "email": "string",
  "created_at": "datetime",
  "last_login": "datetime",
  "updated_on": "datetime"
}
```

---

## Error Handling

The API uses standard HTTP status codes and returns error details in the following format:

```json
{
  "detail": "Error message describing what went wrong"
}
```

### Common HTTP Status Codes

| Status Code | Meaning              | Description                           |
|-------------|----------------------|---------------------------------------|
| 200         | OK                   | Request succeeded                     |
| 400         | Bad Request          | Invalid request or business logic error|
| 401         | Unauthorized         | Missing or invalid authentication     |
| 404         | Not Found            | Resource not found                    |
| 500         | Server Error         | Internal server error                 |

### Error Scenarios

| Scenario              | Status Code | Error Message                    |
|----------------------|-------------|----------------------------------|
| Invalid email format  | 400         | Invalid email format             |
| Email already exists  | 400         | Email already exists             |
| User not found        | 400         | User does not exist              |
| Wrong password        | 400         | Incorrect password               |
| Missing field         | 422         | Field required                   |
| Database error        | 400         | Error details from database      |

---

## Technology Stack

### Framework & Server
- **FastAPI:** Modern Python web framework for building APIs
- **Uvicorn:** ASGI web server for running FastAPI

### Database
- **MongoDB:** NoSQL database for user storage (via Motor async driver)
- **PyMongo:** MongoDB Python driver

### Authentication & Security
- **Python-Jose:** JWT token creation and validation
- **Passlib:** Password hashing and verification
- **Bcrypt:** Secure password hashing algorithm
- **Email-Validator:** Email validation for Pydantic models

### Additional Libraries
- **Pydantic:** Data validation and settings management
- **Python-dotenv:** Environment variable management
- **Starlette:** ASGI framework (used by FastAPI)
- **Redis:** In-memory data store for caching/sessions

### Dependencies
```
fastapi==0.135.1
uvicorn==0.41.0
motor==3.7.1
pymongo==4.16.0
pydantic==2.12.5
python-jose==3.5.0
passlib==1.7.4
bcrypt==5.0.0
email-validator==2.3.0
python-dotenv==1.2.2
redis==7.3.0
```

---

## Setup and Installation

### Prerequisites
- Python 3.8+
- MongoDB (local or remote)
- Redis (optional, for caching)

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd arogyai-backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables** (create `.env` file):
   ```
   GATEWAY_PORT=8000
   MONGO_URI=mongodb://localhost:27017/arogyai
   REDIS_HOST=localhost
   REDIS_PORT=6379
   ```

5. **Run the server:**
   ```bash
   python -m app.main
   ```

   The API will be available at: `http://localhost:8000`

6. **Access API documentation:**
   - Swagger UI: `http://localhost:8000/docs`
   - ReDoc: `http://localhost:8000/redoc`

---

## Configuration

### Environment Variables

The following environment variables can be set in a `.env` file:

| Variable        | Type    | Default Value                     | Description                    |
|-----------------|---------|-----------------------------------|--------------------------------|
| GATEWAY_PORT    | int     | 8000                              | Port for the API server        |
| MONGO_URI       | string  | mongodb://localhost:27017/        | MongoDB connection URI         |
| REDIS_HOST      | string  | localhost                         | Redis server host              |
| REDIS_PORT      | int     | 6379                              | Redis server port              |

### JWT Configuration

The following JWT settings are configured in code (can be moved to `.env`):

| Setting              | Value            | Description                        |
|----------------------|------------------|------------------------------------|
| JWT_SECRET           | shhhitssecret    | Secret key for access token (HS256)|
| JWT_REFRESH_SECRET   | shhhitssupersecret | Secret key for refresh token    |
| ACCESS_TOKEN_EXPIRE  | 60 minutes       | Access token validity period       |
| REFRESH_TOKEN_EXPIRE | 7 days           | Refresh token validity period      |

### CORS Configuration

The API is configured to accept requests from all origins:

```
Allow Origins: *
Allow Credentials: true
Allow Methods: *
Allow Headers: *
```

---

## Security Considerations

1. **Password Security:**
   - Passwords are hashed using SHA256 followed by Bcrypt
   - Never send passwords in plain text
   - Implement HTTPS in production

2. **Token Security:**
   - Access tokens expire after 60 minutes
   - Refresh tokens expire after 7 days
   - Store tokens securely in the client
   - Never expose tokens in URLs

3. **Database Security:**
   - Email addresses are stored in lowercase for consistency
   - Email uniqueness is enforced at the database level
   - User passwords are never returned in responses

4. **CORS Security:**
   - In production, restrict `allow_origins` to specific domains
   - Review CORS policy based on frontend deployment

5. **JWT Secrets:**
   - Change `JWT_SECRET` and `JWT_REFRESH_SECRET` in production
   - Store secrets securely (use environment variables, secret management services)
   - Never commit secrets to version control

---

## Example Usage

### Using cURL

**Register a new user:**
```bash
curl -X POST "http://localhost:8000/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "age": "30",
    "gender": "M",
    "phone": "1234567890",
    "email": "john@example.com",
    "password": "securepassword123"
  }'
```

**Login:**
```bash
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepassword123"
  }'
```

**Check API status:**
```bash
curl -X GET "http://localhost:8000/"
```

### Using Python Requests

```python
import requests

BASE_URL = "http://localhost:8000"

# Register
response = requests.post(
    f"{BASE_URL}/auth/register",
    json={
        "name": "John Doe",
        "age": "30",
        "gender": "M",
        "phone": "1234567890",
        "email": "john@example.com",
        "password": "securepassword123"
    }
)
print(response.json())

# Login
response = requests.post(
    f"{BASE_URL}/auth/login",
    json={
        "email": "john@example.com",
        "password": "securepassword123"
    }
)
print(response.json())
```

---

## Future Enhancements

Potential features for future versions:

1. **Refresh Token Endpoint:** Implement token refresh functionality
2. **Logout Endpoint:** Invalidate tokens on logout
3. **User Profile Management:** Update user information
4. **Role-Based Access Control (RBAC):** Implement user roles and permissions
5. **Two-Factor Authentication (2FA):** Enhanced security with 2FA
6. **Password Reset:** Implement forgot password functionality
7. **Email Verification:** Verify user email addresses
8. **Rate Limiting:** Prevent abuse with rate limiting
9. **Audit Logging:** Track API usage and changes
10. **API Key Authentication:** Alternative authentication method

---

## Support & Contribution

For issues, feature requests, or contributions, please refer to the project repository.

---

**Last Updated:** March 12, 2026  
**API Version:** 1.0

