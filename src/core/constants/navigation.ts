import { Home, Users, Tag, User, Wallet, Calendar } from "lucide-react";

export interface SidebarMenuItem {
  id: number;
  icon: React.ComponentType<{ size?: number }>;
  name: string;
  route: string;
  requireSuperAdmin?: boolean;
}

export const SIDEBAR_MENU_LIST: SidebarMenuItem[] = [
  {
    id: 1,
    icon: Home,
    name: "Dashboard",
    route: "/dashboard",
  },
  {
    id: 2,
    icon: Users,
    name: "Users List",
    route: "/users",
  },
  {
    id: 3,
    icon: Tag,
    name: "Plans",
    route: "/plans",
  },
  {
    id: 4,
    icon: User,
    name: "Admin List",
    route: "/admin",
    requireSuperAdmin: true,
  },
  {
    id: 5,
    icon: Wallet,
    name: "Admin Wallet",
    route: "/wallet",
  },
  {
    id: 6,
    icon: Calendar,
    name: "Prompts",
    route: "/prompts",
  },
];

// Route labels for breadcrumb
export const ROUTE_LABELS: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/users": "Users List",
  "/plans": "Plans",
  "/admin": "Admin List",
  "/wallet": "Admin Wallet",
  "/prompts": "Prompts",
};

// Default routes
export const DEFAULT_ROUTES = {
  HOME: "/dashboard",
  LOGIN: "/auth/login",
  DASHBOARD: "/dashboard",
} as const;
