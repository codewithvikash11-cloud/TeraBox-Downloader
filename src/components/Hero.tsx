import { useState } from "react";
import { Play, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import heroBg from "@/assets/hero-bg-red.jpg";

interface HeroProps {
  onFetch: (url: string) => void;
  loading: boolean;
}

const Hero = ({ onFetch, loading }: HeroProps) => {
  const [url, setUrl] = useState("");
  const { toast } = useToast();

  const handleFetch = () => {
    if (!url.trim()) {
      toast({
        title: "URL Required",
        description: "Please paste a TeraBox video link to continue.",
        variant: "destructive",
      });
      return;
    }

    if (!url.includes("terabox") && !url.includes("1024tera")) {
      toast({
        title: "Invalid URL",
        description: "Please enter a valid TeraBox video link.",
        variant: "destructive",
      });
      return;
    }

    onFetch(url);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        
        {/* Animated Red Orbs - 3D effect */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary rounded-full blur-3xl opacity-20 animate-pulse-slow" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary rounded-full blur-3xl opacity-10 animate-float" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto max-w-4xl px-4 py-20 text-center">
        <div className="mb-8 animate-fade-in">
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl drop-shadow-2xl">
            Download or Stream TeraBox Videos
            <span className="block text-primary mt-2 animate-pulse">Instantly</span>
          </h1>
        </div>
        
        <p className="mb-12 text-xl text-white/90 sm:text-2xl animate-fade-in drop-shadow-lg" style={{ animationDelay: "0.1s" }}>
          Paste your TeraBox link below to fetch and play any video in Full HD
        </p>

        {/* URL Input Form with 3D hover */}
        <div className="mx-auto max-w-2xl space-y-4 animate-fade-in hover-3d" style={{ animationDelay: "0.2s" }}>
          <div className="flex flex-col gap-3 sm:flex-row backdrop-blur-sm bg-white/5 p-3 rounded-2xl border border-white/10 shadow-red-glow">
            <Input
              type="url"
              placeholder="Paste TeraBox video URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleFetch()}
              className="flex-1 h-14 px-6 text-lg border-2 border-white/20 bg-white/10 text-white placeholder:text-white/60 focus:border-primary focus:bg-white/20 transition-all duration-300 hover:bg-white/15"
              disabled={loading}
            />
            <Button 
              onClick={handleFetch}
              disabled={loading}
              className="h-14 px-8 text-lg font-semibold gradient-red hover:scale-105 text-white shadow-red-glow transition-bounce hover:shadow-xl"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Loading...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-5 w-5" />
                  Fetch & Play
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Features with hover lift effect */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          {[
            { icon: "⚡", title: "Lightning Fast", desc: "Instant video fetching" },
            { icon: "🎬", title: "Full HD Quality", desc: "Up to 1080p downloads" },
            { icon: "🔒", title: "100% Secure", desc: "Your privacy matters" }
          ].map((feature, i) => (
            <div key={i} className="backdrop-blur-md bg-white/10 p-6 rounded-xl border border-white/20 hover-lift cursor-pointer">
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-white/70 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
