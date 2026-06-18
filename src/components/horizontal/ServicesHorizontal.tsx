import { motion } from 'framer-motion';
import { Users, Database, TrendingUp, Globe, ArrowRight, FlaskConical, FileCheck } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';

export function ServicesHorizontal() {
  const mainServices = [
    {
      icon: FlaskConical,
      title: 'Laboratorio de Innovación',
      description: 'Un espacio para experimentar, crear prototipos y desarrollar soluciones innovadoras.',
      link: '/laboratorio-innovacion',
    },
    {
      icon: FileCheck,
      title: 'Propiedad Intelectual',
      description: 'Asesoría para proteger y gestionar las creaciones y desarrollos de nuestra comunidad.',
      link: '/odap',
    },
  ];

  const platforms = [
    {
      icon: TrendingUp,
      title: 'Catálogo I+D+i',
      description: 'Proyectos de investigación y tecnologías con potencial comercial',
      action: 'Explorar',
      color: '#5E151D',
      link: 'https://ditt.unsa.edu.pe/portafolio'
    },
    {
      icon: Users,
      title: 'SIRI UNSA',
      description: 'Registro de actividades académicas y producción científica',
      action: 'Acceder',
      color: '#7A1E28',
      link: 'https://siri.unsa.edu.pe/SRIUnsa-web/index.php?class=LoginForm'
    },
    {
      icon: Database,
      title: 'CRIS UNSA',
      description: 'Gestión y visibilidad de producción científica institucional',
      action: 'Acceder',
      color: '#962733',
      link: 'https://cris.unsa.edu.pe'
    },    
    {
      icon: Globe,
      title: 'InnoLab',
      description: 'Experimentación con IoT, dispositivos móviles y metaverso',
      action: 'Explorar',
      color: '#B2303E',
      link: 'https://ditt.unsa.edu.pe/innlab'
    },
  ];

  return (
    <section id='servicios' className="w-full min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 sm:py-16 lg:py-0">
      {/* Decorative Background - Solo en desktop */}
      <div className="hidden lg:block absolute top-20 right-20 w-96 h-96 rounded-full bg-[#5E151D]/5 blur-3xl" />
      <div className="hidden lg:block absolute bottom-20 left-20 w-96 h-96 rounded-full bg-[#5E151D]/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        <div className="flex flex-col justify-center space-y-6 sm:space-y-8 lg:space-y-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-3 sm:mb-4">
              Servicios <span className="text-[#5E151D]">Especializados</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-3xl mx-auto px-4">
              Ofrecemos servicios integrales de innovación y transferencia tecnológica para investigadores, empresas y emprendedores.
            </p>
          </motion.div>

          {/* Main Services - Two Large Cards */}
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
            {mainServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <Card className="border-none shadow-lg hover:shadow-2xl transition-all duration-300 h-full group cursor-pointer">
                    <CardContent className="p-4 sm:p-5 lg:p-6">
                      <div className="flex items-start gap-3 sm:gap-4">
                        <div 
                          className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                          style={{ backgroundColor: '#5E151D' }}
                        >
                          <Icon className="text-white" size={24} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base sm:text-lg lg:text-xl text-gray-900 mb-1.5 sm:mb-2 group-hover:text-[#5E151D] transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 line-clamp-2">
                            {service.description}
                          </p>
                          <Button 
                            variant="ghost" 
                            className="text-[#5E151D] hover:bg-[#5E151D]/5 p-0 h-auto text-xs sm:text-sm group/btn"
                            onClick={() => window.location.href = service.link}
                          >
                            Conocer más
                            <ArrowRight className="ml-1.5 group-hover/btn:translate-x-1 transition-transform" size={14} />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Platforms Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4 sm:space-y-5 lg:space-y-6"
          >
            {/* Platforms Header */}
            <div className="text-center">
              <div 
                className="inline-block px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 lg:py-3 rounded-xl sm:rounded-2xl mb-2 sm:mb-3"
                style={{ backgroundColor: '#5E151D' }}
              >
                <h3 className="text-white text-sm sm:text-base lg:text-lg font-semibold">Plataformas Digitales</h3>
              </div>
              <p className="text-xs sm:text-sm lg:text-base text-gray-600 px-4">
                Sistemas desarrollados para la gestión de investigación e innovación
              </p>
            </div>

            {/* Platforms Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {platforms.map((platform, index) => {
                const Icon = platform.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ y: -6, scale: 1.03 }}
                    className="group"
                  >
                    <Card className="border-none shadow-md hover:shadow-xl transition-all duration-300 h-full">
                      <CardContent className="p-3 sm:p-4 lg:p-5 flex flex-col items-center text-center space-y-2 sm:space-y-3">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                          className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center"
                          style={{ backgroundColor: platform.color }}
                        >
                          <Icon className="text-white" size={24} />
                        </motion.div>
                        
                        <div className="space-y-1 sm:space-y-2 w-full">
                          <h4 className="text-xs sm:text-sm lg:text-base font-semibold text-gray-900 group-hover:text-[#5E151D] transition-colors line-clamp-1">
                            {platform.title}
                          </h4>
                          <p className="text-[10px] sm:text-xs text-gray-600 line-clamp-2 leading-tight">
                            {platform.description}
                          </p>
                        </div>

                        <Button 
                          size="sm"
                          variant="outline"
                          className="w-full border-[#5E151D]/20 text-[#5E151D] hover:bg-[#5E151D] hover:text-white transition-all group/btn text-xs py-1.5 sm:py-2 h-auto"
                          onClick={() => window.open(platform.link, '_blank')}
                        >
                          {platform.action}
                          <ArrowRight className="ml-1 group-hover/btn:translate-x-1 transition-transform" size={12} />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}