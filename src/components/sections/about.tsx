"use client";

import Image from 'next/image';
import { AnimateOnScroll } from '../ui/animate-on-scroll';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 sm:py-32 bg-accent/10">
      <div className="container mx-auto">
        <AnimateOnScroll>
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-center mb-12 text-gradient">
            About Me
          </h2>
        </AnimateOnScroll>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center px-4">
          <AnimateOnScroll className="space-y-6" delay={200}>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm Parthiban Gunasekaran, an AI & Full Stack Developer driven by a passion for crafting intelligent, efficient, and scalable digital solutions. With a strong foundation in artificial intelligence, cloud computing, and cybersecurity, I aim to build impactful technologies that blend innovation with real-world value.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll delay={400}>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-4 glass-effect">
                <Image
                  src="https://res.cloudinary.com/dexfyiagk/image/upload/v1761499118/IMG-20250806-WA0197_1_kybgmf.jpg"
                  alt="Parthiban Gunasekaran"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
