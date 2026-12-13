# Kya Banana Hai — setup

This is a small Progressive Web App starter for your shared family kitchen planner.

## Firebase project already configured
The Firebase web configuration for project `kya-banana-hai-8b8d7` is already inserted in `index.html`.

## Important Firebase setup
1. Authentication: Email/Password provider must be enabled. Create one user for each spouse.
2. Firestore database: create it in Production mode.
3. Firestore Rules: publish the rules below (matching the app's `our-home` household path):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /households/{householdId}/{document=**} {
      allow read, write: if request.auth != null
        && householdId == 'our-home';
    }
  }
}
```

## Publish the app
The app files must be hosted on an HTTPS static host (for example GitHub Pages). Upload all files in this folder to the repository root and enable GitHub Pages from Settings > Pages > Deploy from a branch > main > /(root). Open the generated Pages address on each phone.

## Add to Android home screen
Open the hosted app in Chrome, sign in, tap Chrome's ⋮ menu, then choose **Add to Home screen** or **Install app**.

## Current features
- Separate email/password sign-ins for both users.
- Shared dishes and ingredient lists.
- Date-wise meal planning.
- Generate a consolidated shopping list from planned dishes.
- Tick off purchased items; changes sync live.
- Firestore offline persistence is enabled where supported.

Keep the Firestore rules restricted to authenticated users. Do not publish the app with open read/write rules.
