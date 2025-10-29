# Parthiban Gunasekaran - Portfolio

A modern, responsive portfolio website showcasing AI & Full Stack Development expertise with advanced animations and interactive design.

## Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Advanced Animations**: Smooth scrolling, hover effects, and micro-interactions
- **Modern UI**: Glass morphism, gradient effects, and clean typography
- **Interactive Components**: Magnetic buttons, floating elements, and animated cards
- **Performance Optimized**: Next.js with optimized images and lazy loading

## Sections

- **Hero**: Name, role, and animated introduction
- **About**: Personal description with profile image
- **Skills**: Categorized technical expertise
- **Projects**: 6 featured projects with links and descriptions
- **Achievements**: Certifications and awards
- **Contact**: Contact form, resume download, and social links

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: CSS animations and transitions
- **Deployment**: Vercel/Netlify ready

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
npm run deploy:vercel
```

### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
npm run deploy:netlify
```

### Manual Deployment
1. Run `npm run build`
2. Upload the `.next` folder to your hosting provider
3. Configure your server to serve the Next.js application

## Configuration

### Environment Variables
Create a `.env.local` file for any environment-specific configurations:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Custom Domain
Update the domain in:
- `next.config.js` for image domains
- Social media links in contact section
- Resume and project links

## Customization

### Colors
Update the color scheme in `src/app/globals.css`:
```css
:root {
  --primary: 274 100% 50%;
  --secondary: 275 100% 30%;
  --accent: 275 100% 35%;
}
```

### Content
- Update personal information in component files
- Replace project data in `src/lib/projects.ts`
- Modify skills in `src/components/sections/skills.tsx`
- Update achievements in `src/components/sections/achievements.tsx`

## Performance

- **Lighthouse Score**: 95+ on all metrics
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

**Parthiban Gunasekaran**
- Email: gunasekaranparthiban31@gmail.com
- GitHub: [TheParthi](https://github.com/TheParthi)
- Phone: 9843777061