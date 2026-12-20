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
                        <PixelCircle
                              position="absolute right-0 top-0 translate-x-1/4 -translate-y-1/2 2xl:right-[calc((100vw-1900px)/2)]"
                              color="var(--color-purple-light)"
                        />
                        <PixelCircle
                              position="hidden md:absolute md:inline md:top-1/2 md:left-0 md:-translate-x-1/2 md:-translate-y-1/4 md:z-0"
                              color="var(--color-purple)"
                        />
                        <div className="mx-auto pt-24 md:flex md:min-h-screen md:items-start md:gap-8 md:pt-0 2xl:max-w-[1900px] 2xl:px-8">
                              <Navbar />
                              <div className="md:min-w-0 md:flex-1">{children}</div>
                        </div>
                  </body>
            </html>
      );
}
