import Image from "next/image";
import Header from "@/components/Header";
import TitleDescription, { TitleDescriptionH1 } from "@/components/TitleDesc";
import TechStack from "@/components/TechStack";
import Skills from "@/components/Skills";

export default function Home() {
      return (
            <main className="relative isolate flow-root min-h-screen">
                  <div className="relative z-10 mx-4 md:mx-2 lg:mx-6">
                        <div className="flex flex-col items-start gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_clamp(280px,32vw,400px)] lg:pt-32">
                              <Header />
                              <div className="mx-auto aspect-square w-[250px] shrink-0 md:w-[320px] lg:mx-0 lg:w-full lg:max-w-[400px]">
                                    <div className="pixel-profile-frame relative h-full w-full bg-white p-2">
                                          <div className="relative h-full w-full">
                                                <Image
                                                      src="/images/pfp.jpg"
                                                      alt="Profile Picture"
                                                      fill
                                                      sizes="400px"
                                                      unoptimized
                                                      className="pixel-profile-image object-cover"
                                                />
                                          </div>
                                    </div>
                              </div>
                        </div>
                        <div className="mx-8">
                              <Skills />
                              <div className="bg-white/5 px-15 py-2 my-20 rounded-xl">
                                    <TitleDescriptionH1
                                          titleKey="aboutTitle"
                                          descriptionKey="aboutDesc"
                                    />
                              </div>
                              <TechStack />
                        </div>
                  </div>
            </main>
      );
}
