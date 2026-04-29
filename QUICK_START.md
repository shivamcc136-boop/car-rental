# ⚡ QUICK START GUIDE

Get your Zeal Rentals website up and running in **5 minutes**!

## 🚀 QUICKEST START (Using Sample Data)

**No registration needed! No database setup! Just open and go!**

1. Double-click `index.html` in your folder
2. Website opens in your browser
3. All features work with sample cars
4. Perfect for testing and learning!

**Test the site:**
- Click "Cars" to see car listing
- Try filtering by brand/price
- Click "Book Now" and fill booking form
- See success confirmation

---

## 📊 RECOMMENDED START (With Real Database)

**Takes 10 minutes. Get a real database for bookings.**

### Step 1: Supabase Registration (2 min)

1. Go to https://supabase.com → **"Start your project"**
2. Sign up with email/GitHub
3. Create a new project:
   - Name: `Zeal Rentals`
   - Password: Create one
   - Region: Choose nearest
4. Wait for setup (2-3 minutes)

### Step 2: Copy Your Credentials (2 min)

1. Click **Settings > API** (left sidebar)
2. Copy **Project URL**
3. Copy **anon public key**

### Step 3: Create Database (2 min)

1. Click **SQL Editor**
2. Click **New Query**
3. Open `SUPABASE_SETUP.sql` from your folder
4. Copy all content → Paste in SQL Editor
5. Click **Run**
6. ✓ Done! Tables created with sample data

### Step 4: Configure Website (2 min)

1. Open `app.js` file in text editor
2. Find these lines (near top):
   ```javascript
   const SUPABASE_URL = 'https://your-project.supabase.co';
   const SUPABASE_ANON_KEY = 'your-anon-public-key';
   ```
3. Replace with your actual values:
   ```javascript
   const SUPABASE_URL = 'https://abc123.supabase.co';
   const SUPABASE_ANON_KEY = 'eyJ...';
   ```
4. Save file

### Step 5: Open & Test (1 min)

1. Double-click `index.html`
2. Cars now load from **YOUR database**!
3. Bookings save to **YOUR database**!

---

## 💻 OPTIONAL: Add Backend Server

**For advanced features like email, validation, security.**

### Step 1: Install Node.js

Download from https://nodejs.org (LTS version)

Verify:
```bash
node --version    # Should show v18.x.x or higher
npm --version     # Should show 9.x.x or higher
```

### Step 2: Install Dependencies

Open terminal in your `car rental` folder and run:

```bash
npm install
```

### Step 3: Create Backend .env

Create `.env` file and add:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
PORT=3000
```

(Service key: Supabase Settings > API > service_role)

### Step 4: Start Backend

```bash
npm start
```

You should see:
```
✓ Server running on: http://localhost:3000
✓ Database: Connected to Supabase
```

### Step 5: Update Frontend

In `app.js`, add after the constants:

```javascript
// Using backend server instead
const USE_BACKEND = true;
const API_URL = 'http://localhost:3000/api';
```

Then update `fetchCarsFromSupabase()`:

```javascript
async function fetchCarsFromSupabase() {
  try {
    const response = await fetch(`${API_URL}/cars`);
    return await response.json();
  } catch (error) {
    console.error('Error:', error);
    return SAMPLE_CARS;
  }
}
```

---

## 📁 File Structure

```
car-rental/
├── index.html              # Homepage
├── cars.html              # Car listing
├── booking.html           # Booking form
├── style.css              # All styling
├── app.js                 # Frontend logic
├── server.js              # Backend (optional)
├── package.json           # Node dependencies (optional)
├── .env.example           # Configuration template
├── .env                   # Your actual credentials (don't share!)
├── .gitignore             # Files to ignore in git
├── README.md              # Full documentation
├── SUPABASE_SETUP.sql     # Database setup script
├── BACKEND_SETUP.md       # Backend detailed guide
└── QUICK_START.md         # This file
```

---

## 🔐 Security Checklist

- [ ] `.env` file created (never commit this!)
- [ ] Only `anon` key in frontend app.js
- [ ] Service role key only in backend `.env`
- [ ] `.gitignore` includes `.env`
- [ ] Don't share your `.env` or credentials

---

## 🆘 Common Issues

### "Cars not loading"
→ Check SUPABASE_URL and SUPABASE_ANON_KEY in app.js

### "Bookings not saving"
→ Check that `bookings` table exists in Supabase

### "Backend won't connect"
→ Make sure `npm start` is running in another terminal

### "Port 3000 already in use"
→ Change PORT in `.env` to 3001 or 3002

---

## 📞 Need Help?

1. **Check console errors**: Press F12 in browser, go to Console tab
2. **Read BACKEND_SETUP.md**: Full detailed guide
3. **Read README.md**: Complete documentation
4. **Check Supabase docs**: https://supabase.com/docs

---

## 🎯 Next Steps

1. ✅ Test with sample data (no setup)
2. ✅ Add real database (with Supabase)
3. ✅ Deploy online (GitHub Pages/Netlify/Vercel)
4. ✅ Add backend server (optional, for security)
5. ✅ Customize colors and content

---

**You're all set! Happy coding! 🚗💨**
