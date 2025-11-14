// src/layouts/ResponsiveScrollContainer.tsx
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { HorizontalScrollContainer } from './HorizontalScrollContainer';
import { VerticalScrollContainer } from './VerticalScrollContainer';

interface ResponsiveScrollContainerProps {
  children: ReactNode;
  totalSections: number;
}

export function ResponsiveScrollContainer({ 
  children, 
  totalSections 
}: ResponsiveScrollContainerProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      
      // Controlar overflow del body según el modo
      if (mobile) {
        document.body.style.overflow = 'auto';
        document.body.style.overflowX = 'hidden';
      } else {
        document.body.style.overflow = 'hidden';
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      document.body.style.overflow = 'auto';
    };
  }, []);

  // Evitar hydration mismatch
  if (!mounted) {
    return null;
  }

  return isMobile ? (
    <VerticalScrollContainer totalSections={totalSections}>
      {children}
    </VerticalScrollContainer>
  ) : (
    <HorizontalScrollContainer totalSections={totalSections}>
      {children}
    </HorizontalScrollContainer>
  );
}