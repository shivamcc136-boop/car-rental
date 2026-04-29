# 📊 ADMIN & USER DASHBOARDS GUIDE

Complete guide to using the Admin Dashboard and User Dashboard in Zeal Rentals.

---

## 🔑 ACCESSING THE DASHBOARDS

### Admin Dashboard
**URL:** `admin-dashboard.html`
**Access:** 
- Direct link: `admin-dashboard.html`
- From website: Add admin login button
- Features: Full control over cars, bookings, users, reviews

### User Dashboard
**URL:** `user-dashboard.html`
**Access:**
- After booking completion
- From user profile link
- Features: View bookings, manage profile, track spending

---

## 👨‍💼 ADMIN DASHBOARD

### Overview
Complete management system for Zeal Rentals business operations.

### Dashboard Sections

#### 1. **Dashboard (Home)**
Main dashboard with key metrics:
- **Total Cars** - All vehicles in system
- **Total Bookings** - All bookings ever made
- **Pending Bookings** - Awaiting confirmation
- **Total Revenue** - From confirmed bookings

**Recent Bookings Table:**
- View last 5 bookings
- Quick status check
- Edit booking action

#### 2. **Manage Cars (🚙)**
Full vehicle management system:

**Features:**
- ➕ **Add New Car** - Add vehicle with:
  - Car Name
  - Brand
  - Price per Day
  - Image URL
  - Description
  - Transmission type
  - Fuel type
  
- 🔍 **Search Cars** - Find by name or brand
- ✏️ **Edit Car** - Update car details
- 🗑️ **Delete Car** - Remove from inventory
- View all cars in table format

**Table Columns:**
- ID
- Name
- Brand
- Price/Day
- Status
- Actions (Edit, Delete)

#### 3. **Bookings (📅)**
Manage all reservations:

**Features:**
- View all bookings
- Filter by status:
  - Pending
  - Confirmed
  - Completed
  - Cancelled
  
- **Update Status** - Change booking status
- **Confirm Booking** - Approve pending bookings
- Track booking details:
  - Customer name & email
  - Car details
  - Dates
  - Amount

**Table Columns:**
- Booking ID
- Customer Name
- Email
- Car Name
- Pickup Date
- Status (badge)
- Total Amount
- Actions

#### 4. **Users (👥)**
Customer management:

**Features:**
- View all registered users
- Track customer info:
  - Name
  - Email
  - Phone
  - Number of bookings
  - Total spent
  - Join date

- Identify loyal customers
- Track spending patterns

#### 5. **Reviews (⭐)**
Customer feedback management:

**Features:**
- View all customer reviews
- See rating (1-5 stars)
- Read review comments
- Track review dates
- Identify popular/problem cars

**Display includes:**
- Customer name
- Rating (visual stars)
- Review text
- Car ID reviewed

#### 6. **Analytics (📈)**
Business insights:

**Features:**
- Booking Success Rate (95%)
- Average Rating (4.8/5)
- Customer Satisfaction (98%)
- Monthly Growth (+25%)
- Chart placeholder for graphs

### Admin Features

**Real-time Updates:**
- Data refreshes every 30 seconds
- Current time display
- Live booking updates

**Sidebar Navigation:**
- Quick access to all sections
- Active section indicator
- Logout option

**Modal Dialogs:**
- Add/Edit car form
- Update booking modal
- Clean user interface

---

## 👤 USER DASHBOARD

### Overview
Personal dashboard for customers to manage their rentals.

### Dashboard Sections

#### 1. **Welcome Section**
Personalized greeting with user's name and overview message.

#### 2. **Your Stats (📊)**
Quick statistics:
- **Total Bookings** - All bookings made
- **Total Spent** - Sum of all bookings
- **Active Rentals** - Current ongoing rentals
- **Loyalty Points** - Earned from spending ($10 = 1 point)

#### 3. **Profile Information (👤)**
User profile details:
- Full Name
- Email
- Phone Number
- Member Since (join date)
- **Edit Profile Button** - Update information

**Edit Profile Modal:**
- Full Name
- Email Address
- Phone Number
- Address (optional)
- City (optional)

#### 4. **Your Bookings (📅)**
Complete booking management with tabs:

