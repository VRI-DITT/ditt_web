import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function EventsHorizontal() {
  const featuredEvent = {
    title: 'Workshop Internacional de Inteligencia Artificial',
    description: 'Expertos internacionales compartirán las últimas tendencias en IA y Machine Learning.',
    date: '19 al 21 de Noviembre 2024',
    time: '09:00 - 18:00 hs',
    location: 'Virtual',
    attendees: '150+',
    image: '/images/semana-poster-cuadrado.jpg',
    topics: ['IA Aplicada', 'Machine Learning', 'Deep Learning'],
  };

  const upcomingEvents = [
    { title: 'Charla: Desarrollo Web Moderno', date: '20 Nov', location: 'Sala 201' },
    { title: 'Hackathon de Innovación', date: '25 Nov', location: 'Campus Virtual' },
    { title: 'Seminario: Ciberseguridad', date: '30 Nov', location: 'Auditorio B' },
  ];

  return (
    <section id='eventos' className="w-full h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center h-full py-16">
          {/* Left - Featured Event */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5E151D]/10">
                <Sparkles className="text-[#5E151D]" size={18} />
                <span className="text-[#5E151D]">Evento Destacado</span>
              </div>
              
              <h2 className="text-4xl lg:text-5xl text-gray-900">
                Próximos <span className="text-[#5E151D]">Eventos</span>
              </h2>
            </div>

            {/* Featured Event Card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={featuredEvent.image}
                  alt={featuredEvent.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white mb-2">{featuredEvent.title}</h3>
                </div>
              </div>
              
              <div className="p-6 space-y-4" style={{ backgroundColor: '#5E151D' }}>
                <p className="text-white/90">{featuredEvent.description}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-white/90">
                    <Calendar size={18} className="text-white" />
                    <span>{featuredEvent.date} | {featuredEvent.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <MapPin size={18} className="text-white" />
                    <span>{featuredEvent.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <Users size={18} className="text-white" />
                    <span>{featuredEvent.attendees} registrados</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {featuredEvent.topics.map((topic, i) => (
                    <span key={i} className="px-3 py-1 rounded-full text-sm bg-white/20 text-white">
                      {topic}
                    </span>
                  ))}
                </div>

                <Button className="w-full bg-white text-[#5E151D] hover:bg-white/90 group">
                  Registrarse Ahora
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-2xl text-gray-900">Próximos Eventos</h3>
            
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-start gap-4">
                    <div 
                      className="w-16 h-16 rounded-xl flex flex-col items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: '#5E151D' }}
                    >
                      <span className="text-white text-xs">NOV</span>
                      <span className="text-white text-xl">{event.date.split(' ')[0]}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-gray-900 mb-2 group-hover:text-[#5E151D] transition-colors">
                        {event.title}
                      </h4>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin size={14} className="text-[#5E151D]" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    <ArrowRight className="text-gray-400 group-hover:text-[#5E151D] group-hover:translate-x-1 transition-all" size={20} />
                  </div>
                </motion.div>
              ))}
            </div>

            <Button 
              variant="outline" 
              className="w-full border-2 border-[#5E151D] text-[#5E151D] hover:bg-[#5E151D] hover:text-white transition-all"
            >
              Ver todos los eventos
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
