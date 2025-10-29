"use client";

import { useEffect, useState } from "react";

interface Bird {
  id: number;
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  size: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

const BackgroundAnimation = () => {
  const [birds, setBirds] = useState<Bird[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const createBirds = () => {
      const newBirds: Bird[] = [];
      for (let i = 0; i < 8; i++) {
        newBirds.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          speedX: 0.5 + Math.random() * 1,
          speedY: (Math.random() - 0.5) * 0.3,
          size: 8 + Math.random() * 4
        });
      }
      setBirds(newBirds);
    };

    createBirds();

    const animate = () => {
      setBirds(prev => prev.map(bird => ({
        ...bird,
        x: bird.x > window.innerWidth + 50 ? -50 : bird.x + bird.speedX,
        y: bird.y + bird.speedY
      })));
      
      setParticles(prev => prev.map(p => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        vy: p.vy + 0.1,
        life: p.life - 1
      })).filter(p => p.life > 0));
    };

    const interval = setInterval(animate, 50);
    return () => clearInterval(interval);
  }, []);

  const handleBirdClick = (birdId: number, x: number, y: number) => {
    setBirds(prev => prev.filter(bird => bird.id !== birdId));
    
    const newParticles: Particle[] = [];
    for (let i = 0; i < 15; i++) {
      newParticles.push({
        id: Date.now() + i,
        x,
        y,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10 - 3,
        life: 80
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
    
    setTimeout(() => {
      setBirds(prev => [...prev, {
        id: Date.now(),
        x: -50,
        y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 600),
        speedX: 0.5 + Math.random() * 1,
        speedY: (Math.random() - 0.5) * 0.3,
        size: 8 + Math.random() * 4
      }]);
    }, 3000);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background" />
      
      {/* Flying Birds */}
      {birds.map(bird => (
        <div
          key={bird.id}
          className="absolute cursor-pointer hover:scale-110 transition-transform duration-200 pointer-events-auto select-none"
          style={{
            left: `${bird.x}px`,
            top: `${bird.y}px`,
            fontSize: `${bird.size}px`,
            animation: `fly ${2 + Math.random()}s ease-in-out infinite`,
            zIndex: 50,
            padding: '8px',
            userSelect: 'none'
          }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleBirdClick(bird.id, bird.x, bird.y);
          }}
          onMouseDown={(e) => e.preventDefault()}
        >
          <span className="text-primary/40 hover:text-primary/60 transition-colors duration-200">🕊️</span>
        </div>
      ))}
      
      {/* Burst Particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute w-1 h-1 bg-primary rounded-full pointer-events-none"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            opacity: particle.life / 80
          }}
        />
      ))}
      
      <style jsx>{`
        @keyframes fly {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
      `}</style>
    </div>
  );
};

export default BackgroundAnimation;