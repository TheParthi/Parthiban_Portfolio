"use client";

import { useState } from 'react';
import { projects, type Project } from '@/lib/projects';
import { ProjectCard } from '@/components/project-card';
import { ProjectDetails } from '@/components/project-details';
import { Dialog } from '@/components/ui/dialog';
import { AnimateOnScroll } from '../ui/animate-on-scroll';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleOpenProject = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="py-20 sm:py-32">
      <div className="container mx-auto">
        <AnimateOnScroll>
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-center mb-12">
            Featured Work
          </h2>
        </AnimateOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <AnimateOnScroll key={project.id} delay={index * 100}>
              <ProjectCard
                project={project}
                onClick={() => handleOpenProject(project)}
              />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
      <Dialog open={!!selectedProject} onOpenChange={(isOpen) => !isOpen && handleCloseProject()}>
        {selectedProject && <ProjectDetails project={selectedProject} />}
      </Dialog>
    </section>
  );
}
