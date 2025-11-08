import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Twitter, Youtube, Github, Heart } from 'lucide-react';

export function FooterHorizontal() {
  const socialLinks = [
    { 
      icon: Facebook, 
      href: 'https://facebook.com/isftinnovando', 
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
      href: 'https://linkedin.com/company/isftinnovando', 
      label: 'LinkedIn',
      color: '#0A66C2',
    },
    { 
      icon: Youtube, 
      href: 'https://youtube.com/@isftinnovando', 
      label: 'YouTube',
      color: '#FF0000',
    },
    { 
      icon: Github, 
      href: 'https://github.com/isftinnovando', 
      label: 'GitHub',
      color: '#181717',
    },
  ];

  return (
    <div className="w-full h-screen flex items-center justify-center relative overflow-hidden bg-white">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(circle at 2px 2px, #5E151D 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#5E151D] blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.15, 0.1, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#5E151D] blur-3xl"
      />

      <div className="max-w-4xl mx-auto px-8 w-full relative z-10">
        <div className="flex flex-col items-center justify-center text-center space-y-8">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl mb-4"
              style={{ backgroundColor: '#5E151D' }}
            >
              <span className="text-white text-4xl">IF</span>
            </motion.div>
            <h3 className="text-3xl text-gray-900">ISFT Innovando</h3>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl"
          >
            <p className="text-xl text-gray-600 leading-relaxed mb-2">
              Formando profesionales comprometidos con la excelencia técnica y la innovación constante
            </p>
            <p className="text-sm text-gray-500">
              Preparándolos para los desafíos del mundo digital
            </p>
          </motion.div>

          {/* Social Media Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            <p className="text-gray-900">Síguenos en nuestras redes sociales</p>
            <div className="flex items-center gap-4">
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
                    whileHover={{ scale: 1.2, y: -4 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ 
                      duration: 0.3,
                      delay: index * 0.1,
                    }}
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow group"
                    style={{ backgroundColor: social.color }}
                    aria-label={social.label}
                  >
                    <Icon className="text-white" size={24} />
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
            className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"
          />

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="space-y-3"
          >
            <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
              © 2024 ISFT Innovando. Hecho con{' '}
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart size={14} className="text-[#5E151D]" fill="#5E151D" />
              </motion.span>
              {' '}en Argentina
            </p>
            <div className="flex items-center justify-center gap-6 text-xs">
              <a href="#" className="text-gray-500 hover:text-[#5E151D] transition-colors">
                Términos y Condiciones
              </a>
              <span className="text-gray-300">•</span>
              <a href="#" className="text-gray-500 hover:text-[#5E151D] transition-colors">
                Política de Privacidad
              </a>
              <span className="text-gray-300">•</span>
              <a href="#" className="text-gray-500 hover:text-[#5E151D] transition-colors">
                Cookies
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
