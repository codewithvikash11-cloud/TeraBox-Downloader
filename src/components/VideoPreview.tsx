import { Play, Download, Link as LinkIcon, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface VideoData {
  title: string;
  thumbnail: string;
  videoUrl: string;
  fileSize?: string;
  duration?: string;
}

interface VideoPreviewProps {
  videoData: VideoData | null;
}

const VideoPreview = ({ videoData }: VideoPreviewProps) => {
  const [downloading, setDownloading] = useState(false);
  const { toast } = useToast();

  if (!videoData) return null;

  const handleDownload = async () => {
    setDownloading(true);
    try {
      // Simulate download process
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Trigger download
      const link = document.createElement("a");
      link.href = videoData.videoUrl;
      link.download = videoData.title || "video.mp4";
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "Download Started",
        description: "Your video download has been initiated.",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "There was an error downloading the video.",
        variant: "destructive",
      });
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(videoData.videoUrl);
    toast({
      title: "Link Copied",
      description: "Video link copied to clipboard.",
    });
  };

  return (
    <section className="container mx-auto max-w-5xl px-4 py-12">
      <div className="animate-fade-in">
        <Card className="overflow-hidden rounded-2xl border-2 shadow-premium">
          {/* Video Player */}
          <div className="relative aspect-video w-full overflow-hidden bg-black">
            <video
              controls
              poster={videoData.thumbnail}
              className="h-full w-full"
              src={videoData.videoUrl}
            >
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Video Info */}
          <div className="space-y-6 p-6">
            <div>
              <h2 className="mb-2 text-2xl font-bold">{videoData.title}</h2>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                {videoData.fileSize && (
                  <span className="flex items-center gap-1">
                    <Download className="h-4 w-4" />
                    {videoData.fileSize}
                  </span>
                )}
                {videoData.duration && (
                  <span className="flex items-center gap-1">
                    <Play className="h-4 w-4" />
                    {videoData.duration}
                  </span>
                )}
              </div>
            </div>

            {/* Download Controls */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={handleDownload}
                disabled={downloading}
                className="flex-1 rounded-xl bg-gradient-to-r from-primary to-accent py-6 text-base font-semibold shadow-elegant transition-smooth hover:scale-105 hover:shadow-premium"
              >
                {downloading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Downloading...
                  </>
                ) : (
                  <>
                    <Download className="mr-2 h-5 w-5" />
                    Download Full HD
                  </>
                )}
              </Button>
              
              <Button
                onClick={handleCopyLink}
                variant="outline"
                className="rounded-xl border-2 py-6 text-base font-semibold transition-smooth hover:scale-105"
              >
                <LinkIcon className="mr-2 h-5 w-5" />
                Copy Direct Link
              </Button>
            </div>

            <p className="text-center text-xs text-muted-foreground">
              Use this tool only for content you own or have permission to download.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default VideoPreview;
