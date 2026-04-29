-- ============================================
-- ZEAL RENTALS - SUPABASE DATABASE SETUP
-- ============================================
-- Run this SQL script in your Supabase SQL Editor

-- ========== CREATE CARS TABLE ==========
CREATE TABLE IF NOT EXISTS cars (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price_per_day DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  description TEXT,
  transmission TEXT DEFAULT 'Automatic',
  fuel_type TEXT DEFAULT 'Petrol',
  seats INT DEFAULT 5,
  color TEXT,
  status TEXT DEFAULT 'available',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ========== CREATE BOOKINGS TABLE ==========
CREATE TABLE IF NOT EXISTS bookings (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  car_id BIGINT NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  pickup_date DATE NOT NULL,
  return_date DATE NOT NULL,
  pickup_location TEXT NOT NULL,
  car_name TEXT NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  booking_status TEXT DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ========== CREATE USERS TABLE (OPTIONAL) ==========
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  country TEXT,
  total_bookings INT DEFAULT 0,
  total_spent DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ========== CREATE REVIEWS TABLE (OPTIONAL) ==========
CREATE TABLE IF NOT EXISTS reviews (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  car_id BIGINT NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  user_name TEXT NOT NULL,
  rating INT CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- ========== INSERT SAMPLE CARS DATA ==========
INSERT INTO cars (name, brand, price_per_day, image_url, description, transmission, fuel_type, seats, color)
VALUES
  (
    'Toyota Camry',
    'Toyota',
    50,
    'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop',
    'Comfortable sedan perfect for daily commute',
    'Automatic',
    'Petrol',
    5,
    'Silver'
  ),
  (
    'Honda Civic',
    'Honda',
    45,
    'https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=400&h=300&fit=crop',
    'Fuel-efficient and stylish compact car',
    'Automatic',
    'Petrol',
    5,
    'Black'
  ),
  (
    'BMW X5',
    'BMW',
    120,
    'https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=400&h=300&fit=crop',
    'Luxury SUV with premium features',
    'Automatic',
    'Diesel',
    7,
    'White'
  ),
  (
    'Hyundai Elantra',
    'Hyundai',
    35,
    'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop',
    'Budget-friendly sedan',
    'Manual',
    'Petrol',
    5,
    'Red'
  ),
  (
    'Ford Mustang',
    'Ford',
    100,
    'https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=400&h=300&fit=crop',
    'Powerful sports car for adventure seekers',
    'Automatic',
    'Petrol',
    5,
    'Yellow'
  ),
  (
    'Mercedes-Benz C-Class',
    'Mercedes-Benz',
    150,
    'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop',
    'Elegant luxury sedan with advanced technology',
    'Automatic',
    'Diesel',
    5,
    'Gray'
  );

-- ========== CREATE INDEXES FOR BETTER PERFORMANCE ==========
CREATE INDEX IF NOT EXISTS idx_cars_brand ON cars(brand);
CREATE INDEX IF NOT EXISTS idx_cars_price ON cars(price_per_day);
CREATE INDEX IF NOT EXISTS idx_bookings_car_id ON bookings(car_id);
CREATE INDEX IF NOT EXISTS idx_bookings_email ON bookings(email);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(booking_status);
CREATE INDEX IF NOT EXISTS idx_bookings_pickup_date ON bookings(pickup_date);
CREATE INDEX IF NOT EXISTS idx_reviews_car_id ON reviews(car_id);

-- ========== ENABLE ROW LEVEL SECURITY (RECOMMENDED) ==========
ALTER TABLE cars ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- ========== CREATE RLS POLICIES - CARS (PUBLIC READ) ==========
CREATE POLICY "Allow public read on cars"
ON cars FOR SELECT
USING (true);

-- ========== CREATE RLS POLICIES - BOOKINGS (ALLOW INSERT) ==========
CREATE POLICY "Allow anyone to insert bookings"
ON bookings FOR INSERT
WITH CHECK (true);

CREATE POLICY "Allow users to view their own bookings"
ON bookings FOR SELECT
USING (email = current_user_email());

-- ========== CREATE RLS POLICIES - REVIEWS (PUBLIC READ) ==========
CREATE POLICY "Allow public read on reviews"
ON reviews FOR SELECT
USING (true);

CREATE POLICY "Allow anyone to insert reviews"
ON reviews FOR INSERT
WITH CHECK (true);

-- ========== CREATE VIEWS FOR ANALYTICS ==========
CREATE VIEW available_cars AS
SELECT * FROM cars WHERE status = 'available';

CREATE VIEW booking_summary AS
SELECT
  DATE(pickup_date) as booking_date,
  COUNT(*) as total_bookings,
  SUM(total_price) as total_revenue
FROM bookings
WHERE booking_status IN ('confirmed', 'completed')
GROUP BY DATE(pickup_date);

-- ========== MESSAGES ==========
-- ✓ Tables created successfully
-- ✓ Sample data inserted
-- ✓ Indexes created for better performance
-- ✓ Row Level Security enabled
-- ✓ Views created for analytics
