import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Newspaper } from 'lucide-react';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function NewsHorizontal() {
  const news = [
    {
      title: 'Nueva carrera de IA y Machine Learning',
      excerpt: 'Lanzamos nuestra nueva tecnicatura en IA, diseñada para formar profesionales en tecnologías del futuro.',
      date: '15 Oct 2024',
      readTime: '5 min',
      image: 'https://images.unsplash.com/photo-1726220230389-cd363f6a52eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMHdvcmtzaG9wfGVufDF8fHx8MTc2MjM1NjYxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      featured: true,
    },
    {
      title: 'Convenio con empresas tech líderes',
      excerpt: 'Nuevas oportunidades de prácticas profesionales para nuestros estudiantes.',
      date: '12 Oct 2024',
      readTime: '3 min',
      image: 'https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjB0ZWFtfGVufDF8fHx8MTc2MjMzOTk2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Hackathon Anual 2024',
      excerpt: 'Premiamos a los mejores proyectos de innovación tecnológica desarrollados por estudiantes.',
      date: '08 Oct 2024',
      readTime: '4 min',
      image: 'https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwc3R1ZGVudHMlMjBjbGFzc3Jvb218ZW58MXx8fHwxNzYyMzU2NjE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  return (
    <section id='noticias' className="w-full h-screen flex items-center justify-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #5E151D 0%, #8B1E2A 100%)' }}>
      <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
        <div className="flex flex-col h-full justify-center py-16">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-4">
              <Newspaper className="text-white" size={20} />
              <span className="text-white">Últimas Actualizaciones</span>
            </div>
            <h2 className="text-4xl lg:text-5xl text-white mb-4">
              Noticias y <span className="text-white/90">Actualidad</span>
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Mantente informado sobre las últimas novedades de nuestra institución
            </p>
          </motion.div>

          {/* News Grid - Horizontal */}
          <div className="grid lg:grid-cols-3 gap-6">
            {news.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {item.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-white text-sm" style={{ backgroundColor: '#5E151D' }}>
                        Destacado
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{item.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{item.readTime}</span>
                    </div>
                  </div>
                  <h3 className="text-gray-900 mb-2 group-hover:text-[#5E151D] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {item.excerpt}
                  </p>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-[#5E151D] hover:bg-[#5E151D]/5 group/btn p-0"
                  >
                    Leer más
                    <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={16} />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
