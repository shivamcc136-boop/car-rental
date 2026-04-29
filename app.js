/* ============================================
   ZEAL RENTALS - MAIN APPLICATION SCRIPT
   ============================================ */

/* ========== SUPABASE CONFIGURATION ========== */
/*
  IMPORTANT: You need to set up your Supabase project:
  
  1. Go to https://supabase.com and create a free account
  2. Create a new project
  3. Get your Project URL and Anon Public API Key from Settings > API
  4. Replace the values below with your actual credentials
  
  SUPABASE TABLES REQUIRED:
  
  Table 1: "cars"
  Columns:
  - id (int, primary key, auto increment)
  - name (text)
  - brand (text)
  - price_per_day (numeric)
  - image_url (text, optional)
  - description (text, optional)
  - transmission (text, optional)
  - fuel_type (text, optional)
  
  Table 2: "bookings"
  Columns:
  - id (int, primary key, auto increment)
  - car_id (int, foreign key)
  - name (text)
  - email (text)
  - phone (text)
  - pickup_date (date)
  - return_date (date)
  - pickup_location (text)
  - car_name (text)
  - total_price (numeric)
  - booking_status (text)
  - created_at (timestamp)
*/

// Replace these with your actual Supabase credentials
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-public-key';

/* ========== SAMPLE DATA FOR TESTING ========== */
/* If you want to test without Supabase, uncomment the code below
   and comment out the Supabase functions */

const SAMPLE_CARS = [
    {
        id: 1,
        name: 'Toyota Camry',
        brand: 'Toyota',
        price_per_day: 50,
        image_url: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop',
        description: 'Comfortable sedan perfect for daily commute',
        transmission: 'Automatic',
        fuel_type: 'Petrol'
    },
    {
        id: 2,
        name: 'Honda Civic',
        brand: 'Honda',
        price_per_day: 45,
        image_url: 'https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=400&h=300&fit=crop',
        description: 'Fuel-efficient and stylish compact car',
        transmission: 'Automatic',
        fuel_type: 'Petrol'
    },
    {
        id: 3,
        name: 'BMW X5',
        brand: 'BMW',
        price_per_day: 120,
        image_url: 'https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=400&h=300&fit=crop',
        description: 'Luxury SUV with premium features',
        transmission: 'Automatic',
        fuel_type: 'Diesel'
    },
    {
        id: 4,
        name: 'Hyundai Elantra',
        brand: 'Hyundai',
        price_per_day: 35,
        image_url: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop',
        description: 'Budget-friendly sedan',
        transmission: 'Manual',
        fuel_type: 'Petrol'
    },
    {
        id: 5,
        name: 'Ford Mustang',
        brand: 'Ford',
        price_per_day: 100,
        image_url: 'https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=400&h=300&fit=crop',
        description: 'Powerful sports car for adventure seekers',
        transmission: 'Automatic',
        fuel_type: 'Petrol'
    },
    {
        id: 6,
        name: 'Mercedes-Benz C-Class',
        brand: 'Mercedes-Benz',
        price_per_day: 150,
        image_url: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop',
        description: 'Elegant luxury sedan with advanced technology',
        transmission: 'Automatic',
        fuel_type: 'Diesel'
    }
];

/* ========== FETCH CARS FROM SUPABASE ========== */
/**
 * Fetches all cars from the Supabase "cars" table
 * Returns an array of car objects
 * Falls back to sample data if Supabase is not configured
 */
async function fetchCarsFromSupabase() {
    // Check if Supabase credentials are configured
    if (SUPABASE_URL === 'https://your-project.supabase.co' || 
        SUPABASE_ANON_KEY === 'your-anon-public-key') {
        console.warn('Using sample data: Supabase not configured. Add your credentials to app.js');
        return SAMPLE_CARS;
    }

    try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/cars`, {
            method: 'GET',
            headers: {
                'apikey': SUPABASE_ANON_KEY,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`API error! Status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching cars from Supabase:', error);
        console.warn('Falling back to sample data');
        return SAMPLE_CARS;
    }
}

/* ========== CREATE BOOKING IN SUPABASE ========== */
/**
 * Creates a new booking in the Supabase "bookings" table
 * @param {Object} bookingData - The booking details
 * @returns {boolean} - True if booking was successful, false otherwise
 */
async function createBooking(bookingData) {
    // Check if Supabase credentials are configured
    if (SUPABASE_URL === 'https://your-project.supabase.co' || 
        SUPABASE_ANON_KEY === 'your-anon-public-key') {
        console.warn('Booking saved locally: Supabase not configured');
        // Save to localStorage for testing
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookings.push(bookingData);
        localStorage.setItem('bookings', JSON.stringify(bookings));
        return true;
    }

    try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/bookings`, {
            method: 'POST',
            headers: {
                'apikey': SUPABASE_ANON_KEY,
                'Content-Type': 'application/json',
                'Prefer': 'return=minimal'
            },
            body: JSON.stringify(bookingData)
        });

        if (!response.ok) {
            throw new Error(`API error! Status: ${response.status}`);
        }

        console.log('Booking created successfully');
        return true;
    } catch (error) {
        console.error('Error creating booking:', error);
        return false;
    }
}

/* ========== UTILITY FUNCTIONS ========== */

/**
 * Formats a date string to a readable format
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {string} - Formatted date string
 */
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

/**
 * Calculates the number of days between two dates
 * @param {string} startDate - Start date in YYYY-MM-DD format
 * @param {string} endDate - End date in YYYY-MM-DD format
 * @returns {number} - Number of days
 */
function calculateDays(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

/**
 * Validates an email address
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validates a phone number (basic validation)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function validatePhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

/**
 * Shows a notification message
 * @param {string} message - Message to display
 * @param {string} type - Type of notification: 'success', 'error', or 'info'
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 6px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;

    // Set background color based on type
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#3b82f6'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    notification.style.color = 'white';

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Debounce function to limit function calls
 * @param {function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {function} - Debounced function
 */
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

/* ========== ADD ANIMATION STYLES ========== */
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes spin {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

/* ========== EXPORT FOR USE IN OTHER SCRIPTS ========== */
// The functions are now available globally in the HTML files

console.log('%c🚗 Zeal Rentals App Initialized', 'color: #2563eb; font-size: 16px; font-weight: bold;');
console.log('%cSupabase Status: ' + (SUPABASE_URL !== 'https://your-project.supabase.co' ? '✓ Connected' : '⚠ Using Sample Data'), 'color: #f59e0b; font-size: 12px;');
