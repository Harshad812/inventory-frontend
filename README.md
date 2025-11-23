# Inventory Frontend

A modern product inventory management system built with React, TypeScript, and Vite.

## Frontend Setup

### 1. Clone the Frontend Repository

```bash
git clone <frontend-repo-url>
cd <frontend-project-folder>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is already in use).

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the production bundle
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Tech Stack

- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Apollo Client** - GraphQL client
- **Tailwind CSS** - Utility-first CSS framework
- **Formik** - Form management
- **Yup** - Schema validation

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components
├── utils/          # Utility functions
├── graphql/        # GraphQL queries and mutations
├── constant/       # Application constants
└── App.tsx         # Main application component
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
VITE_BACKEND_URL=<your-graphql-api-url>
```
