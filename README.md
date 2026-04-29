# 🚗 ZEAL RENTALS - Car Rental Website

A modern, fully responsive car rental booking platform built with HTML, CSS, vanilla JavaScript, and Supabase integration.

## 📋 Features

✅ **Homepage with Hero Section** - Attractive landing page with search form
✅ **Car Listing Page** - Display all available cars with responsive grid layout
✅ **Filter & Search** - Filter cars by brand and price range
✅ **Booking System** - Complete booking form with validation
✅ **Responsive Design** - Mobile, tablet, and desktop optimization
✅ **Supabase Integration** - Real-time database for cars and bookings
✅ **Modern UI/UX** - Clean design with smooth animations and hover effects
✅ **Loading States** - Loading indicators while fetching data
✅ **Success Messages** - Confirmation modal after booking
✅ **Beginner-Friendly** - Well-commented code for learning

## 📁 File Structure

```
car-rental/
├── index.html          # Homepage with hero and featured cars
├── cars.html           # Car listing page with filters
├── booking.html        # Booking form page
├── style.css           # All styling and responsive design
├── app.js              # JavaScript functions and Supabase integration
└── README.md           # This file
```

## 🚀 Quick Start

### Option 1: Using Sample Data (No Database Setup Required)

The website comes with sample car data, so you can test it immediately without setting up Supabase:

1. Open `index.html` in your web browser
2. Explore the homepage, car listing, and booking functionality
3. All features will work with local sample data

### Option 2: With Supabase Integration (Recommended)

#### Step 1: Create Supabase Account

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with email or GitHub
4. Create a new project with a name and password

#### Step 2: Create Database Tables

After your project is created:

1. Go to the **SQL Editor** in your Supabase dashboard
2. Click **"New Query"**
3. Copy and paste the SQL below to create the `cars` table:

```sql
CREATE TABLE cars (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price_per_day DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  description TEXT,
  transmission TEXT,
  fuel_type TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

4. Click **"Run"** to create the table
5. Create another query for the `bookings` table:

```sql
CREATE TABLE bookings (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  car_id BIGINT NOT NULL REFERENCES cars(id),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  pickup_date DATE NOT NULL,
  return_date DATE NOT NULL,
  pickup_location TEXT NOT NULL,
  car_name TEXT NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  booking_status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);
