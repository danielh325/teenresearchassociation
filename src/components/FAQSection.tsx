import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Does Teen Research Association have a 501(c)(3) status?",
    answer: "Yes, Teen Research Association is a registered 501(c)(3) tax-exempt nonprofit organization. All donations are tax-deductible to the extent allowed by law.",
  },
  {
    question: "Who is this for?",
    answer: "Teen Research Association is designed for middle school and high school students who are passionate about research and want to develop their skills, network with peers, and contribute to the scientific community.",
  },
  {
    question: "Do I need to pay to become a member?",
    answer: "No, membership is completely free! We believe that access to research opportunities should be available to all students regardless of their financial situation.",
  },
  {
    question: "When will the research conference be?",
    answer: "Our Teen Research Conference is held annually. Please check our Research Conference page for the most up-to-date information on dates, submission deadlines, and registration.",
  },
  {
    question: "How can I ask more questions?",
    answer: "You can reach out to us through our contact form or email us directly at team@teenresearchassociation.org. We're happy to answer any questions you may have!",
  },
];

const FAQSection = () => {
  return (
    <section className="py-16 sm:py-24 glass-section relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-white/20 pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 max-w-3xl relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <p className="section-label">FAQ</p>
          <h2 className="section-title text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Here are the answers to the most frequently asked questions
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="glass-card-strong rounded-2xl px-4 sm:px-6"
            >
              <AccordionTrigger className="text-left text-foreground font-semibold text-sm sm:text-base py-5 sm:py-6 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm pb-5 sm:pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
