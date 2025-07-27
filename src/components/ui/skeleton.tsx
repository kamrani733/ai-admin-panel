import React from "react";
import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular" | "rounded";
  width?: string | number;
  height?: string | number;
  lines?: number;
  animation?: "pulse" | "wave" | "none";
}

const Skeleton: React.FC<SkeletonProps> = ({
  className,
  variant = "rectangular",
  width,
  height,
  lines = 1,
  animation = "pulse",
}) => {
  const baseStyles = "bg-gray-200";
  
  const animationStyles = {
    pulse: "animate-pulse",
    wave: "animate-pulse", // You can implement wave animation with custom CSS
    none: "",
  };

  const variantStyles = {
    text: "h-4 rounded",
    circular: "rounded-full",
    rectangular: "rounded-none",
    rounded: "rounded-md",
  };

  const style: React.CSSProperties = {
    width: width || (variant === "circular" ? "40px" : "100%"),
    height: height || (variant === "circular" ? "40px" : variant === "text" ? "1rem" : "20px"),
  };

  if (variant === "text" && lines > 1) {
    return (
      <div className={cn("space-y-2", className)}>
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={cn(
              baseStyles,
              variantStyles[variant],
              animationStyles[animation],
              index === lines - 1 ? "w-3/4" : "w-full"
            )}
            style={{
              height: height || "1rem",
              width: index === lines - 1 ? "75%" : width || "100%",
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        baseStyles,
        variantStyles[variant],
        animationStyles[animation],
        className
      )}
      style={style}
    />
  );
};

// Preset skeleton components
export const SkeletonText: React.FC<Omit<SkeletonProps, "variant">> = (props) => (
  <Skeleton {...props} variant="text" />
);

export const SkeletonCircle: React.FC<Omit<SkeletonProps, "variant">> = (props) => (
  <Skeleton {...props} variant="circular" />
);

export const SkeletonCard: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn("p-4 border border-gray-200 rounded-lg space-y-3", className)}>
    <div className="flex items-center space-x-3">
      <SkeletonCircle width={40} height={40} />
      <div className="flex-1 space-y-2">
        <SkeletonText width="60%" />
        <SkeletonText width="40%" />
      </div>
    </div>
    <SkeletonText lines={3} />
  </div>
);

export default Skeleton;