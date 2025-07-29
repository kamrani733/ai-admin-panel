import React from "react";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  isActive?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  homeHref?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  showHome?: boolean;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  separator = <ChevronRight className="w-4 h-4 text-gray-400" />,
  homeHref = "/dashboard",
  className,
  size = "md",
  showHome = true,
}) => {
  const sizeStyles = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const iconSizes = {
    sm: "w-5 h-5",
    md: "w-6 h-6",
    lg: "w-7 h-7",
  };

  const paddingStyles = {
    sm: "px-2 py-1",
    md: "px-3 py-1.5",
    lg: "px-4 py-2",
  };

  const allItems =
    showHome && items.length > 0
      ? [
          {
            label: "",
            href: homeHref,
            icon: <Home className={iconSizes[size]} />,
            isActive: false,
          },
          ...items,
        ]
      : items;

  if (allItems.length === 0) {
    return (
      <nav className={cn("flex items-center", sizeStyles[size], className)}>
        <div className="flex items-center">
          <span className="text-gray-500 mr-2">
            <Home className={iconSizes[size]} />
          </span>
          <span
            className={cn(
              "rounded-lg font-medium cursor-default",
              paddingStyles[size],
              "bg-[#292D32] text-white"
            )}
          >
            Home
          </span>
        </div>
      </nav>
    );
  }

  return (
    <nav className={cn("flex items-center", sizeStyles[size], className)}>
      {allItems.map((item, index) => (
        <React.Fragment key={index}>
          <div className="flex items-center">
            {index === 0 && showHome && (
              <span className="text-gray-500 mr-2">
                <Home className={iconSizes[size]} />
              </span>
            )}

            {item.href && !item.isActive && item.label.length > 1 ? (
              <Link href={item.href}>
                <span
                  className={cn(
                    "rounded-3xl font-medium cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors",
                    paddingStyles[size],
                    "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            ) : item.label.length > 1 ? (
              <span
                className={cn(
                  "rounded-3xl font-medium cursor-default",
                  paddingStyles[size],
                  item.isActive ? "bg-[#292D32] text-white" : "text-gray-500"
                )}
              >
                {item.label}
              </span>
            ) : null}
          </div>

          {index < allItems.length - 1 && (
            <span className="mx-2">{separator}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;
