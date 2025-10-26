import { Github, Twitter, Linkedin } from 'lucide-react';
import { Button } from '../ui/button';

export default function Footer() {
  return (
    <footer className="bg-background/50 border-t border-border z-10">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between py-6 gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} MotionCraft. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <a href="#" aria-label="GitHub">
              <Github className="h-5 w-5 transition-transform hover:scale-125" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="#" aria-label="Twitter">
              <Twitter className="h-5 w-5 transition-transform hover:scale-125" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="#" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5 transition-transform hover:scale-125" />
            </a>
          </Button>
        </div>
      </div>
    </footer>
  );
}
