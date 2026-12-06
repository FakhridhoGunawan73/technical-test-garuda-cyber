# Garuda Cyber Technical Test

A full-stack web application for managing posts, built as part of the Programmer Technical Test for PT Garuda Cyber Indonesia.

The application allows users to register, sign in, and manage posts through a REST API built with Laravel and a frontend built with Next.js.

## Features

### Authentication

- User registration
- User login and logout
- Token-based authentication using Laravel Sanctum
- Secure authentication token storage using HttpOnly cookies
- Protected routes for authenticated users

### Post Management

- View all posts with server-side pagination
- View post details
- Create new posts
- Edit existing posts
- Delete posts
- Users can only edit and delete their own posts

### User Interface

- Responsive layout
- Built with Tailwind CSS and DaisyUI
- Consistent navigation and form components

## Tech Stack

| Layer                 | Technology              |
| --------------------- | ----------------------- |
| Backend               | Laravel 13              |
| Frontend              | Next.js 16 (App Router) |
| Programming Languages | PHP, TypeScript         |
| Database              | PostgreSQL              |
| Authentication        | Laravel Sanctum         |
| Styling               | Tailwind CSS, DaisyUI   |
| API Communication     | Fetch API               |
| Version Control       | Git                     |

## Project Structure

```text
technical-test-garuda-cyber/
├── laravel/                # Laravel REST API
│   ├── app/
│   ├── database/
│   ├── routes/
│   ├── .env.example
│   └── ...
│
├── nextjs/                 # Next.js frontend
│   ├── app/
│   ├── public/
│   ├── proxy.ts
│   ├── .env.example
│   └── ...
│
└── README.md
```

## Prerequisites

Make sure you have installed:

- PHP 8.3 or higher
- Composer
- Node.js 20.9 or higher
- npm
- PostgreSQL
- Git

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/FakhridhoGunawan73/technical-test-garuda-cyber.git

cd technical-test-garuda-cyber
```

### 2. Backend Setup (Laravel)

Navigate to the Laravel directory:

```bash
cd laravel
```

Install PHP dependencies:

```bash
composer install
```

Create the environment file:

```powershell
Copy-Item .env.example .env
```

Configure your PostgreSQL database in the `.env` file:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=garuda_cyber_db
DB_USERNAME=postgres
DB_PASSWORD=your_postgresql_password
```

Create a PostgreSQL database named `garuda_cyber_db` using PostgreSQL before running the migrations.

Generate the application key:

```bash
php artisan key:generate
```

Run database migrations:

```bash
php artisan migrate
```

Start the Laravel development server:

```bash
php artisan serve
```

The backend API will be available at:

`http://127.0.0.1:8000`

### 3. Frontend Setup (Next.js)

Open a new terminal and navigate to the Next.js directory:

```bash
cd nextjs
```

Install dependencies:

```bash
npm install
```

Create the environment file:

```powershell
Copy-Item .env.example .env.local
```

Configure the Laravel API URL in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Start the Next.js development server:

```bash
npm run dev
```

The frontend application will be available at:

`http://localhost:3000`

## API Endpoints

The backend provides the following REST API endpoints.

### Authentication

| Method | Endpoint        | Description              | Authentication |
| ------ | --------------- | ------------------------ | -------------- |
| POST   | `/api/register` | Register a new user      | No             |
| POST   | `/api/login`    | Authenticate a user      | No             |
| POST   | `/api/logout`   | Log out the current user | Yes            |

### Posts

All post endpoints require authentication. Users can only update or delete their own posts.

| Method | Endpoint          | Description                        |
| ------ | ----------------- | ---------------------------------- |
| GET    | `/api/posts`      | Retrieve all posts with pagination |
| GET    | `/api/posts/{id}` | Retrieve a specific post           |
| POST   | `/api/posts`      | Create a new post                  |
| PUT    | `/api/posts/{id}` | Update an existing post            |
| DELETE | `/api/posts/{id}` | Delete a post                      |

### HTTP Status Codes

| Status Code | Description                   |
| ----------- | ----------------------------- |
| 200         | Request successful            |
| 201         | Resource successfully created |
| 401         | Unauthenticated               |
| 403         | Forbidden                     |
| 404         | Resource not found            |
| 422         | Validation error              |

## Technical Decisions

### Backend Architecture

- Laravel is used to build the REST API.
- Laravel Sanctum handles API token authentication.
- Eloquent ORM manages database interactions.
- Database migrations manage the database structure.
- Post ownership is enforced to ensure users can only update or delete their own posts.

### Frontend Architecture

- Next.js App Router is used for frontend routing.
- Native Fetch API handles communication with the backend.
- Next.js API Routes act as a proxy between the frontend and Laravel API.
- Authentication tokens are stored in HttpOnly cookies to prevent direct JavaScript access.
- Next.js Proxy checks authentication before allowing access to protected pages.

### Database

- PostgreSQL is used as the relational database.
- Each post belongs to a user through a foreign key relationship.
- Server-side pagination is implemented using Laravel pagination with 10 posts per page.

## Notes

- Make sure PostgreSQL is running before starting the Laravel application.
- The Laravel backend must be running before using the Next.js frontend.
- Update the environment variables according to your local setup.
- Never commit `.env` or `.env.local` files containing local configuration or sensitive information.

## Author

**Fakhridho Gunawan**

GitHub: [FakhridhoGunawan73](https://github.com/FakhridhoGunawan73)
