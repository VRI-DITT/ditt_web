import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, Award, Target, Handshake, Shield } from 'lucide-react';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import DittLogo from "../logos/DittLogo";

export function HeroHorizontal() {
  return (
    <div className="w-full h-screen flex items-center justify-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #5E151D 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Logo */}
            <div className="mb-8">
              <DittLogo className="h-16 w-auto text-[#5E151D]" />
            </div>

            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-5xl lg:text-6xl text-gray-900 leading-tight"
              >
                Impulsamos la{' '}
                <span className="text-[#5E151D] relative">
                  Innovación
                  <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8">
                    <path d="M0 4 Q50 0, 100 4 T200 4" stroke="#5E151D" strokeWidth="2" fill="none" opacity="0.3" />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-xl text-gray-600 leading-relaxed"
              >
                Desde la Universidad Nacional de San Agustín, lideramos proyectos que transforman ideas en soluciones reales para la sociedad.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              {/* Botón de Explorar servicios */}
              <Button
                size="lg"
                style={{ backgroundColor: '#5E151D', cursor: 'pointer' }}
                className="hover:opacity-90 group text-lg px-8 py-6"
                onClick={() => {
                  document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explorar servicios
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={22} />
              </Button>

              {/* Botón de Catálogo de proyectos */}
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-[#5E151D] text-[#5E151D] hover:bg-[#5E151D]/5 text-lg px-8 py-6 cursor-pointer"
                onClick={() => window.open('https://ditt.unsa.edu.pe/catalogo', '_blank')}
              >
                Catálogo de proyectos
              </Button>
            </motion.div>


            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-[#5E151D]/10">
                    <TrendingUp className="text-[#5E151D]" size={24} />
                  </div>
                </div>
                <div className="text-3xl text-gray-900">4+</div>
                <p className="text-sm text-gray-600">Proyectos transferidos</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-[#5E151D]/10">
                    <Shield className="text-[#5E151D]" size={24} />
                  </div>
                </div>
                <div className="text-3xl text-gray-900">40+</div>
                <p className="text-sm text-gray-600">Patentes Registradas</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-[#5E151D]/10">
                    <Handshake className="text-[#5E151D]" size={24} />
                  </div>
                </div>
                <div className="text-3xl text-gray-900">10+</div>
                <p className="text-sm text-gray-600">Colaboraciones</p>
              </div>

              {/* Primer Stack - Proyectos Transferidos */}
              {/* <div className="flex flex-col items-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <div className="p-2 rounded-lg bg-[#5E151D]/10">
                    <ArrowRight className="text-[#5E151D]" size={24} />
                  </div>
                </div>
                <div className="text-3xl text-gray-900">4+</div>
                <p className="text-sm text-gray-600 text-center">Proyectos transferidos</p>
              </div> */}

              {/* Segundo Stack - Patentes Registradas */}
              {/* <div className="flex flex-col items-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <div className="p-2 rounded-lg bg-[#5E151D]/10">
                    <Shield className="text-[#5E151D]" size={24} />
                  </div>
                </div>
                <div className="text-3xl text-gray-900">40+</div>
                <p className="text-sm text-gray-600 text-center">Patentes Registradas</p>
              </div> */}

              {/* Tercer Stack - Colaboraciones */}
              {/* <div className="flex flex-col items-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <div className="p-2 rounded-lg bg-[#5E151D]/10">
                    <Handshake className="text-[#5E151D]" size={24} />
                  </div>
                </div>
                <div className="text-3xl text-gray-900">10+</div>
                <p className="text-sm text-gray-600 text-center">Colaboraciones</p>
              </div> */}

            </motion.div>
          </motion.div>

          {/* Right Content - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            {/* Wrapper general con overflow visible */}
            <div className="relative">
              {/* Imagen con bordes redondeados */}
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="/images/semana-poster-cuadrado.jpg"
                  alt="Estudiantes en tecnología"
                  className="w-full h-[600px] object-cover"
                />
              </div>

              {/* Floating Card - Evento Próximo */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl px-6 py-4 w-[85%] max-w-sm flex flex-col items-center text-center border border-gray-100"
              >
                <h3 className="text-base font-semibold text-gray-900">
                  Semana de la Innovación UNSA 2025
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  Del <span className="font-medium text-[#5E151D]">19 al 21 de noviembre</span>
                </p>

                <a href="https://ditt.unsa.edu.pe/semana-innovacion" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="sm"
                    style={{ backgroundColor: '#5E151D' }}
                    className="hover:opacity-90 transition-all px-5 py-2 text-sm font-medium cursor-pointer"
                  >
                    Ver más detalles
                    <ArrowRight className="ml-1" size={18} />
                  </Button>
                </a>

              </motion.div>

              {/* Floating Card - Evento en Vivo */}
              {/* <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-[#5E151D]/95 backdrop-blur-md rounded-xl shadow-2xl px-6 py-4 w-[85%] max-w-sm flex flex-col items-center text-center text-white border border-white/10"
              >
                <h3 className="text-base font-semibold mb-1">🔴 En vivo ahora</h3>
                <p className="text-sm text-white/90 mb-3">
                  Semana de la Innovación UNSA 2025
                </p>
                <a href="https://ditt.unsa.edu.pe/semana-innovacion" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="bg-white text-[#5E151D] hover:bg-white/90 transition-all px-5 py-2 text-sm font-semibold"
                  >
                    Ver evento en vivo
                    <ArrowRight className="ml-1" size={18} />
                  </Button>
                </a>
              </motion.div> */}

            </div>
            {/* Decorative Elements */}
            <div
              className="absolute -bottom-6 -right-6 w-40 h-40 rounded-3xl -z-10 opacity-20 blur-xl"
              style={{ backgroundColor: '#5E151D' }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
