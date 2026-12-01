import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  as?: "h2" | "h3";
  /** "dark" for headings on a navy background. */
  tone?: "light" | "dark";
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  as: Tag = "h2",
  tone = "light",
}: Props) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <div
      className={`mb-12 space-y-4 ${centered ? "text-center mx-auto max-w-3xl" : "max-w-2xl"}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center px-4 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider ${dark ? "bg-white/10 border-white/20 text-primary" : "bg-primary/15 border-primary/30 text-secondary"}`}
        >
          {eyebrow}
        </div>
      )}
      <Tag
        className={`text-3xl md:text-4xl font-extrabold tracking-tight leading-tight ${dark ? "text-white" : "text-secondary"}`}
      >
        {title}
      </Tag>
      {intro && (
        <p
          className={`text-lg leading-relaxed ${dark ? "text-blue-100" : "text-muted-foreground"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
