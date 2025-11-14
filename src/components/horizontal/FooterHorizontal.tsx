import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Twitter, Youtube, Github } from 'lucide-react';
import DittLogo from "../logos/DittLogo";

export function FooterHorizontal() {
  const socialLinks = [
    { 
      icon: Facebook, 
      href: 'https://www.facebook.com/DITTUNSA', 
      label: 'Facebook',
      color: '#1877F2',
    },
    { 
      icon: Instagram, 
      href: 'https://instagram.com/isftinnovando', 
      label: 'Instagram',
      color: '#E4405F',
    },
    { 
      icon: Twitter, 
      href: 'https://twitter.com/isftinnovando', 
      label: 'Twitter',
      color: '#1DA1F2',
    },
    { 
      icon: Linkedin, 
      href: 'https://www.linkedin.com/in/eduardo-hugo-cutipa-castillo/', 
      label: 'LinkedIn',
      color: '#0A66C2',
    },
    { 
      icon: Youtube, 
      href: 'https://www.youtube.com/@DITTUNSA/streams', 
      label: 'YouTube',
      color: '#FF0000',
    },
    { 
      icon: Github, 
      href: 'https://github.com/EduardoKstillo', 
      label: 'GitHub',
      color: '#181717',
    },
  ];

  return (
    <div 
      className="w-full min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 sm:py-16 lg:py-0"
      style={{ background: 'linear-gradient(135deg, #5E151D 0%, #8B1E2A 100%)' }}
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Decorative Elements - Animados solo en desktop */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="hidden lg:block absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-white/10 blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.2, 0.1, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="hidden lg:block absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-white/10 blur-3xl"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        <div className="flex flex-col items-center justify-center text-center space-y-6 sm:space-y-8">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-4 sm:mb-6 lg:mb-8"
          >
            <DittLogo className="h-12 sm:h-14 lg:h-16 w-auto text-white" />
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl space-y-2 sm:space-y-3"
          >
            <p className="text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed px-4">
              Impulsando la innovación y la transferencia de tecnología hacia el futuro
            </p>
            <p className="text-xs sm:text-sm text-white/70 px-4 leading-relaxed">
              Conectamos el talento y el conocimiento con las necesidades del mercado para crear un futuro más sostenible y digitalizado.
            </p>
          </motion.div>

          {/* Social Media Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-3 sm:space-y-4"
          >
            <p className="text-white font-medium text-sm sm:text-base">
              Síguenos en nuestras redes sociales
            </p>
            
            {/* Grid de íconos sociales - 3 columnas en mobile, 6 en desktop */}
            <div className="grid grid-cols-3 sm:flex sm:flex-wrap sm:justify-center gap-3 sm:gap-4 max-w-md mx-auto">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.15, y: -4 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ 
                      duration: 0.3,
                      delay: index * 0.1,
                    }}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg hover:shadow-2xl transition-shadow group backdrop-blur-sm"
                    style={{ backgroundColor: social.color }}
                    aria-label={social.label}
                  >
                    <Icon className="text-white" size={20} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-full max-w-xs sm:max-w-md h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="space-y-2 sm:space-y-3"
          >
            <p className="text-xs sm:text-sm text-white/70 flex items-center justify-center gap-2 px-4">
              © 2025 Eduardo Castillo.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}