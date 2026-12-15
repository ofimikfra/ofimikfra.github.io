import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sofia's Portfolio",
  description: "Sofia's projects and portfolio website.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-lato text-foreground">
        {children}
      </body>
    </html>
  );
}
