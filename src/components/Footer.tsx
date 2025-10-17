import { Download } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-card py-12">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-8 flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-elegant">
              <Download className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold">TeraBox Downloader</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <a
              href="#privacy"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Terms of Service
            </a>
            <a
              href="#dmca"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              DMCA Notice
            </a>
          </nav>
        </div>

        <div className="border-t border-border/40 pt-8 text-center">
          <p className="mb-2 text-sm text-muted-foreground">
            © {currentYear} TeraBox Downloader. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Use this tool only for content you own or have permission to download.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
