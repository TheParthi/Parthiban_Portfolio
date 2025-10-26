"use client";

import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { AnimateOnScroll } from "../ui/animate-on-scroll";

const HeroSection = () => {
  const handleScrollDown = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <section id="home" className="relative h-[calc(100vh-5rem)] min-h-[500px] flex items-center justify-center text-center overflow-hidden">
      <div className="container z-10">
        <AnimateOnScroll>
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-4 text-glow">
            Crafting Digital Motion
          </h1>
        </AnimateOnScroll>
        <AnimateOnScroll delay={200}>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
            A creative portfolio where design meets dynamic interaction. Explore projects brought to life with seamless animations and advanced transitions.
          </p>
        </AnimateOnScroll>
        <AnimateOnScroll delay={400}>
          <Button size="lg" onClick={handleScrollDown}>
            View My Work <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default HeroSection;
