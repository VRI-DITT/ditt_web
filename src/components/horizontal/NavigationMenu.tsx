import { motion, AnimatePresence } from 'framer-motion';
import { Home, Briefcase, Calendar, Users, Mail, Menu, X, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import DittLogo from '../logos/DittLogo';

interface NavigationMenuProps {
  currentSection: number;
  onNavigate: (index: number) => void;
}

export function NavigationMenu({ currentSection, onNavigate }: NavigationMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuItems = [
    { icon: Home, label: 'Inicio', index: 0 },
    { icon: Briefcase, label: 'Servicios', index: 1 },
    // { icon: Calendar, label: 'Eventos', index: 2 },
    { icon: Users, label: 'Equipo', index: 2 },
    { icon: Mail, label: 'Contacto', index: 3 },
    { icon: Globe, label: 'Redes', index: 4 },
  ];

  // Detectar scroll para agregar más blur si es necesario
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Navigation Bar - Flotante */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="hidden lg:flex fixed top-8 left-1/2 -translate-x-1/2 z-50 items-center gap-2 bg-white/90 backdrop-blur-md rounded-full px-4 py-3 shadow-lg"
      >
        {/* Navigation Links */}
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentSection === item.index;
          
          return (
            <motion.button
              key={item.index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate(item.index)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                isActive
                  ? 'text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              style={{
                backgroundColor: isActive ? '#5E151D' : 'transparent',
              }}
              title={item.label}
            >
              <Icon size={18} />
              <span className="text-sm font-medium">{item.label}</span>
            </motion.button>
          );
        })}
      </motion.nav>

      {/* Mobile/Tablet: Hamburger Menu Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-8 left-8 z-50 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
        style={{ border: '2px solid #5E151D' }}
      >
        <motion.div
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isOpen ? (
            <X className="text-[#5E151D]" size={24} />
          ) : (
            <Menu className="text-[#5E151D]" size={24} />
          )}
        </motion.div>
      </motion.button>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="lg:hidden fixed left-8 top-24 z-50 bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-4 w-72"
              style={{ border: '2px solid #5E151D' }}
            >
              {/* Logo Section */}
              <div className="px-4 py-3 mb-4 border-b border-gray-200">
                <DittLogo className="h-8 w-auto text-[#5E151D]" />
              </div>

              {/* Menu Items */}
              <nav className="space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentSection === item.index;
                  
                  return (
                    <motion.button
                      key={item.index}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        onNavigate(item.index);
                        setIsOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                        isActive
                          ? 'text-white shadow-md'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                      style={{
                        backgroundColor: isActive ? '#5E151D' : 'transparent',
                      }}
                    >
                      <Icon 
                        size={20} 
                        className={isActive ? 'text-white' : 'text-[#5E151D]'}
                      />
                      <span className={`text-sm ${isActive ? 'font-medium' : ''}`}>
                        {item.label}
                      </span>
                      
                      {isActive && (
                        <motion.div
                          layoutId="mobileActiveIndicator"
                          className="ml-auto w-2 h-2 rounded-full bg-white"
                        />
                      )}
                    </motion.button>
                  );
                })}
              </nav>

              {/* Footer Info */}
              <div className="mt-4 pt-4 border-t border-gray-200 px-4">
                <p className="text-xs text-gray-500 text-center">
                  Desliza horizontalmente para navegar
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Indicators (always visible) */}
      {/* <div className="fixed left-8 top-1/2 -translate-y-1/2 z-30 space-y-3">
        {menuItems.map((item, index) => {
          const isActive = currentSection === item.index;
          
          return (
            <motion.button
              key={index}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onNavigate(item.index)}
              className="block"
              title={item.label}
            >
              <motion.div
                animate={{
                  width: isActive ? 32 : 12,
                  height: 12,
                }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                className="rounded-full"
                style={{
                  backgroundColor: isActive ? '#5E151D' : '#CBD5E1',
                }}
              />
            </motion.button>
          );
        })}
      </div> */}
    </>
  );
}