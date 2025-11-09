/**
 * Generate marketing video with detailed parameters (used by MarketingContentGenerator)
 */
export async function generateMarketingVideoDetailed(params: {
  businessType: string;
  productName: string;
  campaignGoal: string;
  duration: number;
  style: string;
  additionalDetails?: string;
}): Promise<{
  videoUrl?: string;
  status: 'processing' | 'completed' | 'failed';
  jobId?: string;
  message: string;
  prompt?: string;
}> {
  try {
    console.log('🎬 Generating marketing video with params:', params);
    
    // Call the real backend Express server on port 3002
    const backendUrl = 'http://localhost:3002/api/generate-video';
    console.log('📡 Calling backend at:', backendUrl);
    
    const response = await fetch(backendUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        businessType: params.businessType,
        productName: params.productName,
        campaignGoal: params.campaignGoal,
        duration: params.duration,
        style: params.style,
        additionalDetails: params.additionalDetails || ''
      })
    });

    console.log('📨 Response received, status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Backend error:', response.status, errorText);
      return {
        status: 'failed',
        message: `Backend error: ${response.status}`
      };
    }

    const data = await response.json();
    console.log('📨 Backend response:', data);

    return {
      status: data.status || 'processing',
      jobId: data.jobId,
      videoUrl: data.videoUrl,
      message: data.message || 'Video generation started',
      prompt: data.prompt
    };
    
  } catch (error) {
    console.error('❌ Video generation fetch failed:', error);
    console.error('Error details:', error instanceof Error ? error.message : String(error));
    return {
      status: 'failed',
      message: `Error: ${error instanceof Error ? error.message : 'Failed to fetch from backend'}`
    };
  }
}

/**
 * Generate a video using Google's Veo 3.1
 * Note: This uses Vertex AI API - requires proper authentication
 */
export async function generateVideo(
  prompt: string,
  duration: number = 5
): Promise<string> {
  try {
    // For now, we'll use a mock implementation since Vertex AI requires OAuth2
    // In production, this would call the actual Vertex AI Veo API
    
    console.log('Generating video with Veo 3.1:', prompt);
    console.log('Duration:', duration, 'seconds');
    
    // Mock successful generation - return a placeholder video URL
    // In production, replace with actual Vertex AI API call
    const mockVideoUrl = 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
    
    return mockVideoUrl;
  } catch (error) {
    console.error('Error generating video:', error);
    throw error;
  }
}
/**
 * Check video generation status by polling the job
 */
export async function checkVideoStatus(jobId: string): Promise<{
  status: 'processing' | 'completed' | 'failed';
  videoUrl?: string;
  message: string;
}> {
  try {
    console.log('🔍 Checking video status for job:', jobId);
    
    // For mock responses, simulate completion after delay
    if (jobId.startsWith('job-') || jobId.startsWith('mock-')) {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Return mock video URL
      const mockVideoUrl = 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
      return {
        status: 'completed',
        videoUrl: mockVideoUrl,
        message: '✅ Video generated successfully!'
      };
    }
    
    // For real backend calls, use local Express server
    const statusUrl = new URL('http://localhost:3002/api/video-status/' + encodeURIComponent(jobId));
    console.log('📡 Polling backend:', statusUrl.toString());
    
    const response = await fetch(statusUrl.toString(), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    console.log('📡 Status response code:', response.status);

    // 202 = Still processing (Accepted)
    if (response.status === 202 || response.status === 200) {
      const data = await response.json();
      console.log('📊 Status response:', data);

      if (data.status === 'completed' && data.videoUrl) {
        console.log('✅ Video is ready:', data.videoUrl);
        return {
          status: 'completed',
          videoUrl: data.videoUrl,
          message: '✅ Video ready!'
        };
      }

      // Still processing
      console.log('⏳ Still processing...');
      return {
        status: 'processing',
        message: data.message || '⏳ Video is generating...'
      };
    }

    // Error response
    const errorData = await response.json().catch(() => ({}));
    console.error('❌ Status check failed:', response.status, errorData);
    
    return {
      status: 'processing', // Treat errors as still processing
      message: errorData.message || 'Checking status...'
    };
    
  } catch (error) {
    console.error('❌ Status check exception:', error);
    return {
      status: 'processing',
      message: `Checking status... (${error instanceof Error ? error.message : 'Retrying'})`
    };
  }
}
export async function enhanceVideoPrompt(basePrompt: string): Promise<string> {
  // Add cinematic and quality modifiers
  return `${basePrompt}, cinematic, smooth motion, professional quality, high definition, well-lit, engaging`;
}

/**
 * Generate marketing video using Veo 3.1
 */
export async function generateMarketingVideo(
  businessType: string,
  campaign: string,
  duration: number = 10
): Promise<string> {
  const enhancedPrompt = await enhanceVideoPrompt(
    `Create a promotional video for a ${businessType}: ${campaign}`
  );
  
  return generateVideo(enhancedPrompt, duration);
}

/**
 * Generate product showcase video
 */
export async function generateProductVideo(
  productName: string,
  description: string,
  duration: number = 8
): Promise<string> {
  const prompt = `Product showcase video for ${productName}: ${description}, rotating view, highlight key features, professional lighting`;
  
  return generateVideo(prompt, duration);
}

/**
 * Generate social media video ad
 */
export async function generateSocialMediaVideo(
  businessType: string,
  message: string,
  platform: 'instagram' | 'facebook' | 'tiktok' = 'instagram',
  duration: number = 15
): Promise<string> {
  const aspectRatios: Record<typeof platform, string> = {
    instagram: '9:16 vertical',
    facebook: '1:1 square',
    tiktok: '9:16 vertical',
  };
  
  const prompt = `Social media video ad for ${businessType}: ${message}, ${aspectRatios[platform]}, engaging, fast-paced, eye-catching, ${platform} style`;
  
  return generateVideo(prompt, duration);
}

/**
 * Generate time-lapse or process video
 */
export async function generateProcessVideo(
  businessType: string,
  process: string,
  duration: number = 30
): Promise<string> {
  const prompt = `Time-lapse or behind-the-scenes video for ${businessType}: ${process}, professional, engaging, shows workflow`;
  
  return generateVideo(prompt, duration);
}
