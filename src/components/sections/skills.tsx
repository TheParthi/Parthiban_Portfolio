"use client";

import { AnimateOnScroll } from "../ui/animate-on-scroll";
import { Badge } from "../ui/badge";

const skills = [
  { category: "Programming Languages", items: ["C", "Java", "Python", "Embedded C"] },
  { category: "Frameworks & Libraries", items: ["Spring Boot", "React.js", "Arduino IDE", "Node.js"] },
  { category: "Tools & Platforms", items: ["MySQL", "Firebase", "Keil µVision", "Visual Studio Code", "GitHub", "AWS Free Tier", "Hugging Face"] },
  { category: "IoT", items: ["Smart device integration", "Sensor-based systems", "Real-time data analytics"] },
  { category: "AI & ML", items: ["Predictive modeling", "Intelligent automation", "AI-powered decision systems"] },
  { category: "Data Analytics & Visualization", items: ["Data preprocessing", "Statistical analysis", "Insight generation"] },
  { category: "Cloud Computing & Deployment", items: ["AWS", "Firebase", "Scalable backend systems"] },
  { category: "Software Development", items: ["Web apps", "REST APIs", "System integration projects"] },
  { category: "Cybersecurity", items: ["System reliability", "Privacy", "Security enhancement"] }
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      
      <div className="container mx-auto relative z-10">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-headline mb-4 text-gradient">
              Skills & Expertise
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>
        </AnimateOnScroll>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4">
          {skills.map((skillGroup, index) => (
            <AnimateOnScroll key={skillGroup.category} delay={index * 100}>
              <div className="glass-effect p-6 rounded-xl hover-lift">
                <h3 className="text-xl font-semibold mb-4 text-primary">
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="glass-effect border-white/10 hover:bg-primary/20 transition-colors"
                      style={{ animationDelay: `${skillIndex * 50}ms` }}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}