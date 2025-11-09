import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import {
  Sparkles,
  Play,
  Download,
  Share2,
  RefreshCw,
  Loader2,
  CheckCircle2,
  Film,
  Clock,
  Palette,
  Target,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import {
  generateMarketingVideo,
  checkVideoStatus,
  validateMarketingParams,
} from '../lib/services/vertexai';

interface FormData {
  businessType: string;
  productName: string;
  campaignGoal: string;
  duration: number;
  style: string;
  additionalDetails: string;
}

export function MarketingContent({ businessTypeId }: { businessTypeId?: string }) {
  const [formData, setFormData] = useState<FormData>({
    businessType: businessTypeId || 'cafe',
    productName: '',
    campaignGoal: 'Sale Promotion',
    duration: 10,
    style: 'professional',
    additionalDetails: '',
  });

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [jobId, setJobId] = useState<string | null>(null);
  const [pollingStatus, setPollingStatus] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pollingIntervalRef = useRef<NodeJS.Timeout>();

  const campaignGoals = [
    'Brand Awareness',
    'Product Launch',
    'Sale Promotion',
    'Social Media',
    'Customer Testimonial',
    'Educational',
  ];

  const durations = [5, 10, 15, 30];

  const styles = [
    { value: 'professional', label: 'Professional' },
    { value: 'casual', label: 'Casual' },
    { value: 'modern', label: 'Modern' },
    { value: 'elegant', label: 'Elegant' },
    { value: 'fun', label: 'Fun' },
  ];

  // Poll for video status
  useEffect(() => {
    if (!jobId || videoUrl) return;

    const pollVideo = async () => {
      console.log('🔍 Polling video status...');
      const result = await checkVideoStatus(jobId);
      console.log('📊 Poll result:', result);

      if (result.status === 'completed' && result.videoUrl) {
        console.log('✅ Video completed!');
        setVideoUrl(result.videoUrl);
        setJobId(null);
        setIsGenerating(false);
        setPollingStatus('');
        if (pollingIntervalRef.current) {
          clearInterval(pollingIntervalRef.current);
        }
        toast.success('Video generated successfully! 🎬');
      } else if (result.status === 'failed') {
        console.error('❌ Video generation failed:', result.message);
        setJobId(null);
        setIsGenerating(false);
        setPollingStatus('');
        if (pollingIntervalRef.current) {
          clearInterval(pollingIntervalRef.current);
        }
        toast.error(result.message || 'Video generation failed');
      } else {
        setPollingStatus(`Processing... (${result.estimatedTimeSeconds || 30}s estimated)`);
      }
    };

    if (!pollingIntervalRef.current) {
      pollingIntervalRef.current = setInterval(pollVideo, 10000); // Poll every 10 seconds
    }

    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, [jobId, videoUrl]);

  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleGenerateVideo = async (e?: React.FormEvent | Event) => {
    if (e) {
      e.preventDefault();
    }

    console.log('🎬 handleGenerateVideo called');
    console.log('📋 Form data:', formData);

    // Validate inputs
    const validation = validateMarketingParams(formData);
    if (!validation.valid) {
      validation.errors.forEach(error => {
        console.error('❌ Validation error:', error);
        toast.error(error);
      });
      return;
    }

    console.log('✅ Validation passed');
    setIsGenerating(true);
    setVideoUrl('');
    setJobId(null);
    setPollingStatus('Initializing video generation...');
    setError(null);

    try {
      const videoParams = {
        businessType: formData.businessType,
        productName: formData.productName,
        campaignGoal: formData.campaignGoal,
        duration: formData.duration,
        style: formData.style,
        additionalDetails: formData.additionalDetails,
      };

      console.log('📤 Calling generateMarketingVideo with:', videoParams);
      const response = await generateMarketingVideo(videoParams);

      console.log('🎬 Generation response:', response);

      if (response.status === 'processing' && response.jobId) {
        console.log('⏳ Video is processing with jobId:', response.jobId);
        setJobId(response.jobId);
        setPollingStatus('Processing your video...');
        toast.success('Video generation started! ✨');
      } else if (response.status === 'completed' && response.videoUrl) {
        console.log('✅ Video completed:', response.videoUrl);
        setVideoUrl(response.videoUrl);
        setIsGenerating(false);
        setJobId(null);
        setPollingStatus('');
        toast.success('Video ready! 🎬');
      } else if (response.status === 'failed') {
        console.error('❌ Generation failed:', response.message);
        throw new Error(response.message || 'Video generation failed');
      } else {
        console.error('❌ Unknown response:', response);
        throw new Error(response.message || 'Unknown error');
      }
    } catch (error) {
      console.error('❌ Generation error:', error);
      const errorMessage = error instanceof Error ? error.message : String(error);
      setError(errorMessage);
      setIsGenerating(false);
      setJobId(null);
      setPollingStatus('');
      toast.error(`Failed: ${errorMessage}`);
    }
  };

  const handleDownloadVideo = () => {
    if (!videoUrl) return;

    const link = document.createElement('a');
    link.href = videoUrl;
    link.download = `${formData.productName}-marketing-video.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Video download started');
  };

  const handleShareVideo = () => {
    if (!videoUrl) return;

    const shareText = `Check out this amazing marketing video for ${formData.productName}! 🎬\n${window.location.href}`;

    if (navigator.share) {
      navigator.share({
        title: 'Marketing Video',
        text: shareText,
        url: videoUrl,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareText);
      toast.success('Share link copied to clipboard!');
    }
  };

  const handleRegenerateVideo = () => {
    setVideoUrl('');
    setJobId('');
    handleGenerateVideo();
  };

  return (
    <div className="h-full overflow-y-auto bg-background">
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Marketing Content Generator</h1>
            <p className="text-muted-foreground">Create AI-powered marketing videos with Vertex AI Veo 3</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Film className="w-5 h-5" />
                  Campaign Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleGenerateVideo} className="space-y-4">
                  {/* Product Name */}
                  <div>
                    <label className="text-sm font-medium">Product/Service Name*</label>
                    <input
                      type="text"
                      placeholder="e.g., Pumpkin Spice Latte"
                      value={formData.productName}
                      onChange={e => handleInputChange('productName', e.target.value)}
                      className="w-full mt-2 px-3 py-2 border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                      disabled={isGenerating}
                    />
                  </div>

                  {/* Campaign Goal */}
                  <div>
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      Campaign Goal*
                    </label>
                    <select
                      value={formData.campaignGoal}
                      onChange={e => handleInputChange('campaignGoal', e.target.value)}
                      className="w-full mt-2 px-3 py-2 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                      disabled={isGenerating}
                    >
                      {campaignGoals.map(goal => (
                        <option key={goal} value={goal}>
                          {goal}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Duration */}
                  <div>
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Duration*
                    </label>
                    <select
                      value={formData.duration}
                      onChange={e => handleInputChange('duration', parseInt(e.target.value))}
                      className="w-full mt-2 px-3 py-2 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                      disabled={isGenerating}
                    >
                      {durations.map(dur => (
                        <option key={dur} value={dur}>
                          {dur} seconds
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Style */}
                  <div>
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Palette className="w-4 h-4" />
                      Style*
                    </label>
                    <select
                      value={formData.style}
                      onChange={e => handleInputChange('style', e.target.value)}
                      className="w-full mt-2 px-3 py-2 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                      disabled={isGenerating}
                    >
                      {styles.map(s => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Additional Details */}
                  <div>
                    <label className="text-sm font-medium">Additional Details</label>
                    <Textarea
                      placeholder="Any specific requirements or details for the video..."
                      value={formData.additionalDetails}
                      onChange={e => handleInputChange('additionalDetails', e.target.value)}
                      disabled={isGenerating}
                      className="mt-2 min-h-24"
                    />
                  </div>

                  {/* Generate Button */}
                  <Button
                    type="submit"
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate Video
                      </>
                    )}
                  </Button>

                  {/* Status */}
                  {pollingStatus && (
                    <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 dark:bg-blue-950/30 p-3 rounded-lg">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {pollingStatus}
                    </div>
                  )}
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Preview / Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <AnimatePresence mode="wait">
              {isGenerating || jobId ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-4"
                >
                  <Card className="h-full flex items-center justify-center min-h-96">
                    <div className="text-center space-y-4">
                      <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto" />
                      <div>
                        <p className="font-medium text-lg">Generating your video...</p>
                        <p className="text-sm text-muted-foreground mt-2">
                          {pollingStatus || 'This typically takes 2-3 minutes'}
                        </p>
                        <p className="text-xs text-muted-foreground mt-4">
                          ⏱️ Please keep this page open
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ) : videoUrl ? (
                <motion.div
                  key="video"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-4"
                >
                  {/* Video Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                        Generated Video
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Video Player */}
                      <div className="bg-black rounded-lg overflow-hidden">
                        <video
                          ref={videoRef}
                          controls
                          className="w-full aspect-video"
                          src={videoUrl}
                        >
                          Your browser does not support the video tag.
                        </video>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          onClick={handleDownloadVideo}
                          variant="outline"
                          className="gap-2"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                        <Button
                          onClick={handleShareVideo}
                          variant="outline"
                          className="gap-2"
                        >
                          <Share2 className="w-4 h-4" />
                          Share
                        </Button>
                      </div>

                      {/* Info */}
                      <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-4 space-y-2 text-sm">
                        <p className="font-medium">Video Details:</p>
                        <ul className="space-y-1 text-muted-foreground">
                          <li>✅ Product: {formData.productName}</li>
                          <li>✅ Goal: {formData.campaignGoal}</li>
                          <li>✅ Duration: {formData.duration}s</li>
                          <li>✅ Style: {formData.style}</li>
                        </ul>
                      </div>

                      {/* Regenerate */}
                      <Button
                        onClick={handleRegenerateVideo}
                        variant="outline"
                        className="w-full gap-2"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Generate Another Version
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <Card className="h-full flex items-center justify-center min-h-96">
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-200 to-purple-200 dark:from-blue-900 dark:to-purple-900 rounded-full flex items-center justify-center mx-auto">
                        <Play className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="font-medium">No video generated yet</p>
                        <p className="text-sm text-muted-foreground">
                          Fill in the campaign details and click "Generate Video" to create your marketing content
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-4 space-y-3"
        >
          <p className="font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Tips for Better Videos
          </p>
          <ul className="text-sm space-y-2 text-muted-foreground">
            <li>✨ Be specific about your product features and benefits</li>
            <li>✨ Choose a style that matches your brand identity</li>
            <li>✨ Use additional details to customize the video further</li>
            <li>✨ Shorter videos (5-10s) work better for social media</li>
            <li>✨ Always preview and test your video before sharing</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
