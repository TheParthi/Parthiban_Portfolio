"use client";

import { projects } from '@/lib/projects';
import { EnhancedProjectCard } from '@/components/enhanced-project-card';
import { AnimateOnScroll } from '../ui/animate-on-scroll';

export default function ProjectsSection() {
  const handleOpenProject = () => {
    // Projects open via their individual buttons now
  };

  return (
    <section id="projects" className="py-20 sm:py-32 relative">
      {/* Section Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto relative z-10">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-headline mb-4 text-gradient">
              Featured Work
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Discover a collection of projects that showcase innovation, creativity, and technical excellence.
            </p>
          </div>
        </AnimateOnScroll>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4">
          {projects.map((project, index) => (
            <AnimateOnScroll 
              key={project.id} 
              delay={index * 150}
              className="h-full"
            >
              <EnhancedProjectCard
                project={project}
                onClick={handleOpenProject}
              />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