**Tabs:**
- **All** - All bookings
- **Active** - Confirmed & pending bookings
- **Completed** - Finished rentals
- **Cancelled** - Cancelled bookings

**Booking Card Shows:**
- Car name with brand
- Pickup location
- Rental dates
- Total price
- Current status (color-coded badge)

**Booking Actions:**
- 👁️ **View Details** - See full booking information
- ✏️ **Edit** - Modify dates/details (if pending/confirmed)
- ❌ **Cancel** - Cancel booking (if pending/confirmed)
- 📄 **Invoice** - Download PDF receipt

**Status Colors:**
- 🟨 **Pending** - Yellow (awaiting approval)
- 🟢 **Confirmed** - Green (approved)
- 🔵 **Completed** - Blue (finished)
- 🔴 **Cancelled** - Red (cancelled)

#### 5. **Help Section (❓)**
Support information:
- **Modify Booking** - How to edit
- **Cancel Reservation** - Refund policy (24h before pickup)
- **Contact Support** - Support email & phone
- **View Invoice** - Download receipts

---

## 🔄 INTEGRATION WITH BOOKING

### After Booking Completion

**Current Flow:**
1. User fills booking form
2. Submits booking
3. Success modal appears
4. Returns to home

**Enhanced Flow (Recommended):**
1. User fills booking form
2. Submits booking
3. Saves user data to localStorage:
   ```javascript
   localStorage.setItem('userName', name);
   localStorage.setItem('userEmail', email);
   localStorage.setItem('userPhone', phone);
   sessionStorage.setItem('userBookings', JSON.stringify([booking]));
   ```
4. Redirects to user dashboard
5. User can see their booking immediately

**Update booking.html:**
```javascript
// After successful booking:
localStorage.setItem('userName', formData.name);
localStorage.setItem('userEmail', formData.email);
localStorage.setItem('userPhone', formData.phone);
sessionStorage.setItem('userBookings', JSON.stringify([bookingData]));

// Redirect to dashboard:
setTimeout(() => {
    window.location.href = 'user-dashboard.html';
}, 2000);
```

---

## 🔐 AUTHENTICATION (Optional)

### Simple Authentication Method

**Add to your site:**

```html
<!-- Add login modal to index.html -->
<div id="loginModal" class="modal">
  <form id="loginForm">
    <input type="email" id="adminEmail" placeholder="Admin Email" required>
    <input type="password" id="adminPassword" placeholder="Password" required>
    <button type="submit">Login as Admin</button>
  </form>
</div>
```

**JavaScript:**
```javascript
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const email = document.getElementById('adminEmail').value;
  const password = document.getElementById('adminPassword').value;
  
  // Simple check (in production use proper authentication)
  if (email === 'admin@zealrentals.com' && password === 'admin123') {
    sessionStorage.setItem('isAdmin', 'true');
    window.location.href = 'admin-dashboard.html';
  } else {
    alert('Invalid credentials');
  }
});
```

**Protect admin-dashboard.html:**
```javascript
// At start of admin-dashboard.html script:
if (sessionStorage.getItem('isAdmin') !== 'true') {
    alert('Admin access required');
    window.location.href = 'index.html';
}
```

---

## 📱 RESPONSIVE DESIGN

### Mobile Optimization
- **Desktop (1200px+)**: Full layout with sidebar
- **Tablet (768px-1199px)**: Adjusted grid layout
- **Mobile (<768px)**: 
  - Single column layout
  - Stacked navigation
  - Full-width cards
  - Touch-friendly buttons

### Mobile Admin Dashboard
- Sidebar becomes full-width
- Stats grid: single column
- Tables: Smaller fonts
- Easy navigation

### Mobile User Dashboard
- Single column cards
- Touchable buttons
- Vertical tabs
- Full-width modals

---

## 🔌 SUPABASE INTEGRATION

### Admin Dashboard + Supabase

**In admin-dashboard.html:**

```javascript
// Fetch cars from Supabase:
const response = await fetch(
  'https://your-project.supabase.co/rest/v1/cars',
  {
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Content-Type': 'application/json'
    }
  }
);
const cars = await response.json();
```

