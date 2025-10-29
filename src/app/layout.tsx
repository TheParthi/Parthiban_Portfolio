import type {Metadata} from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
// import { Toaster } from "@/components/ui/toaster"
import BackgroundAnimation from '@/components/background-animation';

export const metadata: Metadata = {
  title: 'Parthiban Gunasekaran - AI & Full Stack Developer',
  description: 'Portfolio of Parthiban Gunasekaran, an AI & Full Stack Developer specializing in intelligent, scalable digital solutions.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <style>{`
          html { scroll-behavior: smooth; }
          * { scroll-behavior: smooth; }
        `}</style>
      </head>
      <body className={cn("font-body antialiased min-h-screen flex flex-col")}>
        <BackgroundAnimation />
        <Header />
        <main className="flex-grow z-10">{children}</main>
        <Footer />
        {/* <Toaster /> */}
      </body>
    </html>
  );
}
