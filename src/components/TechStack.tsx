import {
      DiAws,
      DiMongodb,
      DiNodejs,
      DiPostgresql,
      DiPython,
      DiReact,
} from "react-icons/di";
import {
      SiBlender,
      SiBurpsuite,
      SiCisco,
      SiFigma,
      SiGithub,
      SiJavascript,
      SiKalilinux,
      SiNextdotjs,
      SiTailwindcss,
      SiTypescript,
      SiWireshark,
} from "react-icons/si";

const specialties = [
      "Full-Stack Development",
      "AI/ML Development",
      "DevOps",
];

const languages = [
      { name: "Python", Icon: DiPython },
      { name: "React", Icon: DiReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
      { name: "Node.js", Icon: DiNodejs },
      { name: "PostgreSQL", Icon: DiPostgresql },
      { name: "MongoDB", Icon: DiMongodb },
];

const tools = [
      { name: "Kali Linux", Icon: SiKalilinux },
      { name: "Burp Suite", Icon: SiBurpsuite },
      { name: "Packet Tracer", Icon: SiCisco },
      { name: "Wireshark", Icon: SiWireshark },
      { name: "AWS", Icon: DiAws },
      { name: "GitHub", Icon: SiGithub },
      { name: "Figma", Icon: SiFigma },
      { name: "Blender", Icon: SiBlender },
];

export default function TechStack() {
      return (
            <section className="mt-10 w-full">
                  <h2 className="mb-4 text-3xl md:text-4xl">Tech Stack</h2>

                  <div className="grid gap-4">
                        <div className="rounded-2xl bg-purple p-5">
                              <h3 className="mb-3 text-xl text-white/80">Specialties</h3>
                              <div className="flex flex-wrap gap-2">
                                    {specialties.map((specialty) => (
                                          <span
                                                key={specialty}
                                                className="rounded-full bg-purple-light px-4 py-2 text-sm"
                                          >
                                                {specialty}
                                          </span>
                                    ))}
                              </div>
                        </div>

                        <div className="rounded-2xl bg-purple p-5">
                              <h3 className="mb-4 text-xl text-white/80">Languages</h3>
                              <div className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-9">
                                    {languages.map(({ name, Icon }) => (
                                          <div
                                                key={name}
                                                className="group flex min-h-20 flex-col items-center justify-center gap-2 text-center"
                                                title={name}
                                          >
                                                <Icon
                                                      aria-label={name}
                                                      className="h-9 w-9 transition-transform group-hover:-translate-y-1"
                                                />
                                                <span className="text-xs">{name}</span>
                                          </div>
                                    ))}
                              </div>
                        </div>

                        <div className="rounded-2xl bg-purple p-5">
                              <h3 className="mb-4 text-xl text-white/80">Tools</h3>
                              <div className="grid grid-cols-4 gap-x-3 gap-y-5 sm:grid-cols-6 md:grid-cols-8">
                                    {tools.map(({ name, Icon }) => (
                                          <div
                                                key={name}
                                                className="group flex min-h-20 flex-col items-center justify-center gap-2 text-center"
                                                title={name}
                                          >
                                                <Icon
                                                      aria-label={name}
                                                      className="h-9 w-9 transition-transform group-hover:-translate-y-1"
                                                />
                                                <span className="text-xs">{name}</span>
                                          </div>
                                    ))}
                              </div>
                        </div>
                  </div>
            </section>
      );
}
