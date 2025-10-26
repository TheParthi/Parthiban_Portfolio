import { cn } from "@/lib/utils";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("text-primary", className)}
    {...props}
  >
    <style>
      {`
        .path1, .path2, .path3 {
          transition: transform 0.3s ease-out;
        }
        svg:hover .path1 {
          transform: translateX(-2px) translateY(-2px);
        }
        svg:hover .path2 {
          transform: translateX(2px) translateY(2px);
        }
         svg:hover .path3 {
          transform: scale(0.95);
        }
      `}
    </style>
    <path
      d="M10 10 H 30 V 20 H 10 Z"
      fill="currentColor"
      className="path1 opacity-70"
    />
    <path
      d="M10 20 H 30 V 30 H 10 Z"
      fill="currentColor"
      className="path2 opacity-90"
    />
     <path
      d="M15 15 H 25 V 25 H 15 Z"
      fill="hsl(var(--background))"
      className="path3"
    />
  </svg>
);