**Available Operations:**
- GET /rest/v1/cars - Fetch all cars
- GET /rest/v1/bookings - Fetch all bookings
- GET /rest/v1/reviews - Fetch all reviews
- POST /rest/v1/cars - Add new car
- PATCH /rest/v1/bookings/:id - Update booking
- DELETE /rest/v1/cars/:id - Delete car

### User Dashboard + Supabase

**Fetch user bookings:**
```javascript
const email = userEmail;
const response = await fetch(
  `https://your-project.supabase.co/rest/v1/bookings?email=eq.${email}`,
  {
    headers: {
      'apikey': SUPABASE_ANON_KEY
    }
  }
);
const bookings = await response.json();
```

---

## 📊 DATA STORAGE

### localStorage (Persistent)
Survives browser restart:
- `userName` - User's full name
- `userEmail` - User's email
- `userPhone` - User's phone

```javascript
localStorage.setItem('userName', 'John Doe');
localStorage.getItem('userName'); // 'John Doe'
localStorage.removeItem('userName');
```

### sessionStorage (Session-based)
Cleared when browser closes:
- `userBookings` - Current user's bookings
- `isAdmin` - Admin login status

```javascript
sessionStorage.setItem('userBookings', JSON.stringify(bookings));
const bookings = JSON.parse(sessionStorage.getItem('userBookings'));
```

---

## 🎨 CUSTOMIZATION

### Change Colors
Update CSS variables in dashboard HTML files:

```css
:root {
    --primary-color: #2563eb;      /* Blue */
    --secondary-color: #1e40af;    /* Dark Blue */
    --accent-color: #f59e0b;       /* Orange */
}
```

### Change Sidebar Colors (Admin)
```css
.admin-sidebar {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    /* Change these colors */
}
```

### Add More Tabs (User)
```html
<button class="tab-btn" onclick="switchTab('custom')">Custom Tab</button>
<div id="custom-tab" class="tab-content">
    <!-- Your content -->
</div>
```

---

## 🐛 COMMON ISSUES

### Issue: Data not loading in Admin Dashboard
**Solution:**
1. Check SUPABASE_URL and SUPABASE_ANON_KEY in app.js
2. Verify tables exist in Supabase
3. Check browser console for errors (F12)
4. Make sure data was inserted into tables

### Issue: User Dashboard shows no bookings
**Solution:**
1. Check sessionStorage has userBookings
2. Verify email matches in filter
3. Check Supabase bookings table has data
4. Clear browser data and try again

### Issue: Modal not appearing
**Solution:**
1. Make sure modal HTML is in file
2. Check modal has `modal-overlay` class
3. Verify JavaScript classList.add('active') is called
4. Check CSS `display: flex` for `.modal-overlay.active`

### Issue: Data not refreshing
**Solution:**
1. Manual refresh: Press F5 in browser
2. Check auto-refresh interval (default 30s for admin, 60s for user)
3. Close and reopen browser
4. Check Supabase connection status

---

## 📋 CHECKLIST FOR DEPLOYMENT

- [ ] Admin dashboard created (admin-dashboard.html)
- [ ] User dashboard created (user-dashboard.html)
- [ ] Both dashboards styled with CSS
- [ ] Supabase integration configured
- [ ] localStorage setup for user data
- [ ] sessionStorage setup for bookings
- [ ] Modal functionality works
- [ ] Responsive design tested on mobile
- [ ] Data loads from Supabase
- [ ] Charts can be added (optional)
- [ ] Admin authentication implemented
- [ ] User logout functionality works

---

## 🚀 NEXT FEATURES TO ADD

1. **Charts & Graphs** - Add Chart.js for analytics
2. **Email Notifications** - Notify on booking/status changes
3. **Payment Integration** - Stripe/PayPal integration
4. **SMS Updates** - Send SMS confirmations
5. **Document Upload** - License/ID verification
6. **Ratings & Reviews** - Leave reviews on rented cars
7. **Insurance Options** - Add insurance to bookings
8. **Loyalty Program** - Points system with rewards
9. **Advanced Analytics** - Revenue reports, trends
10. **Mobile App** - React Native app for mobile

---

**Your dashboards are now ready to use! 🎉**
