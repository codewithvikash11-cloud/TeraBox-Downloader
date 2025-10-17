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
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-subtle py-20 md:py-32"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
      
      <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
        <div className="animate-fade-in">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
            <Play className="h-4 w-4" />
            Free & Fast Downloads
          </div>
          
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Download or Stream <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              TeraBox Videos
            </span>{" "}
            Instantly
          </h1>
          
          <p className="mb-10 text-lg text-muted-foreground md:text-xl">
            Paste your TeraBox link below to fetch and play any video in Full HD.
            <br className="hidden sm:block" />
            Fast, free, and incredibly easy to use.
          </p>

          <div className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row">
            <Input
              type="url"
              placeholder="Paste your TeraBox video link here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleFetch()}
              className="h-14 flex-1 rounded-2xl border-2 px-6 text-base shadow-elegant transition-smooth focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/20"
              disabled={loading}
            />
            <Button
              onClick={handleFetch}
              disabled={loading}
              size="lg"
              className="h-14 rounded-2xl bg-gradient-to-r from-primary to-accent px-8 text-base font-semibold shadow-premium transition-smooth hover:scale-105 hover:shadow-xl disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Fetching...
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
      </div>
    </section>
  );
};

export default Hero;
