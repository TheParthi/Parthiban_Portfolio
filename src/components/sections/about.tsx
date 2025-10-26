import Image from 'next/image';
import { AiIntroForm } from '../ai-intro-form';
import { AnimateOnScroll } from '../ui/animate-on-scroll';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 sm:py-32 bg-accent/10">
      <div className="container mx-auto">
        <AnimateOnScroll>
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-center mb-12">
            About Me
          </h2>
        </AnimateOnScroll>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimateOnScroll className="space-y-6 text-lg text-muted-foreground" delay={200}>
            <p>
              I'm a passionate designer and developer with a love for creating fluid, engaging, and beautiful digital experiences. My work is driven by a deep appreciation for motion and its power to tell stories and guide users.
            </p>
            <p>
              With a background in both graphic design and front-end development, I bridge the gap between aesthetics and functionality. I specialize in crafting interactive UIs with advanced animations that not only look good but also feel intuitive and responsive.
            </p>
            <p>
              This portfolio is a showcase of my journey in exploring the intersection of technology and art.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll delay={400}>
            <AiIntroForm />
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
