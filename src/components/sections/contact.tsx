import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { AnimateOnScroll } from "../ui/animate-on-scroll";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 sm:py-32 text-center">
      <div className="container mx-auto">
        <AnimateOnScroll>
          <h2 className="text-4xl md:text-5xl font-bold font-headline mb-4">
            Let's Create Together
          </h2>
        </AnimateOnScroll>
        <AnimateOnScroll delay={200}>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </AnimateOnScroll>
        <AnimateOnScroll delay={400}>
          <Button size="lg" asChild>
            <a href="mailto:hello@motioncraft.com">
              Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default ContactSection;
