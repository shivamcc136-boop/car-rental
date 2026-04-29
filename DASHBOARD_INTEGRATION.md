# 🔗 DASHBOARD INTEGRATION GUIDE

Quick guide to integrate Admin and User Dashboards into your Zeal Rentals website.

---

## 📍 HOW TO ACCESS DASHBOARDS

### From Browser Address Bar

**Admin Dashboard:**
```
http://localhost:5500/admin-dashboard.html
or
file:///C:/Users/princ/car%20rental/admin-dashboard.html
```

**User Dashboard:**
```
http://localhost:5500/user-dashboard.html
or
file:///C:/Users/princ/car%20rental/user-dashboard.html
```

---

## 🔌 ADD LINKS TO WEBSITE

### Option 1: Add Admin Login Link to Navigation

**Edit index.html, find the navbar:**

```html
<nav class="navbar">
    <div class="container">
        <div class="nav-logo">
            <h1>Zeal Rentals</h1>
        </div>
        <ul class="nav-menu">
            <li><a href="index.html" class="active">Home</a></li>
            <li><a href="cars.html">Cars</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <!-- ADD THIS LINE -->
            <li><a href="admin-dashboard.html">🔐 Admin</a></li>
        </ul>
    </div>
</nav>
```

### Option 2: Add User Profile Link to Navigation

After booking, add user profile link to navbar:

```html
<!-- Add to navbar -->
<li><a href="user-dashboard.html" id="userProfileLink" style="display: none;">👤 My Dashboard</a></li>

<!-- In JavaScript -->
<script>
    // Show user profile link if logged in
    if (localStorage.getItem('userName')) {
        document.getElementById('userProfileLink').style.display = 'block';
    }
</script>
```

### Option 3: Add Dashboard Button in Footer

**Edit footer in index.html:**

```html
<footer class="footer">
    <div class="container">
        <p>&copy; 2026 Zeal Rentals. All rights reserved.</p>
        <div style="margin-top: 1rem;">
            <a href="admin-dashboard.html" style="color: white; margin-right: 1rem;">Admin Portal</a>
            <a href="user-dashboard.html" style="color: white;">User Dashboard</a>
        </div>
    </div>
</footer>
```

---

## 🔄 REDIRECT AFTER BOOKING

**Edit booking.html, modify the success modal:**

```javascript
// After booking is successful (in booking.html)
function showSuccessModal(bookingData) {
    const bookingId = 'BOOKING' + Date.now();
    
    // Save user data
    localStorage.setItem('userName', bookingData.name);
    localStorage.setItem('userEmail', bookingData.email);
    localStorage.setItem('userPhone', bookingData.phone);
    
    // Save booking to session
    let userBookings = JSON.parse(sessionStorage.getItem('userBookings') || '[]');
    userBookings.push(bookingData);
    sessionStorage.setItem('userBookings', JSON.stringify(userBookings));
    
    // Show modal
    document.getElementById('confirmEmail').textContent = bookingData.email;
    document.getElementById('bookingId').textContent = bookingId;
    document.getElementById('successModal').style.display = 'flex';
    
    // Redirect to dashboard after 3 seconds
    setTimeout(() => {
        window.location.href = 'user-dashboard.html';
    }, 3000);
}
```

**Modify button in success modal:**

```html
<!-- In booking.html success modal -->
<div class="modal-footer">
    <button class="btn btn-primary" onclick="window.location.href='user-dashboard.html'">
        View My Bookings
    </button>
    <button class="btn btn-secondary" onclick="window.location.href='index.html'">
        Back to Home
    </button>
</div>
```

---

## 👤 ADD USER PROFILE DROPDOWN

**Add to navbar in index.html:**

