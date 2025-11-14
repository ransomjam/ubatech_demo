import * as React from "react";
import { cn } from "@/lib/utils";

// Enhanced Card with additional props but maintaining backward compatibility
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: "none" | "lift" | "glow" | "scale";
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverEffect = "none", ...props }, ref) => (
  <div 
    ref={ref} 
    className={cn(
      "rounded-lg border bg-card text-card-foreground shadow-sm",
      "transition-all duration-300 ease-in-out",
      // Hover effects
      hoverEffect === "lift" && "hover:shadow-md hover:-translate-y-1",
      hoverEffect === "glow" && "hover:shadow-lg hover:shadow-primary/20",
      hoverEffect === "scale" && "hover:scale-[1.02]",
      // Responsive improvements
      "sm:rounded-xl",
      className
    )} 
    {...props} 
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div 
      ref={ref} 
      className={cn(
        "flex flex-col space-y-1.5 p-6",
        // Responsive padding
        "sm:p-5 xs:p-4",
        // Animation
        "animate-in fade-in duration-500",
        className
      )} 
      {...props} 
    />
  ),
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 
      ref={ref} 
      className={cn(
        "text-2xl font-semibold leading-none tracking-tight",
        // Responsive typography
        "sm:text-xl xs:text-lg",
        // Smooth transitions
        "transition-colors duration-200",
        className
      )} 
      {...props} 
    />
  ),
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p 
      ref={ref} 
      className={cn(
        "text-sm text-muted-foreground",
        // Responsive typography
        "sm:text-xs",
        // Better readability
        "leading-relaxed",
        // Smooth transitions
        "transition-colors duration-200",
        className
      )} 
      {...props} 
    />
  ),
);
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div 
      ref={ref} 
      className={cn(
        "p-6 pt-0",
        // Responsive padding
        "sm:p-5 sm:pt-0 xs:p-4 xs:pt-0",
        // Animation
        "animate-in fade-in duration-500 delay-100",
        // Content justification
        "flex flex-col justify-between",
        className
      )} 
      {...props} 
    />
  ),
);
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div 
      ref={ref} 
      className={cn(
        "flex items-center p-6 pt-0",
        // Responsive padding
        "sm:p-5 sm:pt-0 xs:p-4 xs:pt-0",
        // Animation
        "animate-in fade-in duration-500 delay-200",
        // Better content distribution
        "justify-items-stretch",
        className
      )} 
      {...props} 
    />
  ),
);
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
