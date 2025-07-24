import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleOAuthProvider } from "@react-oauth/google";
import "./globals.css";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import MainLayout from "@/components/layout/MainLayout";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Admin Panel",
  description: "Admin panel with secure authentication for AI management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-main-bg`}>
        <ProtectedRoute>
          <MainLayout>
            <GoogleOAuthProvider
              clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}
            >
              <div className="min-h-screen flex items-center justify-center bg-gray-100">
                {children}
              </div>
            </GoogleOAuthProvider>
          </MainLayout>
        </ProtectedRoute>
      </body>
    </html>
  );
}
