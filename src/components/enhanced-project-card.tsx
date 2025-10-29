"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Eye, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

const getProjectImage = (id: string, title: string) => {
  const imageMap: { [key: string]: string } = {
    "1": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop", // Traffic lights
    "2": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop", // Port/shipping
    "3": "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop", // Travel/tourism
    "4": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop", // Finance/banking
    "5": "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=600&h=400&fit=crop", // Email/communication
    "6": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop"  // Document security
  };
  return imageMap[id] || `https://picsum.photos/seed/${id}/600/400`;
};

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

interface EnhancedProjectCardProps {
  project: Project;
  onClick: () => void;
}

export const EnhancedProjectCard = ({ project, onClick }: EnhancedProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setMousePosition({ x, y });
  };

  const handleButtonClick = (e: React.MouseEvent, url: string) => {
    e.preventDefault();
    e.stopPropagation();
    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 150);
  };

  return (
    <Card 
      ref={cardRef}
      className={cn(
        "group cursor-pointer overflow-hidden border-0 bg-gradient-to-br from-card/80 to-card/40",
        "transition-all duration-700 transform-gpu perspective-1000",
        "hover:shadow-2xl hover:shadow-primary/30 backdrop-blur-xl"
      )}
      style={{
        transform: isHovered 
          ? `rotateX(${mousePosition.y * 0.5}deg) rotateY(${mousePosition.x * 0.5}deg) translateZ(20px)` 
          : 'rotateX(0deg) rotateY(0deg) translateZ(0px)'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePosition({ x: 0, y: 0 });
      }}
      onMouseMove={handleMouseMove}
      onClick={(e) => {
        if (project.demoUrl || project.githubUrl || project.linkedinUrl) {
          const url = project.demoUrl || project.githubUrl || project.linkedinUrl;
          if (url) handleButtonClick(e, url);
        } else {
          onClick();
        }
      }}
    >
      <div className="relative overflow-hidden">
        <div className="aspect-video bg-gradient-to-br from-primary/30 to-accent/30 relative overflow-hidden">
          {/* Project Image */}
          <Image
            src={getProjectImage(project.id, project.title)}
            alt={project.title}
            width={600}
            height={400}
            className={cn(
              "w-full h-full object-cover transition-all duration-700",
              isHovered ? "scale-110" : "scale-100"
            )}
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Floating Particles */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className={cn(
                  "absolute w-1 h-1 bg-white rounded-full opacity-60",
                  "transition-all duration-1000"
                )}
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 2) * 40}%`,
                  transform: isHovered ? `translate(${i * 10}px, ${-i * 5}px)` : 'translate(0, 0)',
                  animationDelay: `${i * 200}ms`
                }}
              />
            ))}
          </div>
          
          {/* Action Buttons - Only show if project has links */}
          {(project.demoUrl || project.githubUrl || project.linkedinUrl) && (
            <div className={cn(
              "absolute top-4 right-4 flex gap-2 transition-all duration-500",
              isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            )}>
              {project.demoUrl && (
                <Button
                  size="sm"
                  variant="secondary"
                  className="p-2 bg-white/20 backdrop-blur-sm hover:bg-primary/80 hover:scale-110 border-0 transition-all duration-300 shadow-lg"
                  onClick={(e) => handleButtonClick(e, project.demoUrl!)}
                >
                  <ExternalLink className="w-4 h-4" />
                </Button>
              )}
              {project.githubUrl && (
                <Button
                  size="sm"
                  variant="secondary"
                  className="p-2 bg-white/20 backdrop-blur-sm hover:bg-primary/80 hover:scale-110 border-0 transition-all duration-300 shadow-lg"
                  onClick={(e) => handleButtonClick(e, project.githubUrl!)}
                >
                  <Github className="w-4 h-4" />
                </Button>
              )}
              {project.linkedinUrl && (
                <Button
                  size="sm"
                  variant="secondary"
                  className="p-2 bg-white/20 backdrop-blur-sm hover:bg-primary/80 hover:scale-110 border-0 transition-all duration-300 shadow-lg"
                  onClick={(e) => handleButtonClick(e, project.linkedinUrl!)}
                >
                  <Linkedin className="w-4 h-4" />
                </Button>
              )}
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute bottom-4 left-4">
            <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">
              {project.category}
            </Badge>
          </div>
        </div>
      </div>

      <CardContent className="p-6 relative">
        {/* Glow Effect */}
        <div className={cn(
          "absolute -top-6 left-0 right-0 h-12 bg-gradient-to-b from-primary/20 to-transparent blur-xl",
          "transition-opacity duration-500",
          isHovered ? "opacity-100" : "opacity-0"
        )} />
        
        <div className="space-y-4">
          <div>
            <h3 className={cn(
              "text-xl font-bold mb-2 transition-all duration-300",
              isHovered ? "text-primary transform translate-x-2" : "text-foreground"
            )}>
              {project.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, index) => (
              <Badge 
                key={tag} 
                variant="outline" 
                className={cn(
                  "text-xs transition-all duration-300 hover:bg-primary/20",
                  isHovered ? "transform translate-y-[-2px] shadow-lg" : ""
                )}
                style={{ 
                  transitionDelay: `${index * 50}ms`
                }}
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            {(project.demoUrl || project.githubUrl || project.linkedinUrl) ? (
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  const url = project.demoUrl || project.githubUrl || project.linkedinUrl;
                  if (url) handleButtonClick(e, url);
                }}
              >
                <Eye className="w-4 h-4" />
                <span>View Project</span>
              </Button>
            ) : (
              <div className="flex items-center gap-2 text-sm text-muted-foreground opacity-50">
                <Eye className="w-4 h-4" />
                <span>Coming Soon</span>
              </div>
            )}
            <div className={cn(
              "w-10 h-10 rounded-full bg-gradient-to-r from-primary to-accent",
              "flex items-center justify-center transition-all duration-500",
              "shadow-lg shadow-primary/25",
              isHovered ? "scale-110 rotate-180 shadow-xl shadow-primary/40" : "scale-100 rotate-0",
              !(project.demoUrl || project.githubUrl || project.linkedinUrl) && "opacity-50 grayscale"
            )}>
              <ExternalLink className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};