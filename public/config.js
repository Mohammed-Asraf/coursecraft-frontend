// Backend API Configuration
const BACKEND_URL = 'https://coursecraft-backend-mohammed-asrafs-projects.vercel.app';

// Replace all localhost and old backend URLs
if (typeof window !== 'undefined') {
  // Override any existing backend configurations
  window.BACKEND_URL = BACKEND_URL;
  window.API_BASE_URL = BACKEND_URL;

  console.log('✅ Backend configured:', BACKEND_URL);
}
