"use client";

import { useEffect, useState } from "react";
import { HiLink } from "react-icons/hi";

type TitleDescriptionData = {
      title: string;
      description: string[];
      href?: string;
};

export default function TitleDescription() {
      const [content, setContent] = useState<TitleDescriptionData | null>(null);

      useEffect(() => {
            async function fetchContent() {
                  const response = await fetch("/data/data.json");
                  if (!response.ok) {
                        throw new Error(`Unable to load title and description: ${response.status}`);
                  }

                  const data: TitleDescriptionData = await response.json();
                  setContent(data);
            }

            fetchContent().catch((error) => {
                  console.error(error);
            });
      }, []);

      if (!content) {
            return null;
      }

      return (
            <section className="text-xl mb-10">
                  <h2 className="text-4xl md:text-5xl mb-2">
                        {content.href ? (
                              <a href={content.href} className="group inline-flex items-center gap-2">
                                    <span>{content.title}</span>
                                    <HiLink
                                          aria-hidden="true"
                                          className="shrink-0 text-[0.45em] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:opacity-60"
                                    />
                              </a>
                        ) : (
                              content.title
                        )}
                  </h2>
                  <p className="mb-4">
                        {content.description.map((line, index) => (
                              <span key={index} className="block mb-2">
                                    {line}
                              </span>
                        ))}
                  </p>
            </section>
      );
}
