import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { ThemeProvider } from "next-themes";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "EcoEquity | Gender × Climate Intelligence Platform",
  description: "UNDP Integration Intelligence Dashboard for Gender-Climate Funding Analysis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning >
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem >

        <Navigation />
        <main className="min-h-screen bg-background">
          {children}
        </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
