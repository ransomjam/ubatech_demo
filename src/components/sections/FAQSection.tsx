import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export const FAQSection = () => {
  const faqs = [
    {
      question: "Who can join UBa Tech Camp?",
      answer: "UBa Tech Camp is open to all young Cameroonians aged 12 and above who are passionate about technology. No prior programming experience is required - just bring your enthusiasm to learn!"
    },
    {
      question: "What will I learn at the camp?",
      answer: "You'll learn web development (HTML, CSS, JavaScript), mobile app development, basic programming concepts, UI/UX design, and work on real-world projects. Our curriculum is designed to give you practical skills that are immediately applicable."
    },
    {
      question: "How long is the camp?",
      answer: "The camp runs for 4 weeks with daily sessions. Each day includes theoretical lessons, hands-on coding practice, and project work. By the end, you'll have completed several portfolio-worthy projects."
    },
    {
      question: "What is the cost of registration?",
      answer: "The registration fee is Fcfa 5,000,and the complete program fee is Fcfa 50,000 which covers all learning materials, certificates, and refreshments during the camp. We also offer special mentorship for exceptional students with financial needs."
    },
    {
      question: "Do I need to bring my own laptop?",
      answer: "While having your own laptop is beneficial, it's not mandatory. We have computer labs available for all students. If you have a laptop, please bring it to practice outside of class hours."
    },
    {
      question: "Will I receive a certificate?",
      answer: "Yes! Upon successful completion of the camp, you'll receive a certificate of completion. Students who excel in their projects may also receive special recognition awards."
    },
    {
      question: "What is the referral program?",
      answer: "After registering, you'll receive a unique referral code. Share this code with friends - for each person who registers using your code, you'll earn a commission. It's our way of saying thank you for spreading the word!"
    },
    {
      question: "Where is the camp located?",
      answer: "The camp is held at The University of Bamenda, Bambili. The exact location and directions will be provided in your confirmation email after registration."
    },
    {
      question: "What about meals and accommodation?",
      answer: "We provide refreshments during breaks. The camp is a day program, so accommodation is not included. However, we can help connect you with nearby lodging options if you're coming from outside bambili."
    },
    {
      question: "Can I get help after the camp ends?",
      answer: "Absolutely! You'll become part of our alumni network with access to continued mentorship, job opportunities, and advanced learning resources. We're committed to your long-term success in tech."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <HelpCircle className="w-8 h-8 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Got questions? We've got answers! Here are the most common questions about UBa Tech Camp.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border-2 rounded-lg px-6 bg-card hover:border-primary transition-colors"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-semibold text-lg pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <a 
            href="#contact" 
            className="text-primary font-semibold hover:underline"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Contact us and we'll be happy to help →
          </a>
        </div>
      </div>
    </section>
  );
};
