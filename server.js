// ============================================
// ZEAL RENTALS - NODE.JS BACKEND SERVER
// Optional: For enhanced security and features
// ============================================

/*
  SETUP INSTRUCTIONS:
  
  1. Install Node.js from https://nodejs.org
  2. In this folder, run: npm init -y
  3. Run: npm install express cors dotenv @supabase/supabase-js
  4. Create .env file (copy from .env.example)
  5. Run: node server.js
  6. Server runs on http://localhost:3000
  
  UPDATE: Change the API URL in your frontend index.html from:
    localhost:5500 to http://localhost:3000
*/

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { createClient } = require('@supabase/supabase-js');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// ========== MIDDLEWARE ==========
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(cors({
  origin: ['http://localhost:5500', 'http://localhost:3000', 'http://127.0.0.1:5500'],
  credentials: true
}));

// ========== SUPABASE CLIENT ==========
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('ERROR: SUPABASE_URL or SUPABASE_SERVICE_KEY not set in .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

console.log('✓ Connected to Supabase');

// ========== HEALTH CHECK ENDPOINT ==========
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Zeal Rentals API is running',
    timestamp: new Date().toISOString()
  });
});

// ========== GET ALL CARS ==========
/**
 * GET /api/cars
 * Fetch all available cars from database
 * Query parameters:
 *   - brand: Filter by brand
 *   - minPrice: Minimum price per day
 *   - maxPrice: Maximum price per day
 */
