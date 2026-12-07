# Portfolio

A metro-station portfolio built with React, Vite and Firebase.

```
npm install
npm run dev
```

## Make it yours

1. Edit `src/content.js`. All your text, projects, skills and links are there.
2. Edit the title and description in `index.html` (search engines read these).
3. Optional: put `resume.pdf` in `public/` and set `resume: '/resume.pdf'`.
4. Optional: put screenshots in `public/` and set `image` on a project (see the examples in `content.js`) to replace its poster.

Colours and fonts are variables at the top of `src/styles/base.css`.
Each section has its own stylesheet in `src/styles/`.

## Connect Firebase

The guestbook and contact form need this. Until then the guestbook is closed
and the contact form opens the visitor's mail app.

1. Create a project at https://console.firebase.google.com and add a Web app.
2. Create a Firestore database in production mode.
3. Copy `.env.example` to `.env.local` and paste in the Web app's values.
4. Restart `npm run dev`.

Then publish the site and the security rules:

```
npx firebase-tools login
npm run deploy
```

The forms are refused by Firestore until the rules in `firestore.rules` are deployed.

- Contact messages arrive in the `messages` collection. Read them in the Firebase
  console; the site does not email you.
- Delete unwanted guestbook notes from the `guestbook` collection in the console.
- The rules limit what can be written, not how often. If you get spam, turn on
  Firebase App Check.
