import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is this service free?",
    answer: "Yes, TeraBox Downloader is completely free to use. There are no hidden fees or premium tiers.",
  },
  {
    question: "What video quality can I download?",
    answer: "You can download videos in Full HD (1080p), HD (720p), or SD (480p) depending on availability.",
  },
  {
    question: "Is it safe to use?",
    answer: "Absolutely. We don't store any of your data or video files. All downloads are direct from TeraBox servers.",
  },
  {
    question: "Do I need to create an account?",
    answer: "No account needed! Just paste your link and start downloading immediately.",
  },
  {
    question: "Can I download private videos?",
    answer: "Only public TeraBox videos can be downloaded. You must have the proper permissions for any content you download.",
  },
  {
    question: "What formats are supported?",
    answer: "We support MP4 video format, which is compatible with all devices and players.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about TeraBox Downloader
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="rounded-2xl border-2 bg-card px-6 shadow-elegant transition-smooth hover:shadow-premium"
            >
              <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
