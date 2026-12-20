import type { ReactNode } from "react";

function Marquee({
      children,
      gapClassName = "gap-2",
      reverse = false,
}: {
      children: ReactNode;
      gapClassName?: string;
      reverse?: boolean;
}) {
      return (
            <div className="marquee-fade overflow-hidden">
                  <div
                        className={`marquee-track flex w-max ${reverse ? "marquee-track-reverse" : ""}`}
                  >
                        {[0, 1, 2].map((copy) => (
                              <div
                                    key={copy}
                                    aria-hidden={copy === 0 ? undefined : true}
                                    className={`marquee-group flex shrink-0 items-center ${gapClassName} pr-10`}
                              >
                                    {children}
                              </div>
                        ))}
                  </div>
            </div>
      );
}

export default function TechStack() {
      return (
            <section className="flex flex-col w-full min-w-[700px]">
                  <h2 className="mt-16">Languages</h2>
                  <Marquee gapClassName="gap-15">
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"
                              className="w-[90px]"
                              alt="Python"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
                              className="w-[90px]"
                              alt="React"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg"
                              className="w-[90px]"
                              alt="Next.js"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"
                              className="w-[90px]"
                              alt="TypeScript"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
                              className="w-[90px]"
                              alt="Node.js"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg"
                              className="w-[90px]"
                              alt="PostgreSQL"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg"
                              className="w-[90px]"
                              alt="MySQL"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
                              className="w-[90px]"
                              alt="MongoDB"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
                              className="w-[90px]"
                              alt="Tailwind CSS"
                        />
                  </Marquee>

                  <h2 className="mt-16">Softwares & Tools</h2>
                  <Marquee gapClassName="gap-15" reverse>
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain.svg"
                              className="w-[90px]"
                              alt="Amazon Web Services"
                        />
                        <img
                              src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/github-white-icon.png"
                              className="w-[85px] h-[85px]"
                              alt="GitHub"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg"
                              className="w-[90px]"
                              alt="Jira"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/claudecode/claudecode-original.svg"
                              className="w-[90px]"
                              alt="Claude Code"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kalilinux/kalilinux-original.svg"
                              className="w-[90px]"
                              alt="Kali Linux"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/burpsuite/burpsuite-original.svg"
                              className="w-[90px]"
                              alt="Burp Suite"
                        />
                        <img
                              src="https://img.utdstc.com/icon/3c9/4ad/3c94adae7a0cb3ecc5d94d0bc68cc1e3100754ec58d905936c2f0c2742843c98:600"
                              className="w-[90px]"
                              alt="Wireshark"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg"
                              className="w-[90px]"
                              alt="Figma"
                        />
                        <img
                              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blender/blender-original.svg"
                              className="w-[90px]"
                              alt="Blender"
                        />
                  </Marquee>
            </section>
      );
}
