import {
  SquareChartGantt,
  House,
  User,
  SquareTerminal,
  BookUser,
  Wallet,
  LucideIcon,
} from "lucide-react";

export const NavItems = [
  {
    icon: House,
    title: "Home",
    children: [{ title: "Dashboard", href: "/dashboard" }],
  },
  {
    icon: User,
    title: "Users",
    children: [{ title: "Users List", href: "/users" }],
  },
    {
    icon: SquareChartGantt,
    title: "Plan",
    children: [{ title: "Plans List", href: "/plan" }],
  },
    {
    icon: BookUser,
    title: "Admin",
    children: [{ title: "Admin List", href: "/admin" }],
  },
    {
    icon: Wallet,
    title: "Admin Wallet",
    children: [{ title: "Admin Wallet", href: "/wallet" }],
  },
      {
    icon: SquareTerminal,
    title: "Prompt",
    children: [{ title: "Prompts", href: "/prompt" }],
  },
];
