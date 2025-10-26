import { PlaceHolderImages } from './placeholder-images';

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  imageUrl: string;
  imageHint: string;
}

const findImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    if (!img) {
        return { imageUrl: 'https://picsum.photos/seed/placeholder/600/400', imageHint: 'placeholder image' };
    }
    return { imageUrl: img.imageUrl, imageHint: img.imageHint };
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'kinetic-visuals',
    title: 'Kinetic Visuals',
    description: 'A dynamic data visualization platform.',
    longDescription: 'Kinetic Visuals is an interactive platform designed to transform complex datasets into beautiful and intuitive visualizations. Using advanced animation techniques, it provides users with a seamless way to explore and understand data patterns. The project focused on performance and fluid user experience.',
    tags: ['UI/UX', 'Animation', 'Data Viz'],
    ...findImage('project-1'),
  },
  {
    id: '2',
    slug: 'aura-mobile-app',
    title: 'Aura Mobile App',
    description: 'Sleek interface for a wellness application.',
    longDescription: 'Aura is a mobile wellness app that helps users with meditation and mindfulness. The UI/UX design was crafted to be calming and intuitive, with smooth transitions and micro-interactions that enhance the user experience without being distracting. The goal was to create a digital sanctuary.',
    tags: ['UI/UX', 'Mobile App', 'Interaction Design'],
    ...findImage('project-2'),
  },
  {
    id: '3',
    slug: 'nexus-branding',
    title: 'Nexus Branding',
    description: 'A futuristic brand identity for a tech startup.',
    longDescription: 'This project involved creating a full brand identity for Nexus, a tech startup specializing in AI. The branding uses dynamic and fluid shapes to convey innovation and connectivity. The logo itself is animated, adapting to different contexts while maintaining its core identity.',
    tags: ['Branding', 'Animation', 'Logo Design'],
    ...findImage('project-3'),
  },
  {
    id: '4',
    slug: 'orbital-experience',
    title: 'Orbital Experience',
    description: 'An interactive 3D web showcase.',
    longDescription: 'Orbital Experience is a web-based showcase that uses 3D models and animations to present products in an engaging way. Users can interact with the models, view them from any angle, and see animated breakdowns of their components. This project pushed the boundaries of web interactivity.',
    tags: ['3D', 'Web Development', 'Animation'],
    ...findImage('project-4'),
  },
  {
    id: '5',
    slug: 'flow-ecommerce',
    title: 'Flow E-commerce',
    description: 'A minimalist and fluid shopping experience.',
    longDescription: 'Flow is an e-commerce platform that prioritizes a seamless and elegant user journey. From product browsing to checkout, every step is enhanced with subtle animations and transitions that guide the user. The clean layout and focus on micro-interactions make shopping a pleasure.',
    tags: ['E-commerce', 'UI/UX', 'Web Development'],
    ...findImage('project-5'),
  },
  {
    id: '6',
    slug: 'cyber-dreams',
    title: 'Cyber Dreams',
    description: 'Concept art and motion graphics for a game.',
    longDescription: 'Cyber Dreams is a collection of concept art and motion graphics for a futuristic video game. The work explores a cyberpunk aesthetic with a focus on atmospheric lighting and dynamic character animations. The goal was to establish a visually stunning and immersive world.',
    tags: ['Concept Art', 'Motion Graphics', 'Animation'],
    ...findImage('project-6'),
  },
];
