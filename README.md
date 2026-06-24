# Scenery Backend

Scenery Backend is a lightweight Express.js proxy built for the Scenery platform. It securely handles media, image, AI, and location requests while keeping third-party API credentials private behind a single backend service.

<hr style="height:3px; border:none; background-color:#3D444D;">

## Features

- **TMDB Media Proxy** — Securely forwards movie and TV API requests
- **TMDB Image Proxy** — Streams and caches TMDB images
- **Groq AI Proxy** — Handles AI requests without exposing API keys
- **IPinfo Proxy** — Provides location data while keeping credentials private
- **Transparent Proxy Architecture** — Preserves request methods, query parameters, request bodies, response bodies, and status codes
- **Security Middleware** — Helmet, CORS, and rate limiting configured for frontend integration

<hr style="height:3px; border:none; background-color:#3D444D;">

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **HTTP Client:** Axios
- **Environment Variables:** dotenv
- **Security:** Helmet, CORS, Express Rate Limit
- **Logging:** Morgan

<hr style="height:3px; border:none; background-color:#3D444D;">

## Prerequisites

- [Node.js](https://nodejs.org/)
- **npm** (included with Node.js)
- **Git**

<hr style="height:3px; border:none; background-color:#3D444D;">

## Installation & Setup

1. **Clone the repository**

```bash
git clone https://github.com/curioushiva/Scenery-Backend.git
cd Scenery-Backend
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure the environment**

Copy the example environment file:

```bash
# Linux / macOS
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Update the required API credentials and frontend URL inside `.env`.

4. **Start the development server**

```bash
npm run dev
```

The backend will be available at:

```text
http://localhost:5000
```

<hr style="height:3px; border:none; background-color:#3D444D;">

## API Endpoints

| Endpoint | Description |
| ----------------------------------------- | ------------------ |
| `/api/scenery/media/*` | TMDB media proxy |
| `/api/scenery/media/image/*` | TMDB image proxy |
| `/api/scenery/ai/*` | Groq AI proxy |
| `/api/scenery/ipinfo` | IPinfo proxy |

<hr style="height:3px; border:none; background-color:#3D444D;">

## Deployment

1. Push the repository to GitHub.

2. Create a new **Web Service** on Render and connect the repository.

3. Configure the service:

```text
Build Command: npm install
Start Command: npm start
```

4. Add the following environment variables:

```env
FRONTEND_URL=

TMDB_BASE_URL=https://api.themoviedb.org/3
TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p

TMDB_AUTH_TOKEN=
GROQ_API_KEY=
IPINFO_AUTH_TOKEN=
```

> **Note:** Render automatically provides the `PORT` environment variable, so it does not need to be configured manually.

5. Deploy the service.

After deployment, update the frontend base URLs:

```text
VITE_SCENERY_API_MEDIA_BASE_URL=https://your-backend.onrender.com/api/scenery/media

VITE_SCENERY_IMAGE_BASE_URL=https://your-backend.onrender.com/api/scenery/media/image

VITE_GROQ_API_BASE_URL=https://your-backend.onrender.com/api/scenery/ai

VITE_IPINFO_API_BASE_URL=https://your-backend.onrender.com/api/scenery/ipinfo
```

<hr style="height:3px; border:none; background-color:#3D444D;">

## Related Project

Scenery Backend is designed specifically for the Scenery frontend application.

- **[Scenery App](https://github.com/curioushiva/Scenery-App)**

<hr style="height:3px; border:none; background-color:#3D444D;">

## About

**Scenery Backend was developed with AI assistance as a productivity tool, with all design decisions, integrations, testing, and final implementation directed by the project author.**

Developed by **[Curioushiva](https://www.instagram.com/curioushiva/)**.