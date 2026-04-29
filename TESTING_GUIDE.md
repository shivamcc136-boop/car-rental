# 🧪 TESTING & TROUBLESHOOTING GUIDE

Complete guide to test your Zeal Rentals setup and fix common issues.

---

## ✅ VERIFICATION STEPS

### Step 1: Test Website Loads

1. Open `index.html` in browser
2. Check:
   - [ ] Navigation bar visible
   - [ ] Hero section shows
   - [ ] Search form displays
   - [ ] Footer appears

**If not working:**
- Check all files are in same folder
- Clear browser cache (Ctrl+Shift+Delete)
- Try different browser

---

### Step 2: Test Sample Data

1. Go to Cars page
2. Check:
   - [ ] "Featured Vehicles" shows 3-6 cars
   - [ ] Car cards display image, name, brand, price
   - [ ] Filters work (brand dropdown, price slider)
   - [ ] "Book Now" buttons exist

**If cars don't show:**
```javascript
// Open browser console (F12 > Console)
// Run this to test:
console.log('Sample cars:', SAMPLE_CARS);
```

If cars array is empty or undefined:
- Check `app.js` file exists
- Check SAMPLE_CARS is defined
- Refresh page with Ctrl+F5

---

### Step 3: Test Booking Form

1. Click "Book Now" on any car
2. Check:
   - [ ] Car details show on right
   - [ ] All form fields present
   - [ ] Cost calculation updates
   - [ ] Submit button clickable

**Test form validation:**
```javascript
// Console:
// Leave name blank, try to submit
// Should show error
```

---

### Step 4: Test Supabase Connection

**Method 1: Check Console**

1. Open browser Console (F12 > Console tab)
2. Look for:
   ```
   ⚠ Using sample data: Supabase not configured
   ```
   This means credentials aren't set yet (normal)

3. Or look for:
   ```
   ✓ Connected to Supabase
   ```
   This means connection successful!

**Method 2: Test Credentials**

Paste in console:
```javascript
fetch('https://your-project.supabase.co/rest/v1/cars', {
  headers: {
    'apikey': 'your-anon-key',
    'Content-Type': 'application/json'
  }
})
.then(r => r.json())
.then(data => console.log('Data:', data))
.catch(err => console.error('Error:', err))
```

Expected result:
```
Data: [{id: 1, name: "Toyota Camry", ...}, ...]
```

---

## 🐛 TROUBLESHOOTING

### Issue: "Cars not loading from Supabase"

**Check 1: Verify credentials**
```javascript
// In app.js, these should be your actual values:
console.log('URL:', SUPABASE_URL);
console.log('Key:', SUPABASE_ANON_KEY);
// Should show actual values, not placeholders
```

**Check 2: Verify database tables exist**

In Supabase:
1. Click "Table Editor" (left sidebar)
2. Should see `cars` table
3. Click on it - should show your cars data

If no `cars` table:
1. Go to "SQL Editor"
2. Copy entire `SUPABASE_SETUP.sql` file
3. Paste in SQL Editor
4. Click "Run"

**Check 3: Test API directly**

In browser console:
```javascript
const url = 'https://your-project.supabase.co/rest/v1/cars';
const key = 'your-anon-key';

fetch(url, {
  headers: {
    'apikey': key,
    'Authorization': 'Bearer ' + key
  }
})
.then(r => {
  console.log('Status:', r.status);
  return r.json();
})
.then(data => console.log('Cars:', data))
.catch(err => console.error('Error:', err))
```

Expected status: `200`
Expected data: Array of car objects

**Common errors:**
- `401 Unauthorized` → Wrong anon key
- `403 Forbidden` → RLS policy blocking access
- `404 Not Found` → Wrong URL or table doesn't exist

---

### Issue: "Bookings not saving to database"

**Check 1: Table exists**

In Supabase Table Editor:
- [ ] `bookings` table exists
- [ ] Has columns: id, car_id, name, email, phone, pickup_date, return_date, pickup_location, car_name, total_price, booking_status

If missing: Run `SUPABASE_SETUP.sql` again

**Check 2: Test booking creation**

In browser console:
```javascript
const booking = {
  car_id: 1,
  name: "Test User",
  email: "test@example.com",
  phone: "+1234567890",
  pickup_date: "2024-05-01",
  return_date: "2024-05-05",
  pickup_location: "City Center",
  car_name: "Toyota Camry",
  total_price: 250,
  booking_status: "pending"
};

fetch('https://your-project.supabase.co/rest/v1/bookings', {
  method: 'POST',
  headers: {
    'apikey': 'your-anon-key',
    'Content-Type': 'application/json',
    'Prefer': 'return=minimal'
  },
  body: JSON.stringify(booking)
})
.then(r => {
  console.log('Status:', r.status);
  if (r.status === 201) console.log('✓ Booking created!');
  else console.error('✗ Failed:', r.status);
})
.catch(err => console.error('Error:', err))
```

Expected status: `201` (Created)

**Check 3: Verify in database**

1. Go to Supabase Table Editor
2. Click `bookings` table
3. Should see your test booking

---

### Issue: "Backend server won't start"

**Check 1: Node.js installed**
```bash
node --version
npm --version
```

Should output versions like `v18.12.0` and `9.2.0`

If not: Download from https://nodejs.org

**Check 2: Dependencies installed**
```bash
npm install
```

Should create `node_modules` folder

**Check 3: .env file exists**

In project folder, must have `.env` with:
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
PORT=3000
```

**Check 4: Start server**
```bash
npm start
```

Should see:
```
✓ Server running on: http://localhost:3000
```

If fails:
- [ ] Port 3000 already in use? Change to 3001 in `.env`
- [ ] SUPABASE credentials wrong? Check .env file
- [ ] Files corrupted? Re-download server.js

**Check 5: Test backend**

In browser, go to:
```
http://localhost:3000/api/health
```

Should see:
```json
{
  "status": "OK",
  "message": "Zeal Rentals API is running"
}
```

---

### Issue: "Getting CORS errors"

Error looks like:
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**

The backend server includes CORS. Just make sure:

1. Backend is running: `npm start`
2. Frontend uses backend URL: `http://localhost:3000/api`
3. CORS headers in `server.js` include your domain

For production:
```javascript
// In server.js, update CORS:
app.use(cors({
  origin: [
    'http://localhost:5500',
    'https://yourdomain.com',  // Add your domain
    'https://www.yourdomain.com'
  ]
}));
```

---

### Issue: "Styling looks broken"

**Check 1: CSS file exists**
- [ ] `style.css` in same folder as HTML files

**Check 2: CSS file linked correctly**

In HTML files, should have:
```html
<link rel="stylesheet" href="style.css">
```

**Check 3: Clear cache**
```
Ctrl + Shift + Delete  (Windows)
Cmd + Shift + Delete   (Mac)
```

**Check 4: Browser compatibility**
- Works in: Chrome, Firefox, Safari, Edge
- Requires modern browser (2020 or newer)

---

### Issue: "Date picker not working"

Check 1: Browser supports date input
- Modern browsers support `<input type="date">`
- If using very old browser, might not work

Check 2: Set minimum date:
```javascript
// In index.html or booking.html
const today = new Date().toISOString().split('T')[0];
document.getElementById('pickup-date').min = today;
```

---

### Issue: "Mobile layout looks wrong"

Check 1: Viewport meta tag exists

In HTML `<head>`:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

Check 2: Test responsive design
- Press F12 in browser
- Click device toolbar (mobile icon)
- Select different devices
- Check each page

Check 3: Common mobile issues:
- Text too small? → CSS might need adjustment
- Buttons too small? → Touch target needs 44px minimum
- Form fields cut off? → Container width needs max-width limit

---

## 🧪 MANUAL TESTING CHECKLIST

### Homepage Tests
- [ ] Page loads in under 2 seconds
- [ ] Hero image visible (or gradient background)
- [ ] Search form displays all fields
- [ ] Featured cars section shows cars
- [ ] Hover effects work on buttons
- [ ] About section readable
- [ ] Contact info displays
- [ ] Footer appears at bottom
- [ ] Navigation links work

### Car Listing Page Tests
- [ ] All cars load
- [ ] Filter by brand works
- [ ] Filter by price works
- [ ] Clear filters button resets
- [ ] Car cards responsive
- [ ] Hover effect on cards
- [ ] Book Now buttons clickable
- [ ] No console errors

### Booking Page Tests
- [ ] Selected car shows
- [ ] All form fields present
- [ ] Form validation works:
  - [ ] Can't submit without name
  - [ ] Can't submit with invalid email
  - [ ] Can't submit with return date before pickup
- [ ] Cost calculation correct
- [ ] Booking submits successfully
- [ ] Success modal appears
- [ ] Back to home button works
- [ ] Booking saves to database

### Responsive Design Tests
- [ ] Desktop (1200px+): Full layout
- [ ] Tablet (768-1199px): 2-column layout
- [ ] Mobile (375-767px): Single column
- [ ] Extra small (320px): Readable, no horizontal scroll

---

## 📊 PERFORMANCE TESTING

### Check Load Time
1. Open DevTools (F12)
2. Go to Network tab
3. Refresh page
4. Check:
   - Total load time: < 3 seconds
   - Largest file: style.css or images
   - No failed requests (404 errors)

### Check Console for Errors
1. Open DevTools Console
2. Look for:
   - ✓ No red error messages
   - ✓ No warnings about missing files
   - ✓ Supabase connection message

### Check Database Performance
1. Fetch 100 cars - should be instant
2. Fetch with filters - should be < 500ms
3. Create booking - should be < 1 second

---

## 🚀 DEPLOYMENT TESTING

Before deploying to production:

- [ ] All links work (no 404s)
- [ ] All images load
- [ ] No console errors
- [ ] Responsive on all devices
- [ ] Forms validate correctly
- [ ] Database operations work
- [ ] No hardcoded local URLs

Update before deployment:
```javascript
// Change from localhost to production URLs
const API_URL = 'https://your-api.example.com/api';
const SUPABASE_URL = 'https://your-project.supabase.co';
```

---

## 📞 If Still Having Issues

1. **Check console errors** (F12 > Console)
   - Copy exact error message
   - Google it with "supabase" or "javascript"

2. **Check network requests** (F12 > Network)
   - Click on request to Supabase
   - Check Status (should be 200 or 201)
   - Check Response tab for data

3. **Check Supabase status**
   - Visit https://status.supabase.com
   - Check if services are down

4. **Restart everything**
   ```bash
   # Close server
   Ctrl + C
   
   # Clear cache
   Ctrl + Shift + Delete
   
   # Restart
   npm start
   ```

5. **Re-read documentation**
   - README.md (overview)
   - BACKEND_SETUP.md (detailed setup)
   - QUICK_START.md (quickstart)

---

**Your Zeal Rentals is now fully tested and ready! 🎉**
