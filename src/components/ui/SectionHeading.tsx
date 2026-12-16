import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  lead?: string;
  action?: ReactNode;
  as?: "h1" | "h2";
  id?: string;
}

export function SectionHeading({ eyebrow, title, lead, action, as: Tag = "h2", id }: SectionHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <Tag id={id} className="h-display mt-4 text-[1.65rem] sm:text-3xl lg:text-4xl">{title}</Tag>
        {lead ? <p className="mt-4 text-lg leading-relaxed text-muted">{lead}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
