"use client";

const BackgroundAnimation = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary rounded-full mix-blend-soft-light filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-secondary rounded-full mix-blend-soft-light filter blur-xl opacity-20 animate-blob-2"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-accent rounded-full mix-blend-soft-light filter blur-xl opacity-20 animate-blob-3"></div>
    </div>
  );
};

export default BackgroundAnimation;
