import {
  SquareChartGantt,
  House,
  User,
  SquareTerminal,
  BookUser,
  Wallet,
  LucideIcon,
} from "lucide-react";

interface SidebarMenuItem {
  id: number;
  icon: LucideIcon;
  title: string;
  route: string;
}
export const sidebarMenuList: SidebarMenuItem[] = [
  {
    id: 1,
    icon: House,
    title: "Home",
    route: "dashboard",
  },
  {
    id: 2,
    icon: User,
    title: "Users List",
    route: "users",
  },
  {
    id: 3,
    icon: SquareChartGantt,
    title: "Plans",
    route: "plan",
  },
  {
    id: 4,
    icon: BookUser,
    title: "Admin List",
    route: "admin",
  },
  {
    id: 5,
    icon: Wallet,
    title: "Admin Wallet",
    route: "wallet",
  },
  {
    id: 6,
    icon: SquareTerminal,
    title: "Prompts",
    route: "prompts",
  },
];
