"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import { useContentStore } from "@/store/useContentStore";

const SELECTED_EXPERIENCE = 4;
const LINE_OPACITY_OLDEST = 12;
const LINE_OPACITY_LATEST = 70;

const INDENT_CLASS = "ml-4 sm:ml-6";
const INDENT_WIDTH_CLASS = "w-4 sm:w-6";

const isIndented = (index: number) => index > 0;

const foregroundAt = (percent: number) =>
  `color-mix(in oklab, var(--foreground) ${percent}%, transparent)`;

const EXPERIENCE_FILTER_SLUGS = new Set([
  "ai-engineer-cohort",
  "backend-engineer",
  "teaching-and-practicum-assistant",
  "web-programmer",
]);

export const Experience = () => {
  const experiences = useContentStore.getState().experiences;
  const visibleExperiences = experiences
    .filter((exp) => EXPERIENCE_FILTER_SLUGS.has(exp.slug as string))
    .sort((a, b) => {
      const dateA = new Date(a.startDate);
      const dateB = new Date(b.startDate);
      return dateB.getTime() - dateA.getTime();
    })
    .slice(0, SELECTED_EXPERIENCE);
  const opacityAt = (index: number) => {
    const lastIndex = Math.max(visibleExperiences.length - 1, 1);
    return (
      LINE_OPACITY_OLDEST +
      (LINE_OPACITY_LATEST - LINE_OPACITY_OLDEST) * (1 - index / lastIndex)
    );
  };
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <section className="w-full mt-10">
      <div className="flex flex-col space-y-8">
        <div>
          <h2 className="font-bold text-foreground font-mono">
            Experiences{" "}
            <span className="text-muted-foreground text-xs">
              ({SELECTED_EXPERIENCE})
            </span>
          </h2>
        </div>

        <div className="relative pl-24 sm:pl-28">
          <div className="space-y-8">
            {visibleExperiences.map((exp, index) => (
              <div
                key={`experience-${index + 1}`}
                className={cn(
                  "group relative pl-10 sm:pl-12",
                  isIndented(index) && INDENT_CLASS,
                )}
              >
                <div className="absolute right-full top-0.5 mr-2 text-right text-sm font-mono leading-5 text-muted-foreground whitespace-nowrap transition-colors duration-300 group-hover:text-foreground/80">
                  <div>{exp.startDate}</div>
                  <div>– {exp.endDate}</div>
                </div>
                {index < visibleExperiences.length - 1 &&
                  (isIndented(index) === isIndented(index + 1) ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-[11px] top-3 -bottom-11 w-0.5"
                      style={{
                        backgroundImage: `linear-gradient(to bottom, ${foregroundAt(opacityAt(index))}, ${foregroundAt(opacityAt(index + 1))})`,
                      }}
                    />
                  ) : (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className={cn(
                        "absolute left-3 top-3 h-[calc(100%+2rem)] overflow-visible",
                        INDENT_WIDTH_CLASS,
                      )}
                      fill="none"
                    >
                      <defs>
                        <linearGradient
                          id={`experience-line-${index}`}
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0"
                            style={{
                              stopColor: foregroundAt(opacityAt(index)),
                            }}
                          />
                          <stop
                            offset="1"
                            style={{
                              stopColor: foregroundAt(opacityAt(index + 1)),
                            }}
                          />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 0 V75 C0 90 100 85 100 100"
                        stroke={`url(#experience-line-${index})`}
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  ))}
                {index === 0 ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-3 top-3 size-3.5 -translate-x-1/2 -translate-y-1/2"
                  >
                    <span className="absolute inset-0 rounded-full bg-foreground animate-pulse-ring" />
                    <span className="relative block size-full rounded-full bg-foreground" />
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute left-3 top-3 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-background"
                    style={{ borderColor: foregroundAt(opacityAt(index)) }}
                  />
                )}

                <div className="flex flex-col space-y-2 transition-transform duration-300 ease-out group-hover:translate-x-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-0">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-medium text-foreground">
                        {exp.title}{" "}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-1">
                    <a
                      href={exp.companyUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm relative inline-block text-muted-foreground border-b border-transparent hover:border-muted-foreground/50 transition-colors duration-300"
                    >
                      {exp.company}
                    </a>
                    <p className="text-sm text-muted-foreground transition-colors duration-300 group-hover:text-muted-foreground/90">
                      {exp.location} • {exp.type}
                    </p>
                  </div>

                  {(exp.description || exp.highlights?.length) && (
                    <Collapsible
                      open={openSlug === exp.slug}
                      onOpenChange={(isOpen) =>
                        setOpenSlug(isOpen ? (exp.slug ?? null) : null)
                      }
                    >
                      <CollapsibleTrigger asChild>
                        <Button
                          variant="ghost"
                          size="xs"
                          className="group/details -ml-2 font-mono text-muted-foreground"
                        >
                          More
                          <ChevronDown
                            aria-hidden="true"
                            className="transition-transform duration-200 group-data-[state=open]/details:rotate-180"
                          />
                        </Button>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <div className="mt-4 flex flex-col gap-2 border-l rounded-sm border-muted-foreground px-4 py-2">
                          {exp.description && (
                            <p className="text-sm text-foreground/90 leading-relaxed">
                              {exp.description}
                            </p>
                          )}
                          {exp.highlights && exp.highlights.length > 0 && (
                            <ul className="space-y-1.5">
                              {exp.highlights.map((highlight, i) => (
                                <li
                                  key={i}
                                  className="text-sm text-foreground/90 flex items-start gap-2"
                                >
                                  <span className="text-muted-foreground mt-0.5">
                                    •
                                  </span>
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