```html
<nav class="navbar">
    <div class="container">
        <div class="nav-logo">
            <h1>Zeal Rentals</h1>
        </div>
        <ul class="nav-menu">
            <li><a href="index.html" class="active">Home</a></li>
            <li><a href="cars.html">Cars</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            
            <!-- User Profile Dropdown -->
            <li style="position: relative;">
                <button id="userMenuBtn" onclick="toggleUserMenu()" style="background: none; border: none; cursor: pointer; font-size: 1.1rem;">
                    <span id="userIcon">👤</span>
                </button>
                <div id="userMenu" class="user-menu" style="display: none; position: absolute; top: 100%; right: 0; background: white; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); min-width: 200px; z-index: 1000;">
                    <a href="user-dashboard.html" style="display: block; padding: 1rem; border-bottom: 1px solid #e5e7eb;">📊 My Dashboard</a>
                    <a href="#" onclick="logoutUser()" style="display: block; padding: 1rem; color: #ef4444;">🚪 Logout</a>
                </div>
            </li>
        </ul>
    </div>
</nav>

<script>
    function toggleUserMenu() {
        const menu = document.getElementById('userMenu');
        menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
    }
    
    function logoutUser() {
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userPhone');
        sessionStorage.removeItem('userBookings');
        location.reload();
    }
    
    // Show user menu if logged in
    window.addEventListener('load', function() {
        if (localStorage.getItem('userName')) {
            document.getElementById('userMenuBtn').style.display = 'inline';
        }
    });
</script>
```

---

## 🔐 ADMIN LOGIN PAGE

**Create new file: admin-login.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Login - Zeal Rentals</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .login-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .login-card {
            background: white;
            padding: 2rem;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            width: 90%;
            max-width: 400px;
        }
        
        .login-card h1 {
            text-align: center;
            color: var(--primary-color);
            margin-bottom: 2rem;
        }
        
        .login-card .form-group {
            margin-bottom: 1.5rem;
        }
    </style>
</head>
<body>
    <div class="login-container">
        <div class="login-card">
            <h1>🔐 Admin Login</h1>
            
            <form id="adminLoginForm">
                <div class="form-group">
                    <label for="adminEmail">Email</label>
                    <input type="email" id="adminEmail" placeholder="admin@zealrentals.com" required>
                </div>
                
                <div class="form-group">
                    <label for="adminPassword">Password</label>
                    <input type="password" id="adminPassword" placeholder="Enter password" required>
                </div>
                
                <button type="submit" class="btn btn-primary" style="width: 100%;">Login to Admin Panel</button>
            </form>
            
            <p style="text-align: center; margin-top: 1.5rem; color: var(--text-light);">
                <a href="index.html">← Back to Website</a>
            </p>
        </div>
    </div>

    <script>
        document.getElementById('adminLoginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('adminEmail').value;
            const password = document.getElementById('adminPassword').value;
            
            // Demo credentials (in production, use proper authentication)
            const validEmails = [
                'admin@zealrentals.com',
                'manager@zealrentals.com'
            ];
            const validPassword = 'admin123456';
            
            if (validEmails.includes(email) && password === validPassword) {
                sessionStorage.setItem('isAdmin', 'true');
                sessionStorage.setItem('adminEmail', email);
                alert('Login successful!');
                window.location.href = 'admin-dashboard.html';
            } else {
                alert('Invalid email or password');
            }
        });
    </script>
</body>
</html>
```

---

## 📂 FILE STRUCTURE

After adding dashboards, your folder looks like:

```
car-rental/
├── index.html
├── cars.html
├── booking.html
├── admin-dashboard.html          ← NEW
├── user-dashboard.html           ← NEW
├── admin-login.html              ← NEW (Optional)
├── style.css
├── app.js
├── config.js
├── server.js
├── package.json
├── .env
├── .gitignore
└── README.md
```

---

## 🚀 QUICK START LINKS

**Homepage Navigation:**
```
Home → admin-dashboard.html (Admin link in navbar)
     → user-dashboard.html (Profile link after login)
     → cars.html → booking.html → user-dashboard.html (after booking)
```

**Direct URLs:**
- Admin: `admin-dashboard.html`
- User: `user-dashboard.html`
- Login: `admin-login.html`

---

## 🔒 SECURITY NOTES

### Admin Dashboard Access

⚠️ **Current:** No password protection (demo mode)

✅ **To Add Protection:**

```javascript
// At start of admin-dashboard.html
if (sessionStorage.getItem('isAdmin') !== 'true') {
    alert('Admin access required. Please log in.');
    window.location.href = 'admin-login.html';
}
```

### Hide Sensitive Admin Link

```html
<!-- Only show admin link if logged in as admin -->
<li id="adminLink" style="display: none;">
    <a href="admin-dashboard.html">🔐 Admin</a>
