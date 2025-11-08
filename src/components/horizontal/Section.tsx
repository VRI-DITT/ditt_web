import type { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Section({ children, className = '', id }: SectionProps) {
  return (
    <section
      id={id}
      className={`min-w-full h-screen flex-shrink-0 snap-start snap-always ${className}`}
    >
      {children}
    </section>
  );
}
