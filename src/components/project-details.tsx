import { type Project } from "@/lib/projects";
import { DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import Image from 'next/image';

interface ProjectDetailsProps {
  project: Project;
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  // For demo purposes, we use the same image multiple times in the carousel.
  const carouselImages = [project.imageUrl, "https://picsum.photos/seed/details1/1200/800", "https://picsum.photos/seed/details2/1200/800"];

  return (
    <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
      <DialogHeader className="pr-10">
        <DialogTitle className="text-3xl font-headline">{project.title}</DialogTitle>
        <DialogDescription>{project.description}</DialogDescription>
      </DialogHeader>
      <div className="flex-grow overflow-y-auto pr-4 -mr-4">
        <div className="space-y-6">
          <Carousel className="w-full">
            <CarouselContent>
              {carouselImages.map((src, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-video relative rounded-lg overflow-hidden">
                    <Image src={src} alt={`${project.title} image ${index + 1}`} fill className="object-cover" />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
          
          <div>
            <h3 className="font-headline text-xl font-semibold mb-2">About this project</h3>
            <p className="text-muted-foreground">{project.longDescription}</p>
          </div>
          
          <div>
            <h3 className="font-headline text-xl font-semibold mb-3">Technologies & Skills</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DialogContent>
  );
}
