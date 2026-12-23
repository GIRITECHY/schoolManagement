# School Management System

A Next.js application for school administration, with areas for students, faculty, administrators, and parents. The homepage describes attendance monitoring and analytics, and the app includes an ID card scanner for attendance.

## Getting started

### Requirements

- Node.js and npm

### Install dependencies

```bash
npm ci
```

### Configure Firebase

The app uses Firebase Authentication and Cloud Firestore. `src/config/firebase.ts` reads these environment variables and falls back to the project’s existing Firebase configuration when they’re unset:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

To use a Firebase project you’re authorized to use, set the values in `.env.local`. Git ignores that file, so don’t commit it. These are client-side Firebase settings; don’t put private service-account credentials here.

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available commands

```bash
npm run dev    # Start the development server
npm run build  # Build the production app
npm run start  # Start the production server
npm run lint   # Run ESLint
```
