"use client";

import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered ? "items-center text-center" : "items-start text-start",
        className
      )}
    >
      {eyebrow && (
        <Reveal direction="none">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            <span className="h-px w-7 bg-gold/50" />
            {eyebrow}
            {centered && <span className="h-px w-7 bg-gold/50" />}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2
          className={cn(
            "font-serif text-3xl font-semibold leading-[1.25] text-foreground sm:text-4xl md:text-[2.7rem]",
            centered ? "max-w-3xl" : "max-w-xl",
            titleClassName
          )}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "text-base leading-relaxed text-muted-foreground sm:text-lg",
              centered ? "max-w-2xl" : "max-w-xl"
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
