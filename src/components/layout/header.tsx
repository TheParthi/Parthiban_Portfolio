"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/icons';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-500',
        scrolled ? 'glass-effect border-b border-white/10' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="transition-transform group-hover:scale-110 group-hover:rotate-12">
            <Logo />
          </div>
          <span className="font-headline text-xl font-bold text-gradient">Parthiban</span>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item, index) => (
            <Button 
              key={item.name} 
              variant="ghost" 
              asChild
              className="relative overflow-hidden group hover:bg-white/10"
            >
              <a href={item.href} onClick={(e) => handleNavClick(e, item.href)}>
                <span className="relative z-10 transition-colors group-hover:text-primary">
                  {item.name}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
              </a>
            </Button>
          ))}
        </nav>

        <div className="md:hidden">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="glass-effect hover:bg-white/10"
          >
            <div className={cn(
              "transition-transform duration-300",
              isMenuOpen ? "rotate-180" : "rotate-0"
            )}>
              {isMenuOpen ? <X /> : <Menu />}
            </div>
          </Button>
        </div>
      </div>
      
      <div className={cn(
        "md:hidden overflow-hidden transition-all duration-300",
        isMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="glass-effect pb-4 border-t border-white/10">
          <nav className="flex flex-col items-center gap-4 pt-4">
            {navItems.map((item, index) => (
              <a 
                key={item.name} 
                href={item.href} 
                onClick={(e) => handleNavClick(e, item.href)} 
                className="text-lg font-medium hover:text-primary transition-colors"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