</li>

<script>
    if (sessionStorage.getItem('isAdmin') === 'true') {
        document.getElementById('adminLink').style.display = 'block';
    }
</script>
```

---

## 📱 RESPONSIVE TESTING

### Test on Different Devices

**Desktop (1200px+):**
- Admin sidebar visible
- Full table layout
- All features accessible

**Tablet (768px-1199px):**
- Sidebar collapses
- Single column layout
- Touch-friendly buttons

**Mobile (<768px):**
- Full screen navigation
- Vertical layout
- Responsive tables
- Easy to navigate

**Test in browser:**
1. Press F12 (Developer Tools)
2. Click device toolbar icon
3. Select different devices
4. Test functionality

---

## 🎯 FEATURES TO TEST

### Admin Dashboard
- [ ] Load all cars from Supabase
- [ ] View statistics (total cars, bookings, revenue)
- [ ] Add new car
- [ ] Edit car details
- [ ] Delete car
- [ ] View all bookings
- [ ] Filter bookings by status
- [ ] Update booking status
- [ ] View all users
- [ ] View customer reviews
- [ ] Access analytics

### User Dashboard
- [ ] Load user profile from localStorage
- [ ] Show user statistics
- [ ] Display bookings from session/Supabase
- [ ] Filter bookings (all, active, completed, cancelled)
- [ ] View booking details
- [ ] Edit profile
- [ ] Download invoice
- [ ] Cancel booking
- [ ] Responsive on mobile

---

## 💡 USAGE TIPS

### For Testing Admin Features
```javascript
// Open browser console, run:
// Create test car
const testCar = {
    name: 'Tesla Model 3',
    brand: 'Tesla',
    price_per_day: 75,
    image_url: 'https://...',
    transmission: 'Automatic',
    fuel_type: 'Electric'
};

// Create test booking
const testBooking = {
    car_id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1-555-1234',
    pickup_date: '2024-06-01',
    return_date: '2024-06-05',
    pickup_location: 'City Center',
    car_name: 'Toyota Camry',
    total_price: 250,
    booking_status: 'pending'
};
```

### For Testing User Features
```javascript
// Save test user data
localStorage.setItem('userName', 'Test User');
localStorage.setItem('userEmail', 'test@example.com');
localStorage.setItem('userPhone', '+1-555-9999');

// Add test bookings
sessionStorage.setItem('userBookings', JSON.stringify([
    {
        id: 1,
        car_name: 'Honda Civic',
        pickup_location: 'Airport',
        pickup_date: '2024-05-15',
        return_date: '2024-05-20',
        total_price: 225,
        booking_status: 'confirmed',
        created_at: '2024-04-24'
    }
]));

// Go to dashboard
window.location.href = 'user-dashboard.html';
```

---

## 🆘 TROUBLESHOOTING LINKS

- **Admin Dashboard Not Loading?** → Check SUPABASE credentials in app.js
- **User Dashboard Shows No Bookings?** → Check localStorage/sessionStorage in browser Dev Tools
- **Modals Not Working?** → Press F12, check Console for errors
- **Responsive Design Issues?** → Clear cache (Ctrl+Shift+Delete)
- **Data Not Updating?** → Refresh page (F5) or check Supabase connection

---

## ✅ DEPLOYMENT CHECKLIST

- [ ] Admin dashboard integrated into website
- [ ] User dashboard linked from bookings
- [ ] Admin login page created (optional)
- [ ] Navigation links added
- [ ] User profile dropdown working
- [ ] Logout functionality implemented
- [ ] All pages tested on mobile
- [ ] Supabase connection working
- [ ] Data persists after refresh
- [ ] Admin/user separation working
- [ ] Ready for production deployment

---

**Your dashboards are now fully integrated! 🎉**
