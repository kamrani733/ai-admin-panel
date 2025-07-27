import type { Metadata } from "next";
import TanstackQueryProvider from "@/components/partials/providers/tanstack-query-provider";
import "./globals.css";
import { Toaster } from "sonner";
import { Inter } from "next/font/google";

export const metadata: Metadata = {
  title: "Admin Panel",
  description: "Ai Admin Panel Next Application",
  icons: { icon: "/favicon.png" },
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${inter.className}`}>
        <TanstackQueryProvider>{children}</TanstackQueryProvider>
        <Toaster />
      </body>
    </html>
  );
}
