import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const alignCls = align === "center" ? "text-center mx-auto items-center" : "text-left";
  const textColor = light ? "text-ivory" : "text-forest";
  const bodyColor = light ? "text-ivory/75" : "text-charcoal/70";

  return (
    <div className={`flex flex-col ${alignCls} max-w-2xl`}>
      {eyebrow && (
        <Reveal>
          <p className={`eyebrow mb-4 ${light ? "text-gold/90" : ""}`}>{eyebrow}</p>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 className={`font-display ${textColor} text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight`}>
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className={`mt-5 font-sans text-base sm:text-lg leading-relaxed ${bodyColor}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