app.get('/api/cars', async (req, res) => {
  try {
    const { brand, minPrice, maxPrice } = req.query;
    
    let query = supabase.from('cars').select('*');
    
    // Apply filters
    if (brand) {
      query = query.eq('brand', brand);
    }
    if (minPrice) {
      query = query.gte('price_per_day', parseFloat(minPrice));
    }
    if (maxPrice) {
      query = query.lte('price_per_day', parseFloat(maxPrice));
    }
    
    const { data, error } = await query;
    
    if (error) throw error;
    
    res.json({
      success: true,
      data: data || [],
      count: data?.length || 0
    });
  } catch (error) {
    console.error('Error fetching cars:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// ========== GET SINGLE CAR ==========
/**
 * GET /api/cars/:id
 * Fetch a specific car by ID
 */
app.get('/api/cars/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('cars')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    
    if (!data) {
      return res.status(404).json({
        success: false,
        error: 'Car not found'
      });
    }
    
    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Error fetching car:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// ========== GET CAR BRANDS ==========
/**
 * GET /api/brands
 * Get list of all unique car brands
 */
app.get('/api/brands', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('cars')
      .select('brand')
      .order('brand', { ascending: true });
    
    if (error) throw error;
    
    // Get unique brands
    const brands = [...new Set(data.map(car => car.brand))];
    
    res.json({
      success: true,
      data: brands,
      count: brands.length
    });
  } catch (error) {
    console.error('Error fetching brands:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// ========== CREATE BOOKING ==========
/**
 * POST /api/bookings
 * Create a new booking (with server-side validation)
 * Body: {
 *   car_id, name, email, phone,
 *   pickup_date, return_date, pickup_location,
 *   car_name, total_price
 * }
 */
app.post('/api/bookings', async (req, res) => {
  try {
    const { car_id, name, email, phone, pickup_date, return_date, pickup_location, car_name, total_price } = req.body;
    
    // ===== VALIDATION =====
    if (!car_id || !name || !email || !phone || !pickup_date || !return_date || !pickup_location || !car_name || !total_price) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid email format'
      });
    }
    
    // Validate dates
    const pickup = new Date(pickup_date);
    const returnDate = new Date(return_date);
    
    if (pickup >= returnDate) {
      return res.status(400).json({
        success: false,
        error: 'Return date must be after pickup date'
      });
    }
    
    if (pickup < new Date()) {
      return res.status(400).json({
        success: false,
        error: 'Pickup date cannot be in the past'
      });
    }
    
    // ===== CREATE BOOKING =====
    const bookingData = {
      car_id: parseInt(car_id),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      pickup_date,
      return_date,
      pickup_location: pickup_location.trim(),
      car_name,
      total_price: parseFloat(total_price),
      booking_status: 'pending'
    };
    
    const { data, error } = await supabase
      .from('bookings')
      .insert([bookingData])
      .select();
    
    if (error) throw error;
    
    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: data[0],
      bookingId: data[0].id
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// ========== GET BOOKINGS BY EMAIL ==========
/**
 * GET /api/bookings?email=user@example.com
 * Get all bookings for a specific email
 */
app.get('/api/bookings', async (req, res) => {
  try {
    const { email } = req.query;
    
    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'Email parameter required'
      });
    }
    
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('email', email.toLowerCase())
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    
    res.json({
      success: true,
      data: data || [],
      count: data?.length || 0
    });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// ========== UPDATE BOOKING STATUS ==========
/**
 * PATCH /api/bookings/:id
 * Update booking status
 * Body: { booking_status: 'confirmed' | 'cancelled' | 'completed' }
 */
app.patch('/api/bookings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { booking_status } = req.body;
    
    if (!booking_status) {
      return res.status(400).json({
        success: false,
        error: 'booking_status is required'
      });
    }
    
    const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
    if (!validStatuses.includes(booking_status)) {
      return res.status(400).json({
        success: false,
        error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }
    
    const { data, error } = await supabase
      .from('bookings')
      .update({ booking_status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select();
    
    if (error) throw error;
    
    if (!data || data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Booking updated successfully',
      data: data[0]
    });
  } catch (error) {
    console.error('Error updating booking:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// ========== DELETE BOOKING ==========
/**
 * DELETE /api/bookings/:id
 * Delete a booking (cancel booking)
 */
app.delete('/api/bookings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const { error } = await supabase
      .from('bookings')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    
    res.json({
      success: true,
      message: 'Booking deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting booking:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// ========== CREATE REVIEW ==========
/**
 * POST /api/reviews
 * Create a new car review
 * Body: { car_id, user_name, rating, review_text }
 */
app.post('/api/reviews', async (req, res) => {
  try {
    const { car_id, user_name, rating, review_text } = req.body;
    
    if (!car_id || !user_name || !rating) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }
    
    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        error: 'Rating must be between 1 and 5'
      });
    }
    
    const { data, error } = await supabase
      .from('reviews')
      .insert([{
        car_id: parseInt(car_id),
        user_name: user_name.trim(),
        rating: parseInt(rating),
        review_text: review_text?.trim() || null
      }])
      .select();
    
    if (error) throw error;
    
    res.status(201).json({
      success: true,
      message: 'Review created successfully',
      data: data[0]
    });
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// ========== GET REVIEWS FOR A CAR ==========
/**
 * GET /api/cars/:id/reviews
 * Get all reviews for a specific car
 */
app.get('/api/cars/:id/reviews', async (req, res) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('car_id', id)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    
    res.json({
      success: true,
      data: data || [],
      count: data?.length || 0
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// ========== 404 HANDLER ==========
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    path: req.path,
    method: req.method
  });
});

// ========== ERROR HANDLER ==========
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error'
  });
});

// ========== START SERVER ==========
app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════╗
  ║   🚗 ZEAL RENTALS API SERVER 🚗      ║
  ╚═══════════════════════════════════════╝
  
  ✓ Server running on: http://localhost:${PORT}
  ✓ Database: Connected to Supabase
  ✓ CORS: Enabled
  
  Available Endpoints:
  ─────────────────────────────────────
  GET    /api/health              - Health check
  GET    /api/cars                - Get all cars
  GET    /api/cars/:id            - Get single car
  GET    /api/brands              - Get all brands
  GET    /api/cars/:id/reviews    - Get car reviews
  POST   /api/bookings            - Create booking
  GET    /api/bookings?email=...  - Get user bookings
  PATCH  /api/bookings/:id        - Update booking
  DELETE /api/bookings/:id        - Delete booking
  POST   /api/reviews             - Create review
  
  ═════════════════════════════════════════
  `);
});

module.exports = app;
