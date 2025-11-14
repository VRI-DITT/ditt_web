// src/components/horizontal/Section.tsx
interface SectionProps {
  children: React.ReactNode;
  id?: string;
}

export function Section({ children, id }: SectionProps) {
  return (
    <section 
      id={id}
      // Mobile: altura automática (min-h-screen para que ocupe al menos la pantalla)
      // Desktop: w-screen h-screen para scroll horizontal
      className="w-full min-h-screen lg:w-screen lg:h-screen flex-shrink-0"
    >
      {children}
    </section>
  );
}