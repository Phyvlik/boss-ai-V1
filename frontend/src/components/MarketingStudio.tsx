import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Sparkles, Image as ImageIcon, Video, Download, Loader2, Wand2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { generateMarketingPoster } from '../lib/services/imagen';
import { generateMarketingVideo } from '../lib/services/veo';
import { toast } from 'sonner';

interface GeneratedAsset {
  id: string;
  type: 'image' | 'video';
  prompt: string;
  url: string;
  timestamp: Date;
  model: string;
}

export function MarketingStudio() {
  const [imagePrompt, setImagePrompt] = useState('');
  const [videoPrompt, setVideoPrompt] = useState('');
  const [videoDuration, setVideoDuration] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [assets, setAssets] = useState<GeneratedAsset[]>([
    {
      id: '1',
      type: 'image',
      prompt: 'Cozy coffee shop with autumn vibes, seasonal latte, warm lighting',
      url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format',
      timestamp: new Date('2025-11-07'),
      model: 'Imagen 3',
    },
    {
      id: '2',
      type: 'image',
      prompt: 'Modern minimalist coffee shop promotional poster with typography',
      url: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&auto=format',
      timestamp: new Date('2025-11-06'),
      model: 'Imagen 3',
    },
  ]);

  const handleGenerateImage = async () => {
    if (!imagePrompt.trim() || isGenerating) return;

    setIsGenerating(true);
    toast.info('Generating image with Imagen 3...');

    try {
      // Call real Imagen 3 API
      const imageUrl = await generateMarketingPoster('cafe', imagePrompt, 'modern');

      const newAsset: GeneratedAsset = {
        id: Date.now().toString(),
        type: 'image',
        prompt: imagePrompt,
        url: imageUrl,
        timestamp: new Date(),
        model: 'Imagen 3',
      };

      setAssets(prev => [newAsset, ...prev]);
      setImagePrompt('');
      toast.success('Image generated successfully!');
    } catch (error) {
      console.error('Error generating image:', error);
      toast.error('Failed to generate image. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateVideo = async () => {
    if (!videoPrompt.trim() || isGenerating) return;

    setIsGenerating(true);
    toast.info('Generating video with Veo 3.1... This may take a moment.');

    try {
      // Call real Veo 3.1 API
      const videoUrl = await generateMarketingVideo('cafe', videoPrompt, videoDuration);

      const newAsset: GeneratedAsset = {
        id: Date.now().toString(),
        type: 'video',
        prompt: videoPrompt,
        url: videoUrl,
        timestamp: new Date(),
        model: 'Veo 3.1',
      };

      setAssets(prev => [newAsset, ...prev]);
      setVideoPrompt('');
      toast.success('Video generated successfully!');
    } catch (error) {
      console.error('Error generating video:', error);
      toast.error('Failed to generate video. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const suggestedPrompts = [
    'Create a promotional poster for our new seasonal pumpkin spice latte',
    'Design a social media post announcing extended weekend hours',
    'Generate a cozy autumn-themed coffee shop advertisement',
    'Create a minimalist logo reveal animation for instagram',
  ];

  return (
    <div className="h-full overflow-y-auto bg-background">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            Marketing Studio
          </h2>
          <p className="text-muted-foreground mt-1">
            AI-powered image and video generation with Imagen 3 & Veo 3.1
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Assets Created</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl">{assets.length}</span>
                <Badge variant="secondary">This month</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Images</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl">
                  {assets.filter(a => a.type === 'image').length}
                </span>
                <ImageIcon className="w-4 h-4 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Videos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl">
                  {assets.filter(a => a.type === 'video').length}
                </span>
                <Video className="w-4 h-4 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Generation Interface */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="w-5 h-5" />
              Generate New Asset
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="image" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="image" className="gap-2">
                  <ImageIcon className="w-4 h-4" />
                  Image Generation
                </TabsTrigger>
                <TabsTrigger value="video" className="gap-2">
                  <Video className="w-4 h-4" />
                  Video Generation
                </TabsTrigger>
              </TabsList>

              <TabsContent value="image" className="space-y-4">
                <div className="space-y-2">
                  <Label>Describe your image</Label>
                  <Textarea
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    placeholder="e.g., A vibrant promotional poster for a coffee shop featuring autumn colors, pumpkin spice latte, and cozy atmosphere"
                    className="min-h-[100px]"
                    disabled={isGenerating}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">Quick prompts</Label>
                  <div className="flex flex-wrap gap-2">
                    {suggestedPrompts.slice(0, 3).map((prompt, idx) => (
                      <button
                        key={idx}
                        onClick={() => setImagePrompt(prompt)}
                        className="text-xs px-3 py-1.5 rounded-full bg-accent hover:bg-accent/80 transition-colors text-left"
                        disabled={isGenerating}
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    onClick={handleGenerateImage}
                    disabled={!imagePrompt.trim() || isGenerating}
                    className="gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Generating with Imagen 3...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Generate Image
                      </>
                    )}
                  </Button>
                  <Badge variant="outline" className="gap-1">
                    <Sparkles className="w-3 h-3" />
                    Powered by Google Imagen 3
                  </Badge>
                </div>
              </TabsContent>

              <TabsContent value="video" className="space-y-4">
                <div className="space-y-2">
                  <Label>Describe your video</Label>
                  <Textarea
                    value={videoPrompt}
                    onChange={(e) => setVideoPrompt(e.target.value)}
                    placeholder="e.g., A smooth camera movement through a modern coffee shop, showing baristas at work, steam rising from espresso machines, ending with a close-up of a latte art pour"
                    className="min-h-[100px]"
                    disabled={isGenerating}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Duration</Label>
                  <Input
                    type="number"
                    value={videoDuration}
                    onChange={(e) => setVideoDuration(parseInt(e.target.value) || 5)}
                    placeholder="5"
                    className="w-32"
                    disabled={isGenerating}
                    min={1}
                    max={30}
                  />
                  <p className="text-xs text-muted-foreground">seconds (1-30)</p>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    onClick={handleGenerateVideo}
                    disabled={!videoPrompt.trim() || isGenerating}
                    className="gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Generating with Veo 3.1...
                      </>
                    ) : (
                      <>
                        <Video className="w-4 h-4" />
                        Generate Video
                      </>
                    )}
                  </Button>
                  <Badge variant="outline" className="gap-1">
                    <Video className="w-3 h-3" />
                    Powered by Google Veo 3.1
                  </Badge>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Generated Assets */}
        <div className="space-y-3">
          <h3 className="text-lg">Your Assets</h3>
          {assets.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Sparkles className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  No assets generated yet. Create your first image or video above.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {assets.map((asset) => (
                <Card key={asset.id} className="overflow-hidden">
                  <div className="aspect-video relative bg-muted">
                    <img
                      src={asset.url}
                      alt={asset.prompt}
                      className="w-full h-full object-cover"
                    />
                    {asset.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                          <Video className="w-6 h-6 text-black" />
                        </div>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <Badge variant="secondary" className="gap-1">
                        {asset.type === 'image' ? (
                          <ImageIcon className="w-3 h-3" />
                        ) : (
                          <Video className="w-3 h-3" />
                        )}
                        {asset.model}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {asset.timestamp.toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm line-clamp-2">{asset.prompt}</p>
                    <Button variant="outline" size="sm" className="w-full gap-2">
                      <Download className="w-4 h-4" />
                      Download
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}