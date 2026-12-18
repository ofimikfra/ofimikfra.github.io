import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import PixelCircle from "@/components/PixelCircle";

export const metadata: Metadata = {
      title: "Sofia's Portfolio",
      description: "Sofia's projects and portfolio website.",
      icons: {
            icon: "/favicon.ico",
      },
};

export default function RootLayout({
      children,
}: Readonly<{
      children: React.ReactNode;
}>) {
      return (
            <html lang="en">
                  <body className="relative isolate min-h-screen bg-bg font-noto-sans text-fg">
                        <PixelCircle />
                        <div className="mx-auto pt-24 md:flex md:min-h-screen md:items-start md:gap-8 md:pt-0 2xl:max-w-[1900px] 2xl:px-8">
                              <Navbar />
                              <div className="md:min-w-0 md:flex-1">{children}</div>
                        </div>
                  </body>
            </html>
      );
}
