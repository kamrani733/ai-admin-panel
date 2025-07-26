"use client";

import TanstackQueryProvider from "@/components/partials/providers/tanstack-query-provider";
import "./globals.css";
import { Toaster } from "sonner";
import { Lato } from "next/font/google";
import ProtectedRoutes from "@/components/partials/providers/protected-route";
import { ThemeProvider } from "@/components/partials/providers/theme";
import { GoogleOAuthProvider } from "@react-oauth/google";

 

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  if (!googleClientId) {
    console.error("Google Client ID is not defined in environment variables.");

    return (
      <html lang="en">
        <body>
          <div>Configuration error: Google Client ID is missing.</div>
        </body>
      </html>
    );
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={lato.className}>
        <GoogleOAuthProvider clientId={googleClientId}>
          <TanstackQueryProvider>
            {/* <ProtectedRoutes> */}
              <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
              >
                {children}
              </ThemeProvider>
            {/* </ProtectedRoutes> */}
          </TanstackQueryProvider>
          <Toaster />
        </GoogleOAuthProvider>
      </body>
    </html>
  );
}
