# Aurelia Premium Real Estate Website – Backend API

## Project Overview

The Aurelia Backend provides server-side functionality and API services for the Aurelia Premium Real Estate platform.

It is built using Node.js and Express and uses MongoDB for database management. The backend is structured to support application data, authentication, and communication between the frontend and backend.

## Technology Stack

- Node.js
- Express.js 5
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS
- Nodemon

## Key Dependencies

| Package | Purpose |
|---|---|
| Express | Backend server and API routing |
| Mongoose | MongoDB object modelling |
| JSON Web Token | Token-based authentication |
| bcryptjs | Password hashing |
| dotenv | Environment variable management |
| CORS | Cross-origin request handling |
| Nodemon | Automatic server restart during development |

## Project Structure

```text
aurelia-backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
├── tests/
├── .env.example
├── package.json
├── package-lock.json
└── README.md
```

*Note: Refer to the actual source tree for the complete folder and file structure.*

## Prerequisites

Install the following before starting development:

- Node.js
- npm
- MongoDB database
- Git

## Installation

Clone the repository using the backend branch:

```bash
git clone -b aurelia-backend-clean https://github.com/SaminaBegum/Aurelia-premium-real-estate-website.git
cd Aurelia-premium-real-estate-website
```

Install dependencies:

```bash
npm install
```

## Environment Configuration

Create a `.env` file in the backend root directory.

Configure the required environment variables using the provided `.env.example` file.

Do not commit `.env` files or expose database credentials, JWT secrets, or other sensitive configuration values.

## Run the Backend

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The backend server starts using `src/server.js`.

## Authentication and Security

The backend includes dependencies for:

- JWT-based authentication.
- Password hashing with bcryptjs.
- Cross-origin request handling.
- Environment-based configuration.

Sensitive credentials and production secrets must be stored securely in environment variables.

## Database

MongoDB is used as the database, with Mongoose providing schema and database interaction functionality.

Ensure the MongoDB connection configuration is correctly provided before starting the server.

## Deployment

The backend is deployed on Vercel.

Backend URL: https://aurelia-backend.vercel.app/

## Development Guidelines

- Keep API logic organized and maintainable.
- Validate incoming request data.
- Protect sensitive routes with appropriate authentication.
- Never expose database credentials or JWT secrets.
- Test API functionality before deployment.
- Maintain compatibility with the frontend API integration.

## Repository

GitHub: https://github.com/SaminaBegum/Aurelia-premium-real-estate-website

Branch: `aurelia-backend-clean`
