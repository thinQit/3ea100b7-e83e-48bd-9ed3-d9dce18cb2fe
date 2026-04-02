"use client";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow = "Grillz Indian Restaurant",
  title = "Crafted with Spice, Served with Soul",
  description = "From tandoor classics to modern Indian favorites, every dish is prepared with premium ingredients and warm hospitality.",
  align = "center",
  className = "",
}: Partial<SectionHeadingProps>) {
  const centered = align === "center";
  return (
    <div className={cn("space-y-4", centered ? "text-center" : "text-left", className)}>
      <p className="font-lato text-sm font-semibold uppercase tracking-[0.2em] text-[#606C38]">
        {eyebrow}
      </p>
      <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#722F37] md:text-5xl">
        {title}
      </h2>
      <div className={cn("h-1 w-24 rounded-full bg-[#DDA15E]", centered ? "mx-auto" : "")} />
      <p
        className={cn(
          "font-lato text-base leading-relaxed text-[#4A3A32]/90 md:text-lg",
          centered ? "mx-auto max-w-2xl" : "max-w-3xl"
        )}
      >
        {description}
      </p>
    </div>
  );
}
