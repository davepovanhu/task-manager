# Task Manager App

A mobile task management app built with React Native (TypeScript), Firebase Auth, and Firestore. Users can sign up/login, CRUD tasks with priorities, and view stats. Offline support via Firebase.

## Setup Steps
1. Clone repo: `git clone <repo-url>`
2. Install: `npm install`
3. Add `.env` with Firebase config (see env example above).
4. Run: `expo start --ios` (test on Expo Go iOS).
5. Test: `npm test`

## Design Decisions & Tradeoffs
- React Native over web React for mobile focus (responsive on iOS/Android).
- TypeScript for type safety.
- React Native Paper for polished UI.
- Firebase for serverless: Auth for sessions, Firestore for CRUD with security rules.
- Tradeoff: No Cloud Functions (optional), kept simple.
- Bonus: Priority system, animations, stats dashboard, offline (Firebase syncs on reconnect).
- Firestore structure: Collection `tasks` with fields: title, description, priority, createdAt, updatedAt, userId.

## API Contract (Firestore)
- Collection: /tasks
- Create: addDoc with {title, desc, priority, timestamps, userId}
- Read: query where userId == uid
- Update: updateDoc with new fields + updatedAt
- Delete: deleteDoc

## Deployment Steps
1. `expo login` (create free account).
2. `expo publish` (deploys to Expo servers).
3. Live URL: https://expo.dev/@yourusername/task-manager (scan QR in Expo Go on iOS).
   - Or share the published URL for others to open in Expo Go.

Deployed URL: [Insert your published Expo URL here after running `expo publish`]

## Extras
- Security: Rules restrict to own data.
- Tests: Jest unit tests for components.
- Creative: Added task priorities with colors, dashboard stats.