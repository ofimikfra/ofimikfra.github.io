import Image from "next/image";
import Header from "@/components/Header";
import TitleDescription from "@/components/TitleDesc";

export default function Home() {
      return (
            <main className="relative isolate flow-root min-h-screen">
                  <div className="relative z-10 mx-4 md:mx-2 lg:mx-6">
                        <div className="flex flex-col items-start gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_400px] lg:pt-32">
                              <Header />
                              <div className="mx-auto h-[250px] w-[250px] shrink-0 md:h-[320px] md:w-[320px] lg:mx-0 lg:h-[400px] lg:w-[400px]">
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
                        <TitleDescription />
                        <TitleDescription />
                        <TitleDescription />
                        <TitleDescription />
                        <TitleDescription />
                        <TitleDescription />
                        <TitleDescription />
                        <TitleDescription />
                  </div>
            </main>
      );
}
