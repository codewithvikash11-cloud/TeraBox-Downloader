import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import VideoPreview from "@/components/VideoPreview";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";

interface VideoData {
  title: string;
  thumbnail: string;
  videoUrl: string;
  fileSize?: string;
  duration?: string;
}

const Index = () => {
  const [loading, setLoading] = useState(false);
  const [videoData, setVideoData] = useState<VideoData | null>(null);
  const { toast } = useToast();

  const handleFetch = async (url: string) => {
    setLoading(true);
    setVideoData(null);

    try {
      // Simulate API call - In production, replace with actual API
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock video data - Replace with actual API response
      const mockData: VideoData = {
        title: "Sample TeraBox Video",
        thumbnail: "https://via.placeholder.com/1280x720",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        fileSize: "156 MB",
        duration: "10:34",
      };

      setVideoData(mockData);

      toast({
        title: "Video Loaded",
        description: "Your video is ready to preview and download!",
      });

      // Scroll to video preview
      setTimeout(() => {
        const videoSection = document.querySelector("#video-preview");
        if (videoSection) {
          videoSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch video. Please check the URL and try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero onFetch={handleFetch} loading={loading} />
        <div id="video-preview">
          <VideoPreview videoData={videoData} />
        </div>
        <HowItWorks />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
