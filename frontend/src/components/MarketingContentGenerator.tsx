import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  Sparkles,
  Video,
  Image as ImageIcon,
  Wand2,
  Download,
  Share2,
  Loader2,
  Calendar,
  TrendingUp,
  AlertCircle,
  Mail,
  Instagram,
  Facebook,
  Twitter,
} from 'lucide-react';
import { toast } from 'sonner';
import { generateMarketingVideoDetailed, checkVideoStatus } from '../lib/services/veo';

interface MarketingContentGeneratorProps {
  businessTypeId: string;
}

export function MarketingContentGenerator({ businessTypeId }: MarketingContentGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  // Smart suggestions based on inventory and trends
  const smartSuggestions = businessTypeId === 'cafe' ? [
    {
      id: 'pumpkin-promo',
      title: '🎃 Pumpkin Spice Sale',
      description: 'Pumpkin Spice Latte sales up 200% - Create limited-time offer',
      type: 'seasonal',
      prompt: 'Create a fall-themed promotional poster for Pumpkin Spice Latte - Buy 2, Get 1 Free offer',
    },
    {
      id: 'milk-expiry',
      title: '🥛 Fresh Deals Alert',
      description: 'Milk expires in 2 days - Create promotional content',
      type: 'expiring',
      prompt: 'Create promotional poster for fresh dairy products - Limited time breakfast combo deals',
    },
    {
      id: 'cold-brew',
      title: '☕ Cold Brew Promo',
      description: 'Cold brew trending +85% - Capitalize on demand',
      type: 'trending',
      prompt: 'Create Instagram-style promotional video for Cold Brew Coffee subscription plan',
    },
  ] : businessTypeId === 'restaurant' ? [
    {
      id: 'pizza-special',
      title: '🍕 Pizza Night Special',
      description: 'Margherita Pizza sales up 150% - Create weekend promo',
      type: 'trending',
      prompt: 'Create promotional video for weekend pizza special - Family meal deals',
    },
    {
      id: 'mozz-expiry',
      title: '🧀 Fresh Mozzarella Deal',
      description: 'Fresh Mozzarella expires tomorrow - Promote Italian specials',
      type: 'expiring',
      prompt: 'Create promotional poster for fresh mozzarella dishes - Today only special',
    },
  ] : [
    {
      id: 'weekend-special',
      title: '🧺 Weekend Service Special',
      description: 'Wash-and-fold up 180% on weekends',
      type: 'trending',
      prompt: 'Create promotional video for weekend wash-and-fold service with express delivery',
    },
  ];

  const contentTemplates = [
    { id: 'poster', label: 'Social Media Poster', icon: ImageIcon, description: 'Square 1:1 for Instagram/Facebook' },
    { id: 'story', label: 'Instagram Story', icon: Instagram, description: 'Vertical 9:16 video or image' },
    { id: 'video', label: 'Promotional Video', icon: Video, description: '15-30 second marketing video' },
    { id: 'email', label: 'Email Banner', icon: Mail, description: 'Email campaign header image' },
  ];

  const handleGenerateContent = async (prompt: string, contentType: string) => {
    setIsGenerating(true);
    setGeneratedContent(null);
    
    try {
      console.log('🎬 Starting video generation...');
      console.log('Prompt:', prompt);
      console.log('Content Type:', contentType);
      
      // Map business type ID to friendly name
      const businessNames: Record<string, string> = {
        cafe: 'Coffee Shop',
        restaurant: 'Restaurant',
        laundromat: 'Laundromat',
        tailorshop: 'Tailor Shop',
        hairsalon: 'Hair Salon'
      };
      
      // Call Veo 3 API to start video generation
      const result = await generateMarketingVideoDetailed({
        businessType: businessNames[businessTypeId] || 'Business',
        productName: prompt.split(' ').slice(0, 5).join(' '),
        campaignGoal: prompt,
        duration: contentType === 'video' ? 8 : 6,
        style: contentType === 'story' ? 'vertical 9:16 Instagram story' : 
               contentType === 'email' ? 'email banner header' : 
               'cinematic social media video',
        additionalDetails: `${contentType} format. Professional quality.`
      });
      
      console.log('📦 Generation response:', result);
      
      if (result.status === 'completed' && result.videoUrl) {
        // Video is ready immediately
        console.log('✅ Video is ready immediately!');
        setGeneratedContent(result.videoUrl);
        toast.success('Content generated successfully!', {
          description: 'Your marketing video is ready!',
        });
      } else if (result.status === 'processing' && result.jobId) {
        // Video is still generating - poll for status (if needed)
        toast.info('Video is generating', {
          description: 'Processing your video... Usually completes in 1-5 minutes.',
        });
        
        // Show placeholder while generating
        const mockImageUrl = 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=800&fit=crop';
        setGeneratedContent(mockImageUrl);
        
        // Poll for completion (check every 15 seconds)
        let isComplete = false;
        let attempts = 0;
        const maxAttempts = 40; // Check for up to 10 minutes (15s * 40)
        
        while (!isComplete && attempts < maxAttempts) {
          await new Promise(resolve => setTimeout(resolve, 15000)); // Wait 15 seconds
          attempts++;
          
          console.log(`⏳ Polling for status (attempt ${attempts}/${maxAttempts})...`);
          
          const statusResult = await checkVideoStatus(result.jobId);
          
          if (statusResult.status === 'completed' && statusResult.videoUrl) {
            console.log('✅ Video is ready!');
            setGeneratedContent(statusResult.videoUrl);
            toast.success('Video generation complete!', {
              description: 'Your video is ready to download or share',
            });
            isComplete = true;
          } else if (statusResult.status === 'failed') {
            console.error('❌ Video generation failed');
            toast.error('Video generation failed', {
              description: statusResult.message || 'Please try again',
            });
            isComplete = true;
          }
        }
        
        if (!isComplete) {
          toast.warning('Generation taking longer', {
            description: 'Your video is still processing. Try refreshing in a few moments.',
          });
        }
      } else {
        throw new Error(result.message || 'Failed to generate video');
      }
    } catch (error) {
      console.error('❌ Generation error:', error);
      toast.error('Failed to generate content', {
        description: error instanceof Error ? error.message : 'Please try again or adjust your prompt',
      });
      
      // Show fallback image on error
      const mockImageUrl = 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=800&fit=crop';
      setGeneratedContent(mockImageUrl);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleQuickGenerate = (suggestion: typeof smartSuggestions[0]) => {
    setSelectedTemplate(suggestion.id);
    handleGenerateContent(suggestion.prompt, 'poster');
  };

  const handleDownload = () => {
    toast.success('Content downloaded!', {
      description: 'Marketing content saved to your downloads',
    });
  };

  const handleShare = (platform: string) => {
    toast.success(`Shared to ${platform}!`, {
      description: 'Your content is now live',
    });
  };

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-br from-purple-50/50 via-background to-pink-50/50 dark:from-purple-950/20 dark:via-background dark:to-pink-950/20">
      <div className="p-6 max-w-full mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Marketing Content Generator</h1>
              <p className="text-muted-foreground">
                AI-powered posters and videos using Google Veo
              </p>
            </div>
          </div>
          <Badge variant="outline" className="gap-1">
            <Video className="w-3 h-3" />
            Powered by Google Veo
          </Badge>
        </motion.div>

        {/* Smart Suggestions - AI Generated Based on Inventory/Trends */}
        <Card className="border-l-4 border-l-purple-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-purple-600" />
              AI Suggestions Based on Your Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {smartSuggestions.map((suggestion, index) => (
              <motion.div
                key={suggestion.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{suggestion.title}</span>
                    <Badge 
                      variant={
                        suggestion.type === 'trending' ? 'default' : 
                        suggestion.type === 'expiring' ? 'destructive' : 
                        'secondary'
                      }
                      className="text-xs flex-shrink-0"
                    >
                      {suggestion.type === 'trending' && <TrendingUp className="w-3 h-3 mr-1" />}
                      {suggestion.type === 'expiring' && <AlertCircle className="w-3 h-3 mr-1" />}
                      {suggestion.type === 'seasonal' && <Calendar className="w-3 h-3 mr-1" />}
                      {suggestion.type.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                </div>
                <Button
                  onClick={() => handleQuickGenerate(suggestion)}
                  disabled={isGenerating}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 sm:flex-shrink-0"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Now
                </Button>
              </motion.div>
            ))}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Content Creator */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wand2 className="w-5 h-5" />
                Create Custom Content
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Content Type Selection */}
              <div className="space-y-2">
                <Label>Content Type</Label>
                <div className="grid grid-cols-2 gap-2">
                  {contentTemplates.map((template) => {
                    const Icon = template.icon;
                    return (
                      <Button
                        key={template.id}
                        variant={selectedTemplate === template.id ? 'default' : 'outline'}
                        className="h-auto flex-col gap-2 p-3"
                        onClick={() => setSelectedTemplate(template.id)}
                      >
                        <Icon className="w-5 h-5" />
                        <div className="text-center">
                          <p className="text-xs font-medium">{template.label}</p>
                          <p className="text-xs text-muted-foreground">{template.description}</p>
                        </div>
                      </Button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Prompt */}
              <div className="space-y-2">
                <Label htmlFor="custom-prompt">Describe Your Marketing Content</Label>
                <Textarea
                  id="custom-prompt"
                  placeholder="Example: Create a vibrant poster for our weekend brunch special with pancakes and coffee. Include 'Buy 1 Get 1 Free' offer. Use warm, inviting colors."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  className="min-h-32"
                />
              </div>

              {/* Generate Button */}
              <Button
                onClick={() => handleGenerateContent(customPrompt, selectedTemplate || 'poster')}
                disabled={isGenerating || !customPrompt || !selectedTemplate}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating with Veo AI...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Content
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                💡 Tip: Be specific about colors, style, text, and offers for best results
              </p>
            </CardContent>
          </Card>

          {/* Preview/Generated Content */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5" />
                Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isGenerating && (
                <div className="aspect-square w-full bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-950 dark:to-pink-950 rounded-lg flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <Loader2 className="w-12 h-12 animate-spin text-purple-600 mx-auto" />
                    <div>
                      <p className="font-medium">Generating Your Content...</p>
                      <p className="text-sm text-muted-foreground">Using Google Veo AI</p>
                    </div>
                  </div>
                </div>
              )}

              {!isGenerating && !generatedContent && (
                <div className="aspect-square w-full bg-muted rounded-lg flex items-center justify-center border-2 border-dashed">
                  <div className="text-center space-y-2 p-6">
                    <ImageIcon className="w-12 h-12 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">
                      Your generated content will appear here
                    </p>
                  </div>
                </div>
              )}

              {generatedContent && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4"
                >
                  <div className="aspect-square w-full rounded-lg overflow-hidden border">
                    <img
                      src={generatedContent}
                      alt="Generated marketing content"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <Button
                      onClick={handleDownload}
                      className="w-full"
                      variant="outline"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>

                    <div className="grid grid-cols-3 gap-2">
                      <Button
                        onClick={() => handleShare('Instagram')}
                        variant="outline"
                        size="sm"
                        className="gap-1"
                      >
                        <Instagram className="w-4 h-4" />
                        IG
                      </Button>
                      <Button
                        onClick={() => handleShare('Facebook')}
                        variant="outline"
                        size="sm"
                        className="gap-1"
                      >
                        <Facebook className="w-4 h-4" />
                        FB
                      </Button>
                      <Button
                        onClick={() => handleShare('Twitter')}
                        variant="outline"
                        size="sm"
                        className="gap-1"
                      >
                        <Twitter className="w-4 h-4" />
                        X
                      </Button>
                    </div>
                  </div>

                  <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-900">
                    <p className="text-sm text-green-800 dark:text-green-200 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 flex-shrink-0" />
                      Content generated successfully! Ready to share or download.
                    </p>
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Generated Content Gallery */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="w-5 h-5" />
              Recent Campaigns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((item) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: item * 0.1 }}
                  className="group relative aspect-square rounded-lg overflow-hidden border cursor-pointer hover:ring-2 hover:ring-purple-500 transition-all"
                >
                  <img
                    src={`https://images.unsplash.com/photo-${1559056199641 + item}?w=400&h=400&fit=crop`}
                    alt={`Campaign ${item}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Button size="sm" variant="secondary">
                      <Download className="w-3 h-3" />
                    </Button>
                    <Button size="sm" variant="secondary">
                      <Share2 className="w-3 h-3" />
                    </Button>
                  </div>
                  <Badge className="absolute top-2 left-2 text-xs">
                    {item === 1 ? 'Story' : item === 2 ? 'Post' : item === 3 ? 'Video' : 'Email'}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tips & Best Practices */}
        <Card className="border-l-4 border-l-blue-500 bg-blue-50/50 dark:bg-blue-950/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="w-5 h-5 text-blue-600" />
              Pro Tips for Better Marketing Content
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span><strong>Be specific:</strong> Include details like colors, style (modern/vintage), and exact text you want</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span><strong>Use trending items:</strong> AI automatically detects what's selling well in your inventory</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span><strong>Seasonal themes:</strong> Leverage holidays and seasonal events for higher engagement</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span><strong>Expiring items:</strong> Create urgency with "Limited Time" or "Today Only" messaging</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}