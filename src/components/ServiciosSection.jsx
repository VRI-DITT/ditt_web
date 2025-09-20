import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Componente Lottie con manejo de SSR seguro
const SafeLottie = ({ src, className }) => {
  const [LottieComponent, setLottieComponent] = useState(null);

  useEffect(() => {
    // Importación dinámica solo en el cliente
    import('@lottiefiles/react-lottie-player').then((module) => {
      setLottieComponent(() => module.default);
    }).catch(() => {
      // Si falla, mantener null (usará fallback)
      console.warn('Lottie no pudo cargarse, usando fallback SVG');
    });
  }, []);

  if (!LottieComponent) {
    // Fallback elegante mientras carga o si falla
    return (
      <div className="w-8 h-8 bg-white/20 rounded-full animate-pulse flex items-center justify-center">
        <div className="w-4 h-4 bg-white/40 rounded-full animate-ping"></div>
      </div>
    );
  }

  return (
    <LottieComponent
      src={src}
      autoplay
      loop
      style={{ width: 32, height: 32 }}
      className={className}
    />
  );
};

// Componente principal de servicios
const ServiciosSection = () => {
  const [expandedCard, setExpandedCard] = useState(null);
  const [isClient, setIsClient] = useState(false);

  // Detectar si estamos en el cliente
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Datos de los servicios
  const servicios = [
    {
      id: 'laboratorio',
      title: 'Laboratorio de Innovación',
      subtitle: 'Inteligencia competitiva y desarrollo',
      metric: { value: '20+', label: 'proyectos activos' },
      description: 'Espacio de experimentación y desarrollo tecnológico con clubes de innovación, mentorías, capacitaciones y vinculación con incubadoras y redes especializadas.',
      status: 'Equipos disponibles',
      statusColor: 'green',
      gradient: 'from-blue-400 to-purple-600',
      lottieUrl: 'https://lottie.host/4d5e7b8c-8f4a-4c6b-9e2d-1a2b3c4d5e6f/abcdefgh.json', // URL de ejemplo
      images: [
        'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=300&q=80',
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=300&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
        'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=300&q=80'
      ],
      href: '/laboratorio-innovacion'
    },
    {
      id: 'propiedad',
      title: 'Registro de Propiedad Intelectual',
      subtitle: 'Protección integral de innovaciones',
      metric: { value: '50+', label: 'patentes registradas' },
      description: 'Asesoramiento completo para el registro y protección de patentes, modelos de utilidad, diseños industriales y derechos de autor. Garantizamos la protección efectiva de tus desarrollos tecnológicos.',
      status: 'Activo desde 2018',
      statusColor: 'blue',
      gradient: 'from-green-400 to-blue-600',
      lottieUrl: 'https://lottie.host/5e6f8c9d-9f5b-5d7c-af3e-2b3c4d5e6f7g/ijklmnop.json', // URL de ejemplo
      images: [
        'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=300&q=80',
        'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=300&q=80',
        'https://images.unsplash.com/photo-1436450412740-6b988f486c6b?auto=format&fit=crop&w=300&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
      ],
      href: '/propiedad-intelectual'
    },
    {
      id: 'plataformas',
      title: 'Plataformas Digitales',
      subtitle: 'Sistemas de gestión e innovación',
      metric: { value: '4', label: 'plataformas activas' },
      description: 'Ecosistema digital completo para la gestión de investigación, innovación y transferencia tecnológica.',
      status: 'Acceso 24/7 disponible',
      statusColor: 'purple',
      gradient: 'from-purple-400 to-pink-600',
      lottieUrl: 'https://lottie.host/6f7g9d0e-af6c-6e8d-bf4f-3c4d5e6f7g8h/qrstuvwx.json', // URL de ejemplo
      platforms: [
        { name: 'SIRI UNSA', description: 'Registro académico', icon: '👥', color: 'blue' },
        { name: 'CRIS UNSA', description: 'Gestión científica', icon: '🗄️', color: 'green' },
        { name: 'Catálogo I+D+i', description: 'Proyectos activos', icon: '📈', color: 'purple' },
        { name: 'InnoLab', description: 'Experimentación', icon: '🌐', color: 'orange' }
      ],
      href: '/plataformas-digitales'
    }
  ];

  // Variantes de animación para las cards
  const cardVariants = {
    initial: { 
      opacity: 0, 
      y: 50,
      scale: 0.95
    },
    animate: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1]
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      rotateX: 2,
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1]
      }
    },
    expanded: {
      scale: 1.05,
      zIndex: 10,
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  // Variantes para el contenido expandible
  const expandedContentVariants = {
    collapsed: { 
      opacity: 0, 
      height: 0,
      transition: { 
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1]
      }
    },
    expanded: { 
      opacity: 1, 
      height: 'auto',
      transition: { 
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1],
        delay: 0.1
      }
    }
  };

  // Variantes para las imágenes
  const imageVariants = {
    hover: {
      scale: 1.1,
      rotateZ: 2,
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  // Variantes para el stagger de las cards
  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <section id="servicios" className="py-20 bg-secondary relative overflow-hidden">
      {/* Efectos de fondo animados */}
      <motion.div 
        className="absolute inset-0 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <motion.div 
          className="absolute w-full h-full"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(94, 21, 29, 0.03) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.03) 0%, transparent 50%)',
              'radial-gradient(circle at 40% 80%, rgba(147, 51, 234, 0.03) 0%, transparent 50%)',
            ]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
      </motion.div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header animado */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6 leading-tight"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Servicios Especializados
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Ofrecemos servicios integrales de innovación y transferencia
            tecnológica para investigadores, empresas y emprendedores.
          </motion.p>
        </motion.div>

        {/* Cards de servicios */}
        <motion.div 
          className="grid lg:grid-cols-3 gap-8 mb-20"
          variants={containerVariants}
          initial="initial"
          animate="animate"
        >
          {servicios.map((servicio, index) => (
            <ServiceCard
              key={servicio.id}
              servicio={servicio}
              isExpanded={expandedCard === servicio.id}
              onToggleExpand={() => setExpandedCard(
                expandedCard === servicio.id ? null : servicio.id
              )}
              variants={cardVariants}
              expandedContentVariants={expandedContentVariants}
              imageVariants={imageVariants}
              index={index}
              isClient={isClient} 
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Componente de card individual
const ServiceCard = ({ 
  servicio, 
  isExpanded, 
  onToggleExpand, 
  variants, 
  expandedContentVariants, 
  imageVariants,
  index,
  isClient 
}) => {
  return (
    <motion.div
      className="service-card-container"
      variants={variants}
      whileHover="hover"
      animate={isExpanded ? "expanded" : "animate"}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="service-card glassmorphism cursor-pointer"
        onClick={onToggleExpand}
        layout
      >
        <div className="service-card-content p-8">
          {/* Ícono animado con Lottie */}
          <motion.div 
            className="icon-container mb-6 flex justify-center"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className={`animated-icon w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-br ${servicio.gradient}`}
              animate={{ rotate: isExpanded ? 360 : 0 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              {/* Ícono con Lottie seguro para SSR */}
              {isClient ? (
                // Opción 1: Usar Lottie real (descomenta cuando tengas las URLs)
                // <SafeLottie src={servicio.lottieUrl} />
                
                // Opción 2: SVG animado premium (actualmente activo)
                <motion.svg 
                className="w-8 h-8 text-white" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                animate={{ 
                  rotate: [0, 10, 0],
                  scale: [1, 1.1, 1] 
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                {index === 0 && (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                )}
                {index === 1 && (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                )}
                {index === 2 && (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
                )}
              </motion.svg>
              ) : (
                // Placeholder durante SSR
                <div className="w-8 h-8 bg-white/30 rounded-full animate-pulse flex items-center justify-center">
                  <div className="w-4 h-4 bg-white/60 rounded-full"></div>
                </div>
              )}
            </motion.div>
          </motion.div>

          <motion.h3 
            className="text-2xl font-bold text-card-foreground mb-2"
            layoutId={`title-${servicio.id}`}
          >
            {servicio.title}
          </motion.h3>
          
          <motion.p 
            className="text-muted-foreground mb-4"
            layoutId={`subtitle-${servicio.id}`}
          >
            {servicio.subtitle}
          </motion.p>
          
          {/* Métrica destacada */}
          <motion.div 
            className="metric-badge mb-6"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <motion.span 
              className="text-2xl font-bold text-primary block"
              animate={{ 
                scale: isExpanded ? [1, 1.1, 1] : 1 
              }}
              transition={{ 
                duration: 0.5,
                repeat: isExpanded ? Infinity : 0,
                repeatDelay: 2
              }}
            >
              {servicio.metric.value}
            </motion.span>
            <span className="text-sm text-muted-foreground">
              {servicio.metric.label}
            </span>
          </motion.div>

          {/* Contenido expandible */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                className="expanded-content"
                variants={expandedContentVariants}
                initial="collapsed"
                animate="expanded"
                exit="collapsed"
                layout
              >
                <motion.p 
                  className="text-muted-foreground mb-6 leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {servicio.description}
                </motion.p>
                
                {/* Contenido específico por tipo */}
                {servicio.images ? (
                  // Grid de imágenes para laboratorio y propiedad
                  <motion.div 
                    className="images-grid mb-6"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="grid grid-cols-2 gap-2">
                      {servicio.images.map((image, idx) => (
                        <motion.div
                          key={idx}
                          className="image-wrapper overflow-hidden rounded-lg relative"
                          variants={imageVariants}
                          whileHover="hover"
                        >
                          <img 
                            src={image} 
                            alt={`${servicio.title} ${idx + 1}`}
                            className="w-full h-20 object-cover"
                          />
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20"
                            initial={{ opacity: 0 }}
                            whileHover={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  // Grid de plataformas
                  <motion.div 
                    className="platforms-grid mb-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="grid grid-cols-2 gap-3">
                      {servicio.platforms.map((platform, idx) => (
                        <motion.div
                          key={idx}
                          className="platform-mini-card bg-white/5 border border-white/10 rounded-lg p-3 text-center backdrop-blur-sm"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 + idx * 0.1 }}
                          whileHover={{ 
                            scale: 1.05, 
                            backgroundColor: 'rgba(255, 255, 255, 0.1)' 
                          }}
                        >
                          <div className="text-2xl mb-1">{platform.icon}</div>
                          <h5 className="text-sm font-semibold text-card-foreground">
                            {platform.name}
                          </h5>
                          <p className="text-xs text-muted-foreground">
                            {platform.description}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                <motion.div 
                  className="flex items-center gap-2 text-sm text-muted-foreground mb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.span 
                    className={`w-2 h-2 rounded-full bg-${servicio.statusColor}-400`}
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 1, 0.7] 
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                  />
                  {servicio.status}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Botón CTA */}
          <motion.button
            className="cta-button mt-auto"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(94, 21, 29, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              window.location.href = servicio.href;
            }}
            layout
          >
            <span>{servicio.id === 'plataformas' ? 'Ver plataformas' : 'Conocer más'}</span>
            <motion.svg 
              className="w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              animate={{ x: isExpanded ? 5 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </motion.svg>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ServiciosSection;

// Estilos CSS (agregar a tu archivo global CSS o styled-components)
const styles = `
  .service-card-container {
    perspective: 1000px;
  }

  .service-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 1rem;
    min-height: 400px;
    position: relative;
    overflow: hidden;
  }

  .glassmorphism {
    box-shadow: 
      0 8px 32px rgba(0, 0, 0, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.2);
  }

  .service-card-content {
    height: 100%;
    display: flex;
    flex-direction: column;
    position: relative;
    z-index: 2;
  }

  .metric-badge {
    background: rgba(94, 21, 29, 0.1);
    border: 1px solid rgba(94, 21, 29, 0.2);
    border-radius: 0.75rem;
    padding: 1rem;
    text-align: center;
    backdrop-filter: blur(5px);
  }

  .cta-button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    background: linear-gradient(135deg, #5E151D, #7c1d27);
    color: white;
    border: none;
    border-radius: 0.5rem;
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }

  .cta-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }

  .cta-button:hover::before {
    left: 100%;
  }

  @media (max-width: 768px) {
    .service-card {
      min-height: 300px;
    }
    
    .images-grid {
      display: none;
    }
  }
`;