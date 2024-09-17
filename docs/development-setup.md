# Development Setup

## Prerequisites
- Node.js (v14 or later)
- npm (v6 or later)
- Git

## Frontend Setup
1. Clone the repository
2. Navigate to the frontend directory
3. Run `npm install` to install dependencies
4. Use `npm start` to run the development server

## Backend Setup
1. Navigate to the backend directory
2. Run `npm install` to install dependencies
3. Create a `.env` file with necessary environment variables
4. Use `npm run dev` to start the development server

## Database Setup
1. Install PostgreSQL locally for development
2. Create a new PostgreSQL database for the project
3. Add the database connection details to your backend `.env` file
4. For production, set up a Heroku Postgres add-on when deploying the backend

## Testing
- Run `npm test` in either frontend or backend directory to run tests

## Linting
- Use `npm run lint` to run ESLint
- Use `npm run format` to run Prettier

## Deployment
- Frontend deployment is handled automatically by GitHub Actions to Firebase Hosting
- Backend deployment is manual to Heroku/DigitalOcean (instructions to be added)
