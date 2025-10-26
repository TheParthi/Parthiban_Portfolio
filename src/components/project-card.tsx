import Image from 'next/image';
import { type Project } from '@/lib/projects';
import { cn } from '@/lib/utils';
import { Card, CardContent } from './ui/card';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <Card 
      className="group overflow-hidden relative cursor-pointer border-2 border-transparent hover:border-primary transition-all duration-300"
      onClick={onClick}
    >
      <CardContent className="p-0">
        <Image
          src={project.imageUrl}
          alt={project.title}
          width={600}
          height={400}
          data-ai-hint={project.imageHint}
          className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <h3 className="font-headline text-2xl font-bold text-white mb-2 transform transition-transform duration-300 group-hover:-translate-y-2">
            {project.title}
          </h3>
          <p className="text-primary-foreground/80 opacity-0 transform transition-all duration-300 group-hover:opacity-100 group-hover:-translate-y-2">
            {project.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
