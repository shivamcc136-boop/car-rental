// ============================================
// ZEAL RENTALS - CONFIGURATION
// ============================================

/*
  SUPABASE CONFIGURATION
  
  How to set this up:
  
  1. Go to https://supabase.com and create account
  2. Create new project (database will auto-initialize)
  3. Go to Settings > API
  4. Copy "Project URL" and paste below
  5. Copy "anon public" key and paste below
  6. Run SUPABASE_SETUP.sql in SQL Editor
  7. Cars data will auto-populate
*/

// Your Supabase Project URL
// Get from: Supabase Dashboard > Settings > API > Project URL
const CONFIG = {
  supabase: {
    url: 'https://your-project.supabase.co',
    anonKey: 'your-anon-public-key-here',
    
    // Optional: Use backend server instead of direct API
    useBackend: false,
    backendUrl: 'http://localhost:3000/api'
  },

  app: {
    name: 'Zeal Rentals',
    version: '1.0.0',
    debug: true
  },

  features: {
    enableAuthentication: false,
    enablePayments: false,
    enableEmailNotifications: false,
    enableBackendBooking: false
  }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}

console.log('%c⚙️ Configuration Loaded', 'color: #667eea; font-weight: bold;');
console.log(`Backend: ${CONFIG.supabase.useBackend ? '✓ Enabled' : '✗ Direct API'}`);
