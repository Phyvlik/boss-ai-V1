import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());

const API_KEY = 'AQ.Ab8RN6JZKGeQ5WI_ZXFbJc4zYi4k_n7U564Vn0lRbx5-5A1k9g';
const PROJECT_ID = 'nth-celerity-477621-q3';
const REGION = 'us-central1';

/**
 * POST /api/generate-video
 * Proxy endpoint for Vertex AI Veo 3.1 video generation
 */
app.post('/api/generate-video', async (req, res) => {
  try {
    const { businessType, productName, campaignGoal, duration = 8, style = 'cinematic', additionalDetails = '' } = req.body;

    console.log('📤 Proxying video generation request');
    console.log('   Project ID:', PROJECT_ID);
    console.log('   Business Type:', businessType);
    console.log('   Duration:', duration, 'seconds');

    // Build prompt
    const videoPrompt = `${style} marketing video. ${businessType}. Feature: ${productName}. Goal: ${campaignGoal}. ${additionalDetails}. Professional cinematography, smooth camera movements, engaging visuals, high quality.`;
    
    // FOR QUICK TESTING: Uncomment these 5 lines to return mock video instantly
    // console.log('🎬 MOCK MODE: Returning mock video instantly');
    // return res.json({
    //   status: 'completed',
    //   videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    //   message: '✅ Mock video ready (for testing only)'
    // });
    
    // REAL VERTEX AI GENERATION
    // Use Veo 3.1 preview model with predictLongRunning endpoint
    const MODEL_ID = 'veo-3.1-generate-preview';
    const endpoint = `https://${REGION}-aiplatform.googleapis.com/v1/projects/${PROJECT_ID}/locations/${REGION}/publishers/google/models/${MODEL_ID}:predictLongRunning`;

    console.log('🔗 Calling Veo 3.1 endpoint:', endpoint);

    // Determine aspect ratio
    let aspectRatio = '16:9';
    if (style.includes('9:16') || style.includes('vertical') || style.includes('story')) {
      aspectRatio = '9:16';
    }

    // Veo 3 supports 4, 6, or 8 seconds
    let durationSeconds = 8;
    if (duration === 6) durationSeconds = 6;
    if (duration <= 4) durationSeconds = 4;

    console.log('⏱️  Video duration mapping:', duration, '→', durationSeconds, 'seconds');

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': API_KEY,
      },
      body: JSON.stringify({
        instances: [
          {
            prompt: videoPrompt
          }
        ],
        parameters: {
          aspectRatio: aspectRatio,
          durationSeconds: durationSeconds,
          generateAudio: true,
          sampleCount: 1
        }
      }),
    });

    console.log('📡 Vertex AI Response status:', response.status);
    const responseText = await response.text();
    console.log('📦 Vertex AI Response body (first 500 chars):', responseText.substring(0, 500));

    if (!response.ok) {
      console.error('❌ Vertex AI API error:', responseText.substring(0, 300));

      return res.status(response.status).json({
        status: 'failed',
        message: `Vertex AI API error: ${response.status}`,
        error: responseText.substring(0, 500),
      });
    }

    const data = JSON.parse(responseText);
    console.log('✅ Vertex AI Response parsed');

    // Veo returns operation name for long-running operations
    if (data.name) {
      console.log('⏳ Video generation operation started:', data.name);
      return res.json({
        status: 'processing',
        jobId: data.name,
        message: 'Video generation started',
        estimatedTimeSeconds: 180,
      });
    }

    // Fallback
    res.json({
      status: 'processing',
      jobId: 'job-' + Date.now(),
      message: 'Video generation started',
      estimatedTimeSeconds: 180,
    });
  } catch (error) {
    console.error('❌ Server error:', error);
    res.status(500).json({
      status: 'failed',
      message: error instanceof Error ? error.message : 'Server error',
    });
  }
});

/**
 * GET /api/video-status/:jobId
 * Check video generation status by polling the operation using fetchPredictOperation
 */
app.get('/api/video-status/:jobId', async (req, res) => {
  try {
    const jobId = decodeURIComponent(req.params.jobId);

    console.log('🔍 Checking video status for job:', jobId);

    // Use standard operations endpoint to get status
    const endpoint = `https://${REGION}-aiplatform.googleapis.com/v1/${jobId}?key=${API_KEY}`;

    console.log('📡 Polling endpoint:', endpoint);

    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const responseText = await response.text();
    console.log('📡 Poll Response status:', response.status);
    
    if (response.status === 404) {
      console.warn('⚠️ 404 - Operation not yet available. Might be initializing...');
      // Return processing status - operation might not exist yet
      return res.status(202).json({
        status: 'processing',
        jobId,
        message: 'Initializing video generation...',
        progress: 'initializing'
      });
    }

    if (!response.ok) {
      console.error('❌ Status check HTTP error:', response.status);
      console.error('Response text (first 500 chars):', responseText.substring(0, 500));
      
      // Even if error, might still be processing
      return res.status(202).json({
        status: 'processing',
        jobId,
        message: 'Still generating... Checking status...',
        error: responseText.substring(0, 200)
      });
    }

    const data = JSON.parse(responseText);
    console.log('📊 Operation response:', { 
      done: data.done, 
      hasResponse: !!data.response,
      hasVideos: !!data.response?.videos,
      videoCount: data.response?.videos?.length
    });

    if (data.done) {
      // Operation completed
      if (data.response?.videos?.[0]?.gcsUri) {
        console.log('✅ Video ready:', data.response.videos[0].gcsUri);
        return res.json({
          status: 'completed',
          jobId,
          videoUrl: data.response.videos[0].gcsUri,
          message: 'Video generated successfully!',
        });
      }
      
      // Check for error in response
      if (data.error) {
        console.error('❌ API error:', data.error);
        return res.json({
          status: 'failed',
          jobId,
          message: data.error.message || 'Video generation failed',
        });
      }
      
      // Completed but no video (possible error)
      console.warn('⚠️ Operation done but no video or error');
      return res.status(202).json({
        status: 'processing',
        jobId,
        message: 'Processing final video...',
        responseKeys: Object.keys(data.response || {})
      });
    }

    // Still processing
    console.log('⏳ Still processing...');
    res.status(202).json({
      status: 'processing',
      jobId,
      message: 'Still generating... (do not refresh)',
      progress: data.metadata?.progress || 'generating'
    });
  } catch (error) {
    console.error('❌ Status check exception:', error);
    res.status(202).json({
      status: 'processing',
      message: error instanceof Error ? error.message : 'Checking status...',
      retryable: true
    });
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Video API server is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Video API server running on http://localhost:${PORT}`);
  console.log(`📽️  POST /api/generate-video - Generate video`);
  console.log(`🔍 GET /api/video-status/:jobId - Check video status`);
  console.log(`❤️  GET /api/health - Health check`);
});
