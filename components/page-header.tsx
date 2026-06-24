import { Badge } from "@/components/badge";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  badge?: string;
};

export function PageHeader({ eyebrow, title, description, badge }: PageHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-terminal-green">
          {eyebrow}
        </p>
        <h1 className="text-3xl font-black tracking-normal text-terminal-text md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-terminal-muted">{description}</p>
      </div>
      {badge ? <Badge tone="blue">{badge}</Badge> : null}
    </div>
  );
}
