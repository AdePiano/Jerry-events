# 🎊 ጄሪ ኢቨንት ኦርጋናይዘርስ — Full Stack Website
**Jerry Event Organizers | Hossana, Central Ethiopia**

## 📁 Project Structure
```
JerryEvents/
├── index.html           ← Client website (Amharic/English)
├── admin.html           ← Admin dashboard
├── css/style.css        ← All styles
├── js/data.js           ← Translations & data
└── server/
    ├── server.js        ← Node.js backend (Express)
    ├── package.json     ← Dependencies
    └── bookings_db.json ← Auto-created database file
```

## 🚀 HOW TO RUN (Step by Step)

### Option A — With Backend (Full Features)
Open VS Code terminal and run:
```bash
cd server
npm install
node server.js
```
Then open browser: http://localhost:3000
Admin panel:         http://localhost:3000/admin.html

### Option B — Without Backend (Frontend Only)
Open index.html with Live Server as before.
(Booking form still works, just won't save to database)

## ✨ Features Added
1. 🗄️  Backend (Node.js + Express) — saves all bookings
2. 📊  Admin Dashboard — view, confirm, cancel bookings
3. 📱  SMS Notification (simulated) — alerts in terminal
4. 🌐  Amharic / English language switch
5. 📋  Online booking form → saved to database
6. 📍  12 Central Ethiopia locations

## 📱 Real SMS Setup (Africa's Talking)
To activate real SMS in production:
1. Register at https://africastalking.com
2. Get API key
3. In server.js, uncomment the Africa's Talking lines
4. Add your API key and phone number

## 🔜 Next Steps for Real Deployment
- Add password protection to /admin.html
- Deploy to a hosting service (Railway, Render, or VPS)
- Connect real SMS via Africa's Talking
