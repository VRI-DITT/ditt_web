// src/layouts/VerticalScrollContainer.tsx
import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { Home } from 'lucide-react';
import { NavigationMenu } from '../components/horizontal/NavigationMenu';

interface VerticalScrollContainerProps {
  children: ReactNode;
  totalSections: number;
}

export function VerticalScrollContainer({ 
  children, 
  totalSections 
}: VerticalScrollContainerProps) {
  const [currentSection, setCurrentSection] = useState(0);

  const scrollToSection = (sectionIndex: number) => {
    const sectionIds = ['hero', 'services', 'events', 'team', 'contact', 'footer'];
    const element = document.getElementById(sectionIds[sectionIndex]);
    
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'events', 'team', 'contact', 'footer'];
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setCurrentSection(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full bg-white">
      <NavigationMenu 
        currentSection={currentSection} 
        onNavigate={scrollToSection}
      />

      {/* Contenido vertical - altura natural sin restricciones */}
      <div className="w-full">
        {children}
      </div>

      <a
        href="https://vri.unsa.edu.pe/"
        target="_blank"
        className="hidden md:flex fixed top-8 right-32 z-50 bg-white/90 backdrop-blur-md rounded-full px-6 py-3 shadow-lg hover:bg-white transition-all duration-300 hover:scale-105 group items-center gap-2"
        aria-label="Portal VRI"
      >
        <Home className="text-[#5E151D] group-hover:scale-110 transition-transform" size={20} />
        <span className="text-[#5E151D] font-medium">Portal VRI</span>
      </a>

      <div className="hidden md:block fixed top-8 right-8 z-50 bg-white/90 backdrop-blur-md rounded-full px-6 py-3 shadow-lg">
        <span className="text-[#5E151D] font-medium">
          {currentSection + 1} / {totalSections}
        </span>
      </div>
    </div>
  );
}