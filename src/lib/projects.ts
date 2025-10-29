export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Smart AI-Based Traffic Management System",
    description: "AI-driven adaptive traffic light control with sensor-based detection for optimized traffic flow and reduced congestion.",
    category: "AI, IoT",
    tags: ["AI", "IoT", "Traffic Management", "Sensors"],
    linkedinUrl: "https://www.linkedin.com/posts/parthiban-gunasekaran-1159a5282_proud-to-present-our-project-intellitraffic-activity-7369059276289421314-kNKZ?utm_source=share&utm_medium=member_desktop&rcm=ACoAAETYmGEB0I1zXR6y_s9Z_Z57Xf6qsCu0ewg"
  },
  {
    id: "2", 
    title: "Kutty Port",
    description: "Startup project submitted for MSME Idea Hackathon 5.0 (IoT + Smart Port concept).",
    category: "IoT",
    tags: ["IoT", "Startup", "MSME", "Smart Port", "Hackathon"]
  },
  {
    id: "3",
    title: "tripBharat", 
    description: "SIH competition based on Northeast region tourist place safety purpose application.",
    category: "Web App",
    tags: ["React", "Tourism", "Safety", "Northeast India", "SIH"],
    demoUrl: "https://trip-bharat.vercel.app"
  },
  {
    id: "4",
    title: "Loanify",
    description: "Comprehensive online loan management platform with automated processing and user-friendly interface.",
    category: "Web App, Finance", 
    tags: ["Finance", "Loan Management", "Web App", "NBFC"],
    demoUrl: "https://loanifynbfc.netlify.app/"
  },
  {
    id: "5",
    title: "Email SMTP Automation",
    description: "Spring Boot mail configuration with templates for notifications & alerts.",
    category: "Backend",
    tags: ["Spring Boot", "SMTP", "Email", "Automation", "Backend"]
  },
  {
    id: "6", 
    title: "Digital Document Vault",
    description: "Secure document storage system with encryption and access control for sensitive file management.",
    category: "Backend, Security",
    tags: ["Security", "Document Storage", "Encryption", "Backend"],
    githubUrl: "https://github.com/iamneo-production/01ec11f8-8637-4a4f-a2e6-5344e8067f80-61db6262-9957-44cf-8f00-d102effa2851/tree/Froback"
  }
];