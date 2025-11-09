/**
 * Configuration for video generation endpoints
 * Supports both local Express server and Supabase Edge Functions
 */

// Configure based on environment
const API_ENDPOINT =
  process.env.REACT_APP_API_ENDPOINT ||
  process.env.VITE_API_ENDPOINT ||
  'http://localhost:3002';

const SUPABASE_URL =
  process.env.REACT_APP_SUPABASE_URL ||
  process.env.VITE_SUPABASE_URL ||
  'https://your-project.supabase.co';

// Determine which backend to use
const USE_EDGE_FUNCTION =
  process.env.REACT_APP_USE_EDGE_FUNCTION === 'true' ||
  process.env.VITE_USE_EDGE_FUNCTION === 'true';

export const VIDEO_API_CONFIG = {
  // Local Express server (port 3001)
  local: {
    name: 'Local Express Server',
    generateUrl: `${API_ENDPOINT}/api/generate-video`,
    statusUrl: (jobId: string) =>
      `${API_ENDPOINT}/api/video-status/${encodeURIComponent(jobId)}`,
    healthUrl: `${API_ENDPOINT}/api/health`,
  },

  // Supabase Edge Functions
  edgeFunction: {
    name: 'Supabase Edge Functions',
    generateUrl: `${SUPABASE_URL}/functions/v1/server/make-server-4da27c5f/generate-video`,
    statusUrl: (jobId: string) =>
      `${SUPABASE_URL}/functions/v1/server/make-server-4da27c5f/video-status/${encodeURIComponent(jobId)}`,
    healthUrl: `${SUPABASE_URL}/functions/v1/server/health`,
  },
};

// Select active config
export const VIDEO_API = USE_EDGE_FUNCTION
  ? VIDEO_API_CONFIG.edgeFunction
  : VIDEO_API_CONFIG.local;

console.log('🎬 Video API Configuration:');
console.log('📍 Backend:', VIDEO_API.name);
console.log('🌐 Generate URL:', VIDEO_API.generateUrl);

/**
 * Health check to determine available backend
 */
export async function checkVideoBackendHealth(): Promise<{
  available: boolean;
  backend: string;
}> {
  try {
    // Try Edge Function first if enabled
    if (USE_EDGE_FUNCTION) {
      const response = await fetch(VIDEO_API_CONFIG.edgeFunction.healthUrl, {
        method: 'GET',
      });
      if (response.ok) {
        return { available: true, backend: 'Edge Function' };
      }
    }

    // Fall back to local server
    const response = await fetch(VIDEO_API_CONFIG.local.healthUrl, {
      method: 'GET',
    });
    if (response.ok) {
      return { available: true, backend: 'Local Express Server' };
    }

    return { available: false, backend: 'None' };
  } catch (error) {
    console.warn('❌ Health check failed:', error);
    return { available: false, backend: 'None' };
  }
}

/**
 * Generate marketing video with configured backend
 */
export async function generateMarketingVideoWithBackend(requestData: any) {
  console.log('📤 Generating video with backend:', VIDEO_API.name);
  console.log('📋 Request:', requestData);

  const response = await fetch(VIDEO_API.generateUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestData),
  });

  const data = await response.json();
  console.log('📨 Response:', data);

  return data;
}

/**
 * Check video generation status with configured backend
 */
export async function checkVideoStatusWithBackend(jobId: string) {
  console.log('🔍 Checking status for job:', jobId);
  console.log('📍 Backend:', VIDEO_API.name);

  const response = await fetch(VIDEO_API.statusUrl(jobId), {
    method: 'GET',
  });

  const data = await response.json();
  console.log('📊 Status:', data.status);

  return data;
}
