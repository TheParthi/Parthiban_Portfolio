"use client";

import { AnimateOnScroll } from "../ui/animate-on-scroll";
import { Card, CardContent } from "../ui/card";
import { Trophy, Award, Star, Target, ExternalLink } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "Winner – Hackathon (KuttyPort)",
    description: "A Decentralized Export Microhub Network for MSMEs in the Pivot Challenge conducted by Bharati Vidyapeeth Delhi",
    year: "2024",
    link: "https://www.linkedin.com/posts/parthiban-gunasekaran-1159a5282_teambloopers-kuttyport-pivotchallenge-activity-7344947175145000960-tyF3?utm_source=share&utm_medium=member_desktop&rcm=ACoAAETYmGEB0I1zXR6y_s9Z_Z57Xf6qsCu0ewg"
  },
  {
    icon: Award,
    title: "Cisco – Introduction to Internet of Things",
    description: "IoT fundamentals and implementation certification through Cisco Networking Academy",
    year: "2024",
    link: "https://www.credly.com/badges/13913649-3be2-4d43-b763-e34a16f499c7"
  },
  {
    icon: Star,
    title: "Microsoft Certified: Azure Fundamentals",
    description: "Cloud computing and Azure services certification",
    year: "2024",
    link: "https://www.credly.com/badges/01259c0b-310a-4899-8bba-796468fbd695/public_url"
  },
  {
    icon: Target,
    title: "GenAI Powered Data Analytics Job Simulation",
    description: "Advanced data analytics with generative AI job simulation",
    year: "2024",
    link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_cToZ4a4uvCEQmm9RE_1750344572752_completion_certificate.pdf"
  }
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto relative z-10">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-headline mb-4 text-gradient">
              Achievements
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>
        </AnimateOnScroll>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 px-4">
          {achievements.map((achievement, index) => (
            <AnimateOnScroll key={achievement.title} delay={index * 150}>
              <Card 
                className={`group overflow-hidden border-0 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl transition-all duration-700 hover:shadow-2xl hover:shadow-primary/30 transform-gpu hover:scale-105 hover:-rotate-1 ${
                  achievement.link ? 'cursor-pointer' : 'cursor-default'
                }`}
                onClick={() => {
                  if (achievement.link) {
                    window.open(achievement.link, '_blank', 'noopener,noreferrer');
                  }
                }}
              >
                <CardContent className="p-6 relative">
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Glow Effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                  
                  <div className="flex items-start gap-4 relative z-10">
                    <div className="relative">
                      <div className="p-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                        <achievement.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                      </div>
                      {/* Icon Glow */}
                      <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-bold group-hover:text-primary transition-all duration-300 group-hover:translate-x-2">
                          {achievement.title}
                        </h3>
                        <div className="relative">
                          <span className="text-sm font-medium bg-gradient-to-r from-primary/20 to-accent/20 px-3 py-1 rounded-full border border-primary/20 group-hover:border-primary/40 transition-all duration-300">
                            {achievement.year}
                          </span>
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                        {achievement.description}
                      </p>
                      
                      {/* View Certificate Button - Only show if link exists */}
                      {achievement.link && (
                        <div className="mt-4 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                          <div className="inline-flex items-center gap-2 text-sm text-primary font-medium">
                            <ExternalLink className="w-4 h-4" />
                            <span>View Certificate</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  </div>
                  <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-700" style={{ transitionDelay: '200ms' }}>
                    <div className="w-1 h-1 bg-accent rounded-full animate-pulse" />
                  </div>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}