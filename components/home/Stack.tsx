"use client";

import Link from "next/link";
import { useStacks } from "@/store/selectors";
import type { StackItem } from "@/lib/types";

const ROW_DURATIONS = ["48s", "56s"];

const StackChip = ({
  item,
  decorative = false,
}: {
  item: StackItem;
  decorative?: boolean;
}) => {
  const Icon = item.icon;

  return (
    <Link
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={decorative ? -1 : undefined}
      className="group inline-flex shrink-0 items-center gap-2 rounded-sm border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground hover:border-foreground/20 hover:bg-accent/50 hover:shadow-sm"
    >
      <Icon
        aria-hidden="true"
        className={`size-4 shrink-0 opacity-70 transition-[filter,opacity] duration-200 group-hover:opacity-100 group-hover:grayscale-0 ${item.title.toLocaleLowerCase().includes("nextjs") || item.title.toLowerCase().includes("kafka") ? "invert" : "grayscale"}`}
      />
      {item.title}
    </Link>
  );
};

const MarqueeRow = ({
  items,
  reverse = false,
  duration,
}: {
  items: StackItem[];
  reverse?: boolean;
  duration: string;
}) => (
  <div className="marquee overflow-hidden">
    <div
      className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}
      style={{ "--marquee-duration": duration } as React.CSSProperties}
    >
      {[false, true].map((decorative) => (
        <div
          key={String(decorative)}
          aria-hidden={decorative || undefined}
          className="flex shrink-0 gap-2 pr-2"
        >
          {items.map((item) => (
            <StackChip key={item.title} item={item} decorative={decorative} />
          ))}
        </div>
      ))}
    </div>
  </div>
);

export const Stack = () => {
  const stacks = useStacks();
  const rows = [
    stacks.filter((_, i) => i % 2 === 0),
    stacks.filter((_, i) => i % 2 === 1),
  ];

  return (
    <section className="w-full mt-10">
      <div className="flex flex-col space-y-6">
        <div className="flex items-baseline gap-2">
          <h2 className="font-bold font-mono text-foreground">Stack</h2>
          <span className="text-muted-foreground text-xs font-normal">
            ({stacks.length})
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {rows.map((items, i) => (
            <MarqueeRow
              key={i}
              items={items}
              reverse={i === 1}
              duration={ROW_DURATIONS[i]}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
