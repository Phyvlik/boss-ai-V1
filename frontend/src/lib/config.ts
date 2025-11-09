// API Configuration
// IMPORTANT: Use environment variables for API keys - NEVER hardcode them
// See .env.example for required environment variables

export const API_KEYS = {
  GEMINI_API_KEY: (import.meta as any).env.VITE_GEMINI_API_KEY || '',
};

export const API_ENDPOINTS = {
  GEMINI_URL: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent',
  IMAGEN_URL: 'https://aiplatform.googleapis.com/v1/publishers/google/models/imagen-3',
  VEO_URL: 'https://aiplatform.googleapis.com/v1/publishers/google/models/veo-3.1',
};
