import { Bdi } from './Bdi';

interface SectionLabelProps {
  index: string;
  label: string;
  tone?: 'dark' | 'light' | 'accent';
}

export function SectionLabel({ index, label, tone = 'dark' }: SectionLabelProps) {
  const formattedIndex = index.padStart(2, '0');

  const badgeStyle =
    tone === 'light'
      ? 'border-[var(--ink)]/25 text-[var(--ink)] bg-[var(--ink)]/[0.04]'
      : tone === 'accent'
        ? 'border-[var(--on-accent)]/30 text-[var(--on-accent)] bg-[var(--on-accent)]/[0.06]'
        : 'border-[var(--accent)]/40 text-[var(--accent)] bg-[var(--accent)]/[0.08]';

  const labelColor =
    tone === 'light'
      ? 'text-[var(--ink)]'
      : tone === 'accent'
        ? 'text-[var(--on-accent)]'
        : 'text-[var(--paper)]';

  return (
    <div className="inline-flex items-center gap-3">
      <Bdi
        className={`font-meta-mono inline-flex items-center justify-center rounded-full border px-2.5 py-1 leading-none ${badgeStyle}`}
      >
        {formattedIndex}
      </Bdi>
      <span className={`font-meta-ar ${labelColor}`}>{label}</span>
    </div>
  );
}
