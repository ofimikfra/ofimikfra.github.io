"use client";

import { useEffect, useState } from "react";
import { HiLink } from "react-icons/hi";

type TitleDescriptionData = {
      title: string;
      description: string[];
      href?: string;
};

type TitleDescriptionProps = {
      titleKey: string;
      descriptionKey: string;
      hrefKey?: string;
};

function TitleDescriptionVariant({
      titleKey,
      descriptionKey,
      hrefKey,
      headingLevel,
}: TitleDescriptionProps & { headingLevel: "h1" | "h2" }) {
      const [content, setContent] = useState<TitleDescriptionData | null>(null);

      useEffect(() => {
            async function fetchContent() {
                  const response = await fetch("/data/data.json");
                  if (!response.ok) {
                        throw new Error(`Unable to load title and description: ${response.status}`);
                  }

                  const data: Record<string, unknown> = await response.json();
                  const title = data[titleKey];
                  const description = data[descriptionKey];
                  const href = hrefKey ? data[hrefKey] : undefined;

                  if (
                        typeof title !== "string" ||
                        !Array.isArray(description) ||
                        !description.every((line) => typeof line === "string") ||
                        (href !== undefined && typeof href !== "string")
                  ) {
                        throw new Error(
                              `Missing or invalid title and description data for "${titleKey}" and "${descriptionKey}"`,
                        );
                  }

                  setContent({
                        title,
                        description: description as string[],
                        href: typeof href === "string" ? href : undefined,
                  });
            }

            fetchContent().catch((error) => {
                  console.error(error);
            });
      }, [titleKey, descriptionKey, hrefKey]);

      if (!content) {
            return null;
      }

      const Heading = headingLevel;

      return (
            <section
                  className={headingLevel === "h1" ? "my-10 text-2xl xl:text-3xl" : "my-10 text-xl"}
            >
                  <Heading className={headingLevel === "h1" ? "text-5xl md:text-6xl" : undefined}>
                        {content.href ? (
                              <a
                                    href={content.href}
                                    className="group inline-flex items-center gap-2"
                              >
                                    <span>{content.title}</span>
                                    <HiLink
                                          aria-hidden="true"
                                          className="shrink-0 text-[0.45em] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:opacity-60"
                                    />
                              </a>
                        ) : (
                              content.title
                        )}
                  </Heading>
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

export default function TitleDescription(props: TitleDescriptionProps) {
      return <TitleDescriptionVariant {...props} headingLevel="h2" />;
}

export function TitleDescriptionH1(props: TitleDescriptionProps) {
      return <TitleDescriptionVariant {...props} headingLevel="h1" />;
}
