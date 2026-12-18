"use client";

import { useEffect, useState } from "react";

const roles = ["aspiring red team operator", "full-stack developer", "well-versed devops engineer"];

export default function Header({ compact = false }: { compact?: boolean }) {
      const [role, setRole] = useState("");

      useEffect(() => {
            let roleIndex = 0;
            let characterIndex = 0;
            let isDeleting = false;
            let timeoutId: ReturnType<typeof setTimeout>;

            const tick = () => {
                  const role = roles[roleIndex];
                  characterIndex += isDeleting ? -1 : 1;
                  setRole(role.slice(0, characterIndex));

                  let delay = 150 - Math.random() * 40;

                  if (!isDeleting && characterIndex === role.length) {
                        delay = 2000;
                        isDeleting = true;
                  } else if (isDeleting && characterIndex === 0) {
                        isDeleting = false;
                        roleIndex = (roleIndex + 1) % roles.length;
                        delay = 300;
                  } else if (isDeleting) {
                        delay /= 2;
                  }

                  timeoutId = setTimeout(tick, delay);
            };

            timeoutId = setTimeout(tick, 150);

            return () => clearTimeout(timeoutId);
      }, []);

      return (
            <header
                  className={
                        compact
                              ? "mx-0 my-8 w-full text-right"
                              : "mx-0 my-8 mb-8 w-full text-right lg:my-0 lg:flex lg:h-[400px] lg:w-full lg:flex-col lg:justify-center"
                  }
            >
                  <h1
                        className={
                              compact
                                    ? "m-0 font-jersey text-[clamp(3.5rem,18vw,6.5rem)] font-normal leading-[0.7]"
                                    : "m-0 font-jersey text-[clamp(3.5rem,18vw,6.5rem)] font-normal leading-[0.7] lg:text-[clamp(7rem,12vw,9.5rem)]"
                        }
                  >
                        Sofia Mikaela Francisco
                  </h1>
                  <span
                        className={
                              compact
                                    ? "mt-4 inline-block align-top text-lg leading-none text-white no-underline md:mt-0 md:text-2xl"
                                    : "mt-4 inline-block align-top text-xl leading-none text-white no-underline md:mt-0 md:text-2xl lg:text-4xl"
                        }
                  >
                        <span className="inline-block text-inherit after:ml-[0.1em] after:inline-block after:text-white after:content-[':']">
                              {role}
                        </span>
                  </span>
            </header>
      );
}
