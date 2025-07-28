"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { ROUTE_LABELS } from "@/core/constants";

interface BreadcrumbItem {
  label: string;
  href?: string;
  isActive?: boolean;
}

export const useBreadcrumb = () => {
  const pathname = usePathname();

  const breadcrumbItems = useMemo(() => {
    const pathSegments = pathname.split("/").filter(Boolean);
    const items: BreadcrumbItem[] = [];

    let currentPath = "";

    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === pathSegments.length - 1;

      const label =
        ROUTE_LABELS[currentPath] ||
        segment.charAt(0).toUpperCase() + segment.slice(1);

      items.push({
        label,
        href: isLast ? undefined : currentPath,
        isActive: isLast,
      });
    });

    return items;
  }, [pathname]);

  return breadcrumbItems;
};
