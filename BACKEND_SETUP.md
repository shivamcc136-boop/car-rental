# 🚀 SUPABASE & BACKEND SETUP GUIDE

Complete guide to set up Supabase database and optional Node.js backend server for Zeal Rentals.

## 📋 Table of Contents

1. [Supabase Setup](#supabase-setup)
2. [Database Configuration](#database-configuration)
3. [Optional Node.js Backend](#optional-nodejs-backend)
4. [Environment Variables](#environment-variables)
5. [API Endpoints](#api-endpoints)
6. [Deployment](#deployment)

---

## 🔧 SUPABASE SETUP

### Step 1: Create Supabase Account

1. Visit [https://supabase.com](https://supabase.com)
2. Click **"Start your project"** or **"Sign Up"**
3. Sign in with:
   - Email & password
   - GitHub account
   - Google account

### Step 2: Create New Project

1. Click **"New Project"**
2. Enter:
   - **Project Name**: `Zeal Rentals`
   - **Database Password**: Create a strong password
   - **Region**: Choose closest to you
3. Click **"Create new project"**
4. Wait for database initialization (2-3 minutes)

### Step 3: Get Your Credentials

1. Go to **Settings > API** (left sidebar)
2. Under **Project URL** - Copy your URL
3. Under **API KEYS**:
   - Copy **`anon` public key** - Safe for frontend
   - Copy **`service_role` key** - For backend only

**Save these values!** You'll need them in configuration.

---

## 💾 DATABASE CONFIGURATION

### Option 1: Import SQL Script (Recommended)

**Step 1: Open SQL Editor**

1. In Supabase dashboard, click **"SQL Editor"** (left sidebar)
2. Click **"New Query"**

**Step 2: Copy SQL Script**

1. Open the file: `SUPABASE_SETUP.sql` (in your project folder)
2. Copy **all** the content

**Step 3: Execute Script**

1. Paste the SQL into Supabase SQL Editor
2. Click **"Run"** button
3. Check for success message at bottom

✓ Tables created
✓ Sample data inserted
✓ Indexes created
✓ Row Level Security enabled

### Option 2: Manual Table Creation

If you prefer creating tables manually:

**Create Cars Table:**

1. Click **"Table Editor"** (left sidebar)
2. Click **"Create a new table"**
3. Table name: `cars`
4. Add columns:
   - `id` (int, primary key, auto increment)
   - `name` (text)
   - `brand` (text)
   - `price_per_day` (numeric)
   - `image_url` (text)
   - `description` (text)
   - `transmission` (text)
   - `fuel_type` (text)
5. Click **"Save"**

**Create Bookings Table:**

1. Click **"Create a new table"**
2. Table name: `bookings`
3. Add columns:
   - `id` (int, primary key)
   - `car_id` (int, foreign key → cars.id)
   - `name` (text)
   - `email` (text)
   - `phone` (text)
   - `pickup_date` (date)
   - `return_date` (date)
   - `pickup_location` (text)
   - `car_name` (text)
   - `total_price` (numeric)
   - `booking_status` (text, default: 'pending')
   - `created_at` (timestamp)
4. Click **"Save"**

**Insert Sample Data:**

1. Click on `cars` table
2. Click **"Insert row"**
3. Fill in car details:
   - Toyota Camry | Toyota | 50 | ...
   - Honda Civic | Honda | 45 | ...
   - (Add all 6 sample cars)

---

## 🔑 ENVIRONMENT VARIABLES

### Step 1: Create .env File

1. In your `car rental` folder, create a file named `.env`
2. Copy content from `.env.example`
3. Replace placeholders with your credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-actual-anon-key-here
VITE_APP_ENV=development
VITE_DEBUG=true
```

**Example:**
```env
VITE_SUPABASE_URL=https://xyzabc123.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_APP_ENV=development
VITE_DEBUG=true
```

### Step 2: Update Frontend Code

In `app.js`, look for:

```javascript
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-public-key';
```

Replace with your actual values:

```javascript
const SUPABASE_URL = 'https://xyzabc123.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
```

### Step 3: Security Best Practices

✅ **Safe:**
- Frontend: Use **anon public key** ✓
- Environment variables in `.env` ✓

❌ **Never do this:**
- Expose service_role key in frontend ✗
- Commit `.env` file to git ✗
- Share keys in messages ✗

**Add to .gitignore:**
```
.env
.env.local
node_modules/
.DS_Store
```

---

## 🚀 OPTIONAL NODE.JS BACKEND

Use this for **enhanced security** and **advanced features**.

### What is the Backend For?

- **Server-side validation** of bookings
- **Protected API endpoints** with authentication
- **Email notifications**
- **Payment processing**
- **Data analytics**
- **Rate limiting**

### Installation Steps

**Step 1: Install Node.js**

1. Download from [https://nodejs.org](https://nodejs.org)
2. Install LTS version
3. Verify installation:

```bash
node --version
npm --version
```

**Step 2: Install Backend Dependencies**

1. Open terminal in your `car rental` folder
2. Run:

```bash
npm install
```

This installs:
- express (web framework)
- cors (cross-origin requests)
- dotenv (environment variables)
- @supabase/supabase-js (Supabase client)

**Step 3: Create Backend .env**

1. Create `.env` file in the project folder
2. Add:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
PORT=3000
```

**Important:** Use **service_role key** for backend, not anon key!

**Step 4: Start Server**

```bash
npm start
```

You should see:
```
✓ Server running on: http://localhost:3000
✓ Database: Connected to Supabase
```

**Step 5: Update Frontend**

In `app.js`, change API base URL:

```javascript
// OLD (direct Supabase)
const SUPABASE_URL = 'https://xyzabc.supabase.co';

// NEW (via backend)
const API_URL = 'http://localhost:3000/api';
```

---

## 📡 API ENDPOINTS

### Using Backend Server

#### 1. Get All Cars
```
GET http://localhost:3000/api/cars
Query: ?brand=Toyota&minPrice=30&maxPrice=100

Response:
{
  "success": true,
  "data": [...],
  "count": 6
}
```

#### 2. Get Single Car
```
GET http://localhost:3000/api/cars/1
```

#### 3. Get Car Brands
```
GET http://localhost:3000/api/brands
```

#### 4. Create Booking
```
POST http://localhost:3000/api/bookings

Body:
{
  "car_id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "pickup_date": "2024-05-01",
  "return_date": "2024-05-05",
  "pickup_location": "City Center",
  "car_name": "Toyota Camry",
  "total_price": 250
}
```

#### 5. Get User Bookings
```
GET http://localhost:3000/api/bookings?email=john@example.com
```

#### 6. Update Booking Status
```
PATCH http://localhost:3000/api/bookings/1

Body:
{
  "booking_status": "confirmed"
}
```

#### 7. Cancel Booking
```
DELETE http://localhost:3000/api/bookings/1
```

#### 8. Create Review
```
POST http://localhost:3000/api/reviews

Body:
{
  "car_id": 1,
  "user_name": "John",
  "rating": 5,
  "review_text": "Great car!"
}
```

#### 9. Get Car Reviews
```
GET http://localhost:3000/api/cars/1/reviews
```

---

## 🌐 DEPLOYMENT

### Deploy Frontend

**Option 1: GitHub Pages**
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
# Enable Pages in Settings
```

**Option 2: Netlify**
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your folder
3. Done! ✓

**Option 3: Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Import folder
3. Done! ✓

### Deploy Backend (Node.js)

**Option 1: Railway.app (Easiest)**
```bash
npm install -g railway
railway login
railway init
railway deploy
```

**Option 2: Heroku**
1. Install Heroku CLI
2. `heroku login`
3. `heroku create your-app-name`
4. `git push heroku main`

**Option 3: render.com**
1. Connect GitHub repo
2. Select branch
3. Deploy!

### Update Production URLs

After deployment, update in `app.js`:

```javascript
// Development
const API_URL = 'http://localhost:3000/api';

// Production
const API_URL = 'https://your-backend.railway.app/api';
```

---

## ✅ Verification Checklist

- [ ] Supabase account created
- [ ] Database tables created (cars, bookings)
- [ ] Sample cars data inserted
- [ ] SUPABASE_URL copied to `.env`
- [ ] SUPABASE_ANON_KEY copied to `.env`
- [ ] `.gitignore` includes `.env`
- [ ] Frontend loads cars successfully
- [ ] Booking form works
- [ ] (Optional) Backend installed with `npm install`
- [ ] (Optional) Backend runs with `npm start`

---

## 🆘 Troubleshooting

### Cars not loading?
- Check SUPABASE_URL is correct (no typos)
- Check SUPABASE_ANON_KEY is correct
- Open browser console (F12) for error messages
- Check Supabase status at https://status.supabase.com

### Backend connection fails?
- Make sure backend is running: `npm start`
- Check PORT 3000 is available
- Check firewall settings
- Use `http://localhost:3000/api/health` to test

### Database errors?
- Go to Supabase > SQL Editor
- Run: `SELECT * FROM cars;`
- Check table structure matches schema

### Environment variables not loading?
- Make sure file is named `.env` (not `.env.txt`)
- Restart server after changing `.env`
- Check syntax (no extra quotes)

---

## 📚 Additional Resources

- **Supabase Docs**: https://supabase.com/docs
- **Express.js Docs**: https://expressjs.com
- **REST API Guide**: https://restfulapi.net
- **Node.js Guide**: https://nodejs.org/docs

---

**Your Zeal Rentals platform is now production-ready! 🎉**
