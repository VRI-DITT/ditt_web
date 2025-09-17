import { useState } from "react";
import { Menu, X, ArrowRight, Search, Calendar } from "lucide-react";
import DittLogo from "../components/logos/DittLogo";

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative bg-[var(--primary)] text-[var(--primary-foreground)]">
      {/* Overlay con textura */}
      <div className="absolute inset-0 opacity-15">
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80"
          alt="Fondo tecnológico"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--primary)]/90 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <DittLogo className="w-40 lg:w-52 h-auto text-white" />

            {/* Navegación desktop */}
            <nav className="hidden lg:flex items-center space-x-8 font-medium">
              <a href="#inicio" className="hover:text-[var(--accent)] transition-colors">Inicio</a>
              <a href="#servicios" className="hover:text-[var(--accent)] transition-colors">Servicios</a>
              <a href="#noticias" className="hover:text-[var(--accent)] transition-colors">Noticias</a>
              <a href="#eventos" className="hover:text-[var(--accent)] transition-colors">Eventos</a>
              <a href="#contacto" className="hover:text-[var(--accent)] transition-colors">Contacto</a>
            </nav>

            {/* Botón derecho */}
            <div className="hidden lg:flex">
              <a href="#" className="btn-secondary">Portal VRI</a>
            </div>

            {/* Botón móvil */}
            <button className="lg:hidden text-white" onClick={() => setIsOpen(true)}>
              <Menu className="h-7 w-7" />
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil slide-in lateral */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay oscuro */}
          <div className="flex-1 bg-black/50" onClick={() => setIsOpen(false)}></div>

          {/* Panel lateral */}
          <div className="w-72 bg-white text-[var(--foreground)] shadow-xl flex flex-col p-6">
            <div className="flex justify-between items-center mb-8">
              <DittLogo className="w-32 h-auto text-[var(--primary)]" />
              <button onClick={() => setIsOpen(false)} className="text-[var(--foreground)]">
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex flex-col space-y-4 font-medium">
              <a href="#inicio" className="hover:text-[var(--primary)] transition-colors">Inicio</a>
              <a href="#servicios" className="hover:text-[var(--primary)] transition-colors">Servicios</a>
              <a href="#noticias" className="hover:text-[var(--primary)] transition-colors">Noticias</a>
              <a href="#eventos" className="hover:text-[var(--primary)] transition-colors">Eventos</a>
              <a href="#contacto" className="hover:text-[var(--primary)] transition-colors">Contacto</a>
            </nav>

            <div className="mt-8">
              <a href="#" className="btn-primary w-full">Portal VRI</a>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <section id="inicio" className="relative z-10 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          {/* Texto */}
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] bg-clip-text text-transparent">
              Impulsamos la Innovación y el Desarrollo Tecnológico
            </h1>
            <p className="text-lg lg:text-xl mb-10 text-[var(--primary-foreground)]/90 max-w-xl">
              Desde la Universidad Nacional de San Agustín, lideramos proyectos que transforman ideas en soluciones reales para la sociedad.
            </p>

            {/* Botones */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#servicios" className="btn-primary flex items-center gap-2">
                Explorar servicios
                <ArrowRight className="h-5 w-5" />
              </a>
              <a href="#" className="btn-secondary flex items-center gap-2">
                <Search className="h-5 w-5" />
                Catálogo de proyectos
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-[var(--color-border)]">
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] bg-clip-text text-transparent">50+</div>
                <div className="text-sm text-[var(--primary-foreground)]/80">Patentes registradas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] bg-clip-text text-transparent">200+</div>
                <div className="text-sm text-[var(--primary-foreground)]/80">Proyectos I+D+i</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] bg-clip-text text-transparent">15</div>
                <div className="text-sm text-[var(--primary-foreground)]/80">Años de experiencia</div>
              </div>
            </div>
          </div>

          {/* Imagen hero */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-border)]">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
                alt="Investigación e innovación"
                className="w-full h-80 lg:h-[28rem] object-cover"
              />
            </div>

            {/* Card flotante */}
            <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-[var(--color-border)] w-72">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] rounded-xl flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-[var(--foreground)]">Próximo Evento</div>
                  <p className="text-sm text-[var(--foreground)]/80">Seminario Internacional de Innovación</p>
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
