export interface MarketingVideoParams {
  businessType: string;
  productName: string;
  campaignGoal: string;
  duration: number; // seconds: 5, 10, 15, 30
  style: string; // "professional" | "casual" | "modern" | "elegant" | "fun"
  additionalDetails?: string;
}

export interface MarketingVideoResponse {
  videoUrl?: string;
  status: 'processing' | 'completed' | 'failed';
  jobId?: string;
  message: string;
  prompt?: string;
  debugInfo?: any;
}

/**
 * Generate marketing video by calling backend Express server on port 3002
 */
export async function generateMarketingVideo(
  params: MarketingVideoParams
): Promise<MarketingVideoResponse> {
  // Use local Express backend on port 3002
  const backendUrl = 'http://localhost:3002/api/generate-video';
  
  console.log('🎬 Sending video generation request to backend');
  console.log('📋 Parameters:', params);
  console.log('🌐 Backend Endpoint:', backendUrl);

  try {
    const response = await fetch(backendUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });

    console.log('📡 Backend Response Status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Backend Error:', errorText);
      throw new Error(`Server error: ${response.status} - ${errorText}`);
    }

    const result = await response.json();
    console.log('✅ Backend Response:', result);

    return result;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : String(error);
    console.error('❌ Video generation failed:', errorMessage);

    return {
      status: 'failed',
      message: `Error: ${errorMessage}`,
    };
  }
}

/**
 * Check video generation status for long-running operations
 */
export async function checkVideoStatus(
  operationName: string
): Promise<MarketingVideoResponse> {
  // Use local Express backend on port 3002
  const backendUrl = `http://localhost:3002/api/video-status/${encodeURIComponent(operationName)}`;
  
  console.log('🔍 Checking video status:', operationName);
  console.log('📍 Status Endpoint:', backendUrl);

  try {
    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log('📡 Status Response Status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Status Check Error:', errorText);
      throw new Error(`Status check failed: ${response.status}`);
    }

    const result = await response.json();
    console.log('📊 Status Result:', result);

    return result;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : String(error);
    console.error('❌ Status check failed:', errorMessage);

    return {
      status: 'failed',
      message: `Status check error: ${errorMessage}`,
    };
  }
}

/**
 * Validate marketing video parameters
 */
export function validateMarketingParams(params: Partial<MarketingVideoParams>): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!params.businessType?.trim()) {
    errors.push('Business type is required');
  }

  if (!params.productName?.trim()) {
    errors.push('Product/service name is required');
  }

  if (!params.campaignGoal?.trim()) {
    errors.push('Campaign goal is required');
  }

  if (!params.duration || ![5, 10, 15, 30].includes(params.duration)) {
    errors.push('Duration must be 5, 10, 15, or 30 seconds');
  }

  if (
    !params.style ||
    !['professional', 'casual', 'modern', 'elegant', 'fun'].includes(
      params.style
    )
  ) {
    errors.push('Invalid style selected');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
