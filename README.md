# UCC Shuttle: setup (about 30 minutes, free)

## A. Create Firebase
1. Go to console.firebase.google.com, sign in, Add project (name: ucc-shuttle). Turn Analytics off.
2. Build > Realtime Database > Create database (any region, start in locked mode).
3. Rules tab: paste the contents of database.rules.json, Publish.
4. Build > Authentication > Get started > Email/Password > Enable. Users tab > Add user: create one account per driver.
5. Project settings (gear) > Your apps > Web (</>) > register app. Copy the firebaseConfig values into config.js.

## B. Fix your data in config.js
- Correct each stop's lat/lng (right-click the spot on openstreetmap.org > Show address).
- Replace the sample SCHEDULE with the real timetable.

## C. Deploy
npm install -g firebase-tools
firebase login
firebase init   (choose Hosting and Database; keep existing files; public directory ".")
firebase deploy
You get https://YOUR_PROJECT.web.app (HTTPS, needed for GPS).

## D. Use it
- Students open the link, then browser menu > Add to Home Screen.
- Drivers open /driver.html, sign in, pick a shuttle, tap Start trip, allow location.
- Read feedback in Firebase console > Realtime Database > feedback.

## E. Test before launch
Run one shuttle for 1-2 weeks. Check GPS accuracy at every stop and battery use.
