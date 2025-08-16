import type { Metadata } from "next";
import TanstackQueryProvider from "@/components/partials/providers/tanstack-query-provider";
import { ThemeProvider } from "@/components/partials/providers/theme-provider";
import { ErrorProvider } from "@/components/partials/providers/error-provider";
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${inter.className}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ErrorProvider>
            <TanstackQueryProvider>{children}</TanstackQueryProvider>
            <Toaster richColors duration={2500} />
          </ErrorProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
