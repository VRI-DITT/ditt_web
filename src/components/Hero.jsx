import { useState } from "react";
import { Menu, X, ArrowRight, Search, Calendar } from "lucide-react";
import DittLogo from "../components/logos/DittLogo";

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative bg-white text-[var(--foreground)]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center py-5">
            {/* Logo */}
            <DittLogo className="w-32 lg:w-44 h-auto text-[var(--primary)]" />

            {/* Navegación desktop */}
            <nav className="hidden lg:flex items-center space-x-8 font-medium">
              <a href="#inicio" className="hover:text-[var(--primary)] transition-colors">Inicio</a>
              <a href="#servicios" className="hover:text-[var(--primary)] transition-colors">Servicios</a>
              <a href="#noticias" className="hover:text-[var(--primary)] transition-colors">Noticias</a>
              <a href="#eventos" className="hover:text-[var(--primary)] transition-colors">Eventos</a>
              <a href="#contacto" className="hover:text-[var(--primary)] transition-colors">Contacto</a>
            </nav>

            {/* Botón Portal VRI (desktop) */}
            <a href="#" className="hidden lg:inline-flex btn-secondary ml-6">
              Portal VRI
            </a>

            {/* Botón móvil */}
            <button
              className="lg:hidden text-[var(--foreground)]"
              onClick={() => setIsOpen(true)}
              aria-label="Abrir menú"
            >
              <Menu className="h-7 w-7" />
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay oscuro */}
          <div
            className="flex-1 bg-black/50"
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Panel lateral */}
          <div className="fixed right-0 top-0 h-screen w-72 bg-white text-[var(--foreground)] shadow-2xl flex flex-col p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
              <DittLogo className="w-28 h-auto text-[var(--primary)]" />
              <button
                onClick={() => setIsOpen(false)}
                className="text-[var(--foreground)]"
                aria-label="Cerrar menú"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex flex-col space-y-6 font-medium">
              <a href="#inicio" onClick={() => setIsOpen(false)} className="hover:text-[var(--primary)] transition-colors">Inicio</a>
              <a href="#servicios" onClick={() => setIsOpen(false)} className="hover:text-[var(--primary)] transition-colors">Servicios</a>
              <a href="#noticias" onClick={() => setIsOpen(false)} className="hover:text-[var(--primary)] transition-colors">Noticias</a>
              <a href="#eventos" onClick={() => setIsOpen(false)} className="hover:text-[var(--primary)] transition-colors">Eventos</a>
              <a href="#contacto" onClick={() => setIsOpen(false)} className="hover:text-[var(--primary)] transition-colors">Contacto</a>
            </nav>

            <div className="mt-auto pt-8">
              <a href="#" className="btn-primary w-full">Portal VRI</a>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <section id="inicio" className="relative z-10 py-16 sm:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Texto */}
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold leading-tight mb-6">
              Impulsamos la Innovación y el Desarrollo Tecnológico
            </h1>
            <p className="text-base sm:text-lg lg:text-xl mb-10 text-[var(--muted-foreground)] max-w-xl">
              Desde la Universidad Nacional de San Agustín, lideramos proyectos que transforman ideas en soluciones reales para la sociedad.
            </p>

            {/* Botones */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#servicios" className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 group-hover:gap-3 w-fit">
                Explorar servicios
                <ArrowRight className="h-5 w-5" />
              </a>
              <a href="#" className="border border-accent text-accent hover:bg-accent hover:text-accent-foreground px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                <Search className="h-5 w-5" />
                Catálogo de proyectos
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-14 pt-10 border-t border-[var(--color-border)]">
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold">50+</div>
                <div className="text-sm sm:text-base text-[var(--muted-foreground)]">Patentes</div>
              </div>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold">200+</div>
                <div className="text-sm sm:text-base text-[var(--muted-foreground)]">Proyectos I+D+i</div>
              </div>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold">15</div>
                <div className="text-sm sm:text-base text-[var(--muted-foreground)]">Años de experiencia</div>
              </div>
            </div>
          </div>

          {/* Imagen */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-border)]">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
                alt="Investigación e innovación"
                className="w-full h-72 sm:h-96 lg:h-[32rem] object-cover"
              />
            </div>

            {/* Card flotante */}
            <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-[var(--color-border)] w-72">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] rounded-xl flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-[var(--foreground)]">Próximo Evento</div>
                  <p className="text-sm text-[var(--muted-foreground)]">Seminario Internacional de Innovación</p>
                  <span className="text-xs text-[var(--accent)] font-medium">26 y 27 Agosto 2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
