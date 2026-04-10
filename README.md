# PopX Authentication UI

Responsive React + Tailwind frontend for the PopX assignment flow.

## Features

- Landing, signup, login, and account dashboard pages
- Routing with protected dashboard route
- Redux Toolkit auth state management
- Local storage persistence for profile and auth state
- Toast notifications for signup, login, and logout actions
- Responsive layout matching the provided screenshots

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- React Router DOM
- Redux Toolkit + React Redux
- React Hot Toast

## Run Locally

1. Install dependencies:

	npm install

2. Start development server:

	npm run dev

3. Build production bundle:

	npm run build

4. Run lint checks:

	npm run lint

## Project Structure

- src/App.jsx: Route definitions
- src/component: All page and shared UI components
- src/store: Redux auth slice and store setup
- src/assets: Static assets (including default profile image)

## Auth Flow

- Signup saves user profile and authenticates user
- Login authenticates user and preserves stored profile fields
- Logout returns to landing page while preserving stored profile details
- Dashboard reads profile data from Redux/local storage
