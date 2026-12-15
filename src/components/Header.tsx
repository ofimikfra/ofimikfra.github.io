"use client";

import { useEffect, useState } from "react";

const roles = [
  "aspiring security analyst",
  "well-versed web developer",
  "passionate software developer",
  "creative ux/ui designer",
  "competent social media manager",
];

export default function Header() {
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
    <header className="mx-0 my-8 mb-16 text-left md:text-right">
      <h1 className="m-0 font-jersey text-[clamp(3.5rem,18vw,5.5rem)] font-normal leading-[0.9] md:text-[5.5rem] md:leading-[0.6]">
        Sofia Mikaela Francisco
      </h1>
      <a
        className="mt-4 inline-block align-top text-xl leading-none text-white no-underline hover:text-[#c2e2ff] md:mt-0 md:text-2xl"
        href="#"
      >
        <span className="inline-block text-inherit after:ml-[0.1em] after:inline-block after:text-white after:content-[':']">
          {role}
        </span>
      </a>
    </header>
  );
}
