# KafalaHub — Login & Register

Authentication feature for the **KafalaHub** final project, built end-to-end from the Angular user interface to the ASP.NET Core API and PostgreSQL database.

## Features Implemented

- **Register (`/register`)**: Full name, phone number, email, password, and confirm password with frontend & backend validation, duplicate email rejection (`409 Conflict`), `BCrypt` password hashing, and redirect to Login with a success message.
- **Login (`/login`)**: Email and password verified against PostgreSQL, unified `"Invalid email or password"` error message, JWT token issuance, persistent session across page refresh, and role-based redirection to the protected dashboard.
- **Forgot & Reset Password (`/forgot-password`, `/reset-password`)**: Sends a single-use, expiring password reset link by email without revealing whether the email is registered, validates and hashes the new password, and redirects to Login with a success message.
- **Protected Page & Logout (`/admin`, `/staff`, `/sponsor`)**: Angular `authGuard` redirects unauthenticated users to `/login`, `authnInterceptor` attaches the JWT Bearer token to API requests, backend endpoints return `401 Unauthorized` without a valid token, and Logout clears the session and redirects to `/login`.

## Technologies Used

### Frontend (`frontend/`)
- **Angular 22** (Standalone Components, Signals, Reactive Forms)
- **TypeScript**
- **Bootstrap 5** & **Bootstrap Icons**
- **RxJS** & **jwt-decode**

## Required Environment Variables

Configure these keys in `backend/KafalaHub.API/appsettings.Development.json` (git-ignored) or as environment variables — **never commit real values**:

| Setting Key | Environment Variable | Description |
| --- | --- | --- |
| `ConnectionStrings:DefaultConnection` | `ConnectionStrings__DefaultConnection` | PostgreSQL connection string |
| `Jwt:Key` | `Jwt__Key` | Secret signing key for JWT tokens (min 32 characters) |
| `Jwt:Issuer` | `Jwt__Issuer` | JWT issuer |
| `Jwt:Audience` | `Jwt__Audience` | JWT audience |
| `Jwt:ExpiryMinutes` | `Jwt__ExpiryMinutes` | Access token lifetime in minutes |
| `Jwt:RefreshTokenDays` | `Jwt__RefreshTokenDays` | Refresh token lifetime in days |
| `Frontend:BaseUrl` | `Frontend__BaseUrl` | Frontend URL used in reset password emails |
| `EmailSettings:Host` | `EmailSettings__Host` | SMTP server host |
| `EmailSettings:Port` | `EmailSettings__Port` | SMTP server port |
| `EmailSettings:Username` | `EmailSettings__Username` | SMTP username |
| `EmailSettings:Password` | `EmailSettings__Password` | SMTP password / app password |
| `EmailSettings:FromEmail` | `EmailSettings__FromEmail` | Sender email address |

## How to Run Locally

### 1. Clone the repository
```bash
git clone <https://github.com/oquraan/KafalaHub-Auth>
cd KafalaHub-Auth
```

### 2. Run the Backend
```bash
cd backend
dotnet restore
```
Backend API runs on `https://localhost:7194`.

### 3. Run the Frontend
```bash
cd frontend
npm install
 ng s  
 ```
Frontend runs on `http://localhost:4200`.
