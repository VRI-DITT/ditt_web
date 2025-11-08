import { motion } from 'framer-motion';
import { Construction, Home, ArrowLeft, Clock, Wrench } from 'lucide-react';
import { Button } from './ui/button'; // Ajusta la ruta de importación si es necesario

// Define el componente como una función de React
export default function UnderConstruction({ pageName = 'Esta página' }) {

  // NOTA: El manejo de clic se deja vacío o se elimina para ser controlado por el script de la página Astro
  const handleNavigation = () => {
    // Esto se dejará vacío porque la página odap.astro manejará el evento a nivel global.
    // Si quieres que el botón "Volver Atrás" navegue hacia atrás en el historial: window.history.back();
    // Si quieres que vaya a la raíz: window.location.href = '/';
  };

  return (
    <div className="w-full h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white">
      {/* Animated Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-20 right-20 w-96 h-96 rounded-full bg-[#5E151D]/10 blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-[#5E151D]/10 blur-3xl"
      />

      <div className="max-w-4xl mx-auto px-8 w-full relative z-10">
        <div className="text-center space-y-8">
          {/* Animated Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full"
                style={{ 
                  background: 'conic-gradient(from 0deg, #5E151D, #8B1E2A, #B2303E, #5E151D)',
                  filter: 'blur(20px)',
                  opacity: 0.3,
                }}
              />
              <div 
                className="relative w-32 h-32 rounded-3xl flex items-center justify-center shadow-2xl"
                style={{ backgroundColor: '#5E151D' }}
              >
                <Construction className="text-white" size={64} />
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            <h1 className="text-5xl lg:text-6xl text-gray-900">
              Página en <span className="text-[#5E151D]">Construcción</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {pageName} está siendo desarrollada para brindarte la mejor experiencia. 
              ¡Pronto estará disponible!
            </p>
          </motion.div>

          {/* Features Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
          >
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: '#5E151D' }}>
                <Clock className="text-white" size={24} />
              </div>
              <h3 className="text-gray-900 mb-2">Próximamente</h3>
              <p className="text-sm text-gray-600">
                Trabajando en nuevas funcionalidades
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: '#5E151D' }}>
                <Wrench className="text-white" size={24} />
              </div>
              <h3 className="text-gray-900 mb-2">En Desarrollo</h3>
              <p className="text-sm text-gray-600">
                Optimizando cada detalle
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: '#5E151D' }}>
                <Construction className="text-white" size={24} />
              </div>
              <h3 className="text-gray-900 mb-2">Innovación</h3>
              <p className="text-sm text-gray-600">
                Creando experiencias únicas
              </p>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap gap-4 justify-center pt-4"
          >
            {/* Se elimina el onClick. El script de odap.astro lo maneja */}
            <Button 
              size="lg" 
              style={{ backgroundColor: '#5E151D' }}
              className="hover:opacity-90 group"
              // Agregamos un tipo de botón si queremos diferenciar el comportamiento en el script de odap.astro
              data-action="back" 
            >
              <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} />
              Volver Atrás
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-[#5E151D] text-[#5E151D] hover:bg-[#5E151D]/5"
              data-action="home"
            >
              <Home className="mr-2" size={20} />
              Ir al Inicio
            </Button>
          </motion.div>

          {/* Progress Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="pt-8"
          >
            <p className="text-sm text-gray-500 mb-3">Progreso del desarrollo</p>
            <div className="w-full max-w-md mx-auto h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '65%' }}
                transition={{ duration: 1.5, delay: 1, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ backgroundColor: '#5E151D' }}
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">65% completado</p>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-32 left-32 w-16 h-16 rounded-2xl opacity-20"
        style={{ backgroundColor: '#5E151D' }}
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-32 right-32 w-20 h-20 rounded-full opacity-20"
        style={{ backgroundColor: '#5E151D' }}
      />
    </div>
  );
}