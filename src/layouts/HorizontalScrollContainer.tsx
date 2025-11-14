import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { NavigationMenu } from '../components/horizontal/NavigationMenu';

interface HorizontalScrollContainerProps {
  children: ReactNode;
  totalSections: number;
}

export function HorizontalScrollContainer({ children, totalSections }: HorizontalScrollContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSection, setCurrentSection] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  const scrollToSection = (sectionIndex: number) => {
    if (!containerRef.current || isScrolling) return;
    
    setIsScrolling(true);
    const container = containerRef.current;
    const targetScroll = sectionIndex * window.innerWidth;
    
    container.scrollTo({
      left: targetScroll,
      behavior: 'smooth',
    });

    setTimeout(() => {
      setIsScrolling(false);
      setCurrentSection(sectionIndex);
    }, 800);
  };

  const handleNext = () => {
    // Si está en la última sección, volver al inicio (bucle)
    if (currentSection === totalSections - 1) {
      scrollToSection(0);
    } else {
      scrollToSection(currentSection + 1);
    }
  };

  const handlePrev = () => {
    // Si está en la primera sección, ir a la última (bucle inverso)
    if (currentSection === 0) {
      scrollToSection(totalSections - 1);
    } else {
      scrollToSection(currentSection - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (isScrolling) return;
      
      if (e.deltaY > 0 || e.deltaX > 0) {
        handleNext();
      } else if (e.deltaY < 0 || e.deltaX < 0) {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    containerRef.current?.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      containerRef.current?.removeEventListener('wheel', handleWheel);
    };
  }, [currentSection, isScrolling]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const scrollLeft = containerRef.current.scrollLeft;
      const newSection = Math.round(scrollLeft / window.innerWidth);
      if (newSection !== currentSection && !isScrolling) {
        setCurrentSection(newSection);
      }
    };

    containerRef.current?.addEventListener('scroll', handleScroll);
    return () => {
      containerRef.current?.removeEventListener('scroll', handleScroll);
    };
  }, [currentSection]);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Navigation Menu */}
      <NavigationMenu currentSection={currentSection} onNavigate={scrollToSection} />

      {/* Horizontal Scroll Container */}
      <div
        ref={containerRef}
        className="flex h-screen overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {children}
      </div>

      {/* Navigation Arrow Left - Siempre visible (bucle) */}
      <button
        onClick={handlePrev}
        className="fixed left-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white transition-all duration-300 hover:scale-110 group"
        aria-label="Sección anterior"
      >
        <ChevronLeft className="text-[#5E151D] group-hover:-translate-x-1 transition-transform" size={24} />
      </button>

      {/* Navigation Arrow Right - Siempre visible (bucle) */}
      <button
        onClick={handleNext}
        className="fixed right-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white transition-all duration-300 hover:scale-110 group"
        aria-label="Siguiente sección"
      >
        <ChevronRight className="text-[#5E151D] group-hover:translate-x-1 transition-transform" size={24} />
      </button>

      {/* Navigation Dots */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
        {Array.from({ length: totalSections }).map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToSection(index)}
            className={`transition-all duration-300 rounded-full ${
              currentSection === index
                ? 'w-8 h-3'
                : 'w-3 h-3 hover:scale-125'
            }`}
            style={{
              backgroundColor: currentSection === index ? '#5E151D' : '#CBD5E1',
            }}
            aria-label={`Ir a sección ${index + 1}`}
          />
        ))}
      </div>

      {/* Portal VRI Button */}
      <a
        href="https://vri.unsa.edu.pe/"
        target="_blank"
        className="fixed top-8 right-32 z-50 bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg hover:bg-white transition-all duration-300 hover:scale-105 group flex items-center gap-2"
        aria-label="Portal VRI"
      >
        <Home className="text-[#5E151D] group-hover:scale-110 transition-transform" size={20} />
        <span className="text-[#5E151D] font-medium">Portal VRI</span>
      </a>

      {/* Section Counter */}
      <div className="fixed top-8 right-8 z-50 bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
        <span className="text-[#5E151D] font-medium">
          {currentSection + 1} / {totalSections}
        </span>
      </div>
    </div>
  );
}