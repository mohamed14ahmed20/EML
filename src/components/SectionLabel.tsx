import { Bdi } from './Bdi';

interface SectionLabelProps {
  index: string;
  label: string;
  tone?: 'dark' | 'light' | 'accent';
}

export function SectionLabel({ index, label, tone = 'dark' }: SectionLabelProps) {
  const indexColor =
    tone === 'light'
      ? 'text-[var(--ink)]/55'
      : tone === 'accent'
        ? 'text-[var(--on-accent)]/70'
        : 'text-[var(--muted)]';

  const labelColor =
    tone === 'light'
      ? 'text-[var(--ink)]'
      : tone === 'accent'
        ? 'text-[var(--on-accent)]'
        : 'text-[var(--paper)]';

  return (
    <div className="flex items-baseline gap-2">
      <Bdi className={`font-meta-mono ${indexColor}`}>{index}/</Bdi>
      <span className={`font-meta-ar ${labelColor}`}>{label}</span>
    </div>
  );
}
