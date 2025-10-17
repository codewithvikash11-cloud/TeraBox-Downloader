import { Mail, MessageSquare } from "lucide-react";
import { Card } from "@/components/ui/card";

const Contact = () => {
  return (
    <section id="contact" className="bg-gradient-subtle py-20">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <div className="mb-12">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Need Help?
          </h2>
          <p className="text-lg text-muted-foreground">
            We're here to assist you with any questions or issues
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="group rounded-2xl border-2 p-8 shadow-elegant transition-smooth hover:scale-105 hover:shadow-premium">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg">
              <Mail className="h-8 w-8 text-white" />
            </div>
            <h3 className="mb-2 text-xl font-bold">Email Support</h3>
            <p className="mb-4 text-muted-foreground">
              Get in touch with our support team
            </p>
            <a
              href="mailto:support@teraboxdownloader.com"
              className="font-semibold text-primary transition-colors hover:text-accent"
            >
              support@teraboxdownloader.com
            </a>
          </Card>

          <Card className="group rounded-2xl border-2 p-8 shadow-elegant transition-smooth hover:scale-105 hover:shadow-premium">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg">
              <MessageSquare className="h-8 w-8 text-white" />
            </div>
            <h3 className="mb-2 text-xl font-bold">Live Chat</h3>
            <p className="mb-4 text-muted-foreground">
              Chat with us for instant help
            </p>
            <button className="font-semibold text-primary transition-colors hover:text-accent">
              Start Chat
            </button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
