"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
      const pathname = usePathname();
      const [isHidden, setIsHidden] = useState(false);

      useEffect(() => {
            let previousScrollY = window.scrollY;

            const handleScroll = () => {
                  if (!window.matchMedia("(max-width: 767px)").matches) {
                        setIsHidden(false);
                        previousScrollY = window.scrollY;
                        return;
                  }

                  const currentScrollY = window.scrollY;

                  if (currentScrollY > previousScrollY && currentScrollY > 24) {
                        setIsHidden(true);
                  } else if (currentScrollY < previousScrollY) {
                        setIsHidden(false);
                  }

                  previousScrollY = currentScrollY;
            };

            window.addEventListener("scroll", handleScroll, { passive: true });
            return () => window.removeEventListener("scroll", handleScroll);
      }, []);

      const links = [
            { href: "/", label: "home" },
            { href: "/projects", label: "projects" },
            { href: "/contact", label: "contact" },
      ];

      return (
            <nav
                  className={`navbar font-jersey fixed left-4 right-4 top-8 z-50 inline-flex w-auto shrink-0 items-center justify-center gap-6 rounded-full bg-purple px-5 py-3 text-md backdrop-blur-md transition-transform duration-300
        md:left-2 md:right-auto md:top-12 md:w-auto md:justify-start lg:left-6
        2xl:left-[calc((100vw-1900px)/2+2rem)]
        lg:text-2xl ${isHidden ? "-translate-y-[calc(100%+3rem)]" : "translate-y-0"}`}
            >
                  {links.map(({ href, label }) => {
                        const isActive =
                              href === "/"
                                    ? pathname === "/"
                                    : pathname === href || pathname.startsWith(`${href}/`);

                        return (
                              <Link
                                    key={href}
                                    className="navbar-link"
                                    href={href}
                                    aria-current={isActive ? "page" : undefined}
                              >
                                    <span aria-hidden="true" className="navbar-indicator">
                                          &gt;
                                    </span>
                                    <span className={isActive ? "navbar-label-active" : undefined}>
                                          {label}
                                    </span>
                              </Link>
                        );
                  })}
            </nav>
      );
}
