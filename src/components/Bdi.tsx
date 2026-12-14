import type { ReactNode } from 'react';

export function Bdi({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" className={className}>
      {children}
    </bdi>
  );
}

export interface TextPart {
  text: string;
  isNum?: boolean;
}

export function MixedText({ parts }: { parts: TextPart[] }) {
  return (
    <>
      {parts.map((part, idx) =>
        part.isNum ? (
          <bdi key={idx} dir="ltr">
            {part.text}
          </bdi>
        ) : (
          <span key={idx}>{part.text}</span>
        ),
      )}
    </>
  );
}
