import { Link2, Play, Download } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    icon: Link2,
    title: "Paste Link",
    description: "Copy and paste your TeraBox video URL into the input field above.",
  },
  {
    icon: Play,
    title: "Preview Video",
    description: "Watch the video directly in your browser with our built-in player.",
  },
  {
    icon: Download,
    title: "Download",
    description: "Choose your quality and download the video in Full HD to your device.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="bg-gradient-subtle py-20">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Get your videos in three simple steps
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden rounded-2xl border-2 border-border p-6 shadow-elegant hover-lift cursor-pointer bg-card"
            >
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl gradient-red shadow-red-glow group-hover:scale-110 transition-bounce">
                <step.icon className="h-8 w-8 text-white" />
              </div>
              <div className="absolute right-4 top-4 text-7xl font-bold text-primary/10 group-hover:text-primary/20 transition-smooth">
                {index + 1}
              </div>
              <h3 className="mb-3 text-xl font-bold text-foreground group-hover:text-primary transition-smooth">{step.title}</h3>
              <p className="text-muted-foreground group-hover:text-foreground transition-smooth">{step.description}</p>
              
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-smooth rounded-2xl" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