```

6. Click **"Run"** to create the bookings table

#### Step 3: Add Sample Car Data

1. In SQL Editor, create a new query:

```sql
INSERT INTO cars (name, brand, price_per_day, image_url, description, transmission, fuel_type)
VALUES
  ('Toyota Camry', 'Toyota', 50, 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop', 'Comfortable sedan perfect for daily commute', 'Automatic', 'Petrol'),
  ('Honda Civic', 'Honda', 45, 'https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=400&h=300&fit=crop', 'Fuel-efficient and stylish compact car', 'Automatic', 'Petrol'),
  ('BMW X5', 'BMW', 120, 'https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=400&h=300&fit=crop', 'Luxury SUV with premium features', 'Automatic', 'Diesel'),
  ('Hyundai Elantra', 'Hyundai', 35, 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop', 'Budget-friendly sedan', 'Manual', 'Petrol'),
  ('Ford Mustang', 'Ford', 100, 'https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=400&h=300&fit=crop', 'Powerful sports car for adventure seekers', 'Automatic', 'Petrol'),
  ('Mercedes-Benz C-Class', 'Mercedes-Benz', 150, 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop', 'Elegant luxury sedan with advanced technology', 'Automatic', 'Diesel');
```

2. Click **"Run"** to insert the sample data

#### Step 4: Get Your Credentials

1. Click on **"Settings"** in the left sidebar
2. Click on **"API"**
3. Under **"Project URL"** - Copy this value
4. Under **"anon public"** - Copy the key value

#### Step 5: Update Configuration

1. Open `app.js` in a text editor
2. Find these lines (near the top):

```javascript
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-public-key';
```

3. Replace with your actual values:

```javascript
const SUPABASE_URL = 'https://your-actual-url.supabase.co';
const SUPABASE_ANON_KEY = 'your-actual-key-here';
```

4. **Save the file**

#### Step 6: Enable RLS (Optional but Recommended)

For security, you can enable Row Level Security:

1. Go to **Authentication > Policies**
2. For each table, add a policy to allow all users to read
3. For POST, allow only authenticated or public writes

However, for this project with anon key, the default settings should work fine.

#### Step 7: Test Your Website

1. Open `index.html` in your browser
2. Cars should now load from your Supabase database
3. Try creating a booking - it will be saved to your database

## 🎯 How to Use

### Homepage
- Browse the featured cars section
- Use the search form to specify:
  - Pickup location
  - Pickup date
  - Return date
- Click "Search Cars" to go to the car listing

### Car Listing Page
- View all available cars in a responsive grid
- **Filter by Brand**: Select a specific car brand from the dropdown
- **Filter by Price**: Use the slider to set maximum price
- **Clear Filters**: Reset all filters to see all cars
- Click "Book Now" on any car to proceed to booking

### Booking Page
- Review the selected car details
- Fill in your information:
  - Full Name
  - Email Address
  - Phone Number
  - Pickup Date
  - Return Date
  - Pickup Location
- View the rental summary with automatic cost calculation
- Accept terms and conditions
- Click "Complete Booking" to finalize

## 🎨 Customization

### Change Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --primary-color: #2563eb;        /* Main blue color */
    --secondary-color: #1e40af;      /* Darker blue */
    --accent-color: #f59e0b;         /* Orange */
    --text-dark: #1f2937;            /* Dark text */
    --text-light: #6b7280;           /* Light gray text */
}
```

### Change Company Name

1. In `index.html`, `cars.html`, `booking.html`: Change "Zeal Rentals" to your company name
2. Update the footer text in each HTML file
3. Update contact information in the footer

### Add More Cars

1. In Supabase, go to the **Table Editor**
2. Select the `cars` table
3. Click **"Insert row"** and fill in the details
4. Or use SQL: `INSERT INTO cars (...) VALUES (...)`

### Customize Car Fields

If you want to add more fields to cars (e.g., seating capacity, color):

1. In Supabase SQL Editor, alter the table:

```sql
ALTER TABLE cars ADD COLUMN seats INT;
ALTER TABLE cars ADD COLUMN color TEXT;
```

2. Update the HTML to display these fields in car cards

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

The website automatically adapts to any screen size.

## 🔒 Security Notes

- The `anon` key is safe for public use (it's a read-only key for your database)
- Don't expose your Service Role key (that's for server-side only)
- Enable RLS (Row Level Security) in Supabase for production use
- Always validate data on the server side

## 🐛 Troubleshooting

### Cars not loading?

1. Check the browser console (F12 > Console tab)
2. Make sure SUPABASE_URL and SUPABASE_ANON_KEY are correct
3. Check that your Supabase project is active
4. If using sample data, this is expected and normal

### Booking not saving?

1. Check the browser console for errors
2. Verify all form fields are filled correctly
3. Make sure the `bookings` table exists in Supabase
4. Bookings are stored in localStorage if Supabase isn't configured

### Styling issues?

1. Make sure all files are in the same directory
2. Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
3. Check that `style.css` is in the same folder

## 📚 Technologies Used

- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with Flexbox and Grid
- **Vanilla JavaScript** - No frameworks or libraries
- **Supabase** - Backend database and REST API
- **Fetch API** - HTTP requests to Supabase

## 📄 Code Comments

The code is extensively commented for beginners. Each file contains:
- Section headers
- Function descriptions
- Inline comments explaining logic
- Examples of usage

## 🚀 Deployment

To deploy this website:

### Option 1: GitHub Pages (Free)
1. Create a GitHub repository
2. Push all files to the repository
3. Go to Settings > Pages
4. Select "Deploy from a branch"
5. Your site will be live at `https://yourusername.github.io/repo-name`

### Option 2: Netlify (Free)
1. Go to [netlify.com](https://netlify.com)
2. Click "Deploy manually"
3. Drag and drop your project folder
4. Your site will be live immediately

### Option 3: Vercel (Free)
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Upload your folder
4. Your site will be live

## 📞 Support

For issues or questions:
1. Check the code comments in the HTML and JavaScript files
2. Review the Supabase documentation: https://supabase.com/docs
3. Check browser console for error messages (F12)

## 📄 License

This project is free to use and modify for personal and commercial projects.

## 🎓 Learning Resources

- **HTML/CSS**: MDN Web Docs (https://developer.mozilla.org)
- **JavaScript**: JavaScript.info (https://javascript.info)
- **Supabase**: Supabase Docs (https://supabase.com/docs)
- **REST API**: REST API Guide (https://restfulapi.net)

---

**Created with ❤️ for car rental businesses and learning developers**
