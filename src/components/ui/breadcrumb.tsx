import React from "react";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  showHome?: boolean;
  homeHref?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  separator = <ChevronRight className="w-4 h-4" />,
  showHome = true,
  homeHref = "/",
  className,
  size = "md",
}) => {
  const sizeStyles = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  const allItems = showHome
    ? [{ label: "Home", href: homeHref, icon: <Home className={iconSizes[size]} /> }, ...items]
    : items;

  return (
    <nav className={cn("flex items-center space-x-2", sizeStyles[size], className)}>
      {allItems.map((item, index) => (
        <React.Fragment key={index}>
          <div className="flex items-center space-x-2">
            {item.icon && (
              <span className="text-gray-500">{item.icon}</span>
            )}
            {item.href && index < allItems.length - 1 ? (
              <Link
                href={item.href}
                className="text-primary hover:text-primary-hover transition-colors duration-200 hover:underline"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={cn(
                  index === allItems.length - 1
                    ? "text-foreground font-medium"
                    : "text-gray-500"
                )}
              >
                {item.label}
              </span>
            )}
          </div>
          {index < allItems.length - 1 && (
            <span className="text-gray-400">{separator}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;