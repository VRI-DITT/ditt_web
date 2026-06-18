import { motion } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Users,
  ArrowRight,
  Sparkles,
  CalendarDays,
  AlertCircle,
} from "lucide-react";
import { EventCalendarModal } from "../EventCalendarModal";
import { EventRegistrationModal } from "../EventRegistrationModal";
import { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Button } from '../ui/button';
import flyerSimposioImg from '/public/images/flyer-simposio-iii (titulo).webp';

interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  time: string;
  location: string;
  attendees?: string;
  image: string;
  topics?: string[];
  type: "featured" | "upcoming";
  hasLandingPage?: boolean;
  landingPageUrl?: string;
}

const formatDateRange = (startDate: string, endDate: string): string => {
  const start = new Date(startDate + 'T12:00:00');
  const end = new Date(endDate + 'T12:00:00');
  
  const options: Intl.DateTimeFormatOptions = { 
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  };
  
  if (startDate === endDate) {
    return start.toLocaleDateString('es-ES', options);
  }
  
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${start.getDate()} al ${end.getDate()} de ${start.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}`;
  }
  
  return `${start.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })} al ${end.toLocaleDateString('es-ES', options)}`;
};

const getDateForCalendar = (date: string) => {
  const d = new Date(date + 'T12:00:00');
  return {
    day: d.getDate(),
    month: d.toLocaleDateString('es-ES', { month: 'short' }).toUpperCase()
  };
};

export function EventsHorizontal() {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const events: Event[] = [
    {
      "id": "1",
      "title": "III Simposio Internacional",
      "description": "Evento empresarial donde expertos compartirán casos reales de innovación y oportunidades de crecimiento para las empresas.",
      "startDate": "2026-06-01",
      "endDate": "2026-06-01",
      "time": "14:00 - 20:00 hs",
      "location": "Cámara de Comercio e Industria de Arequipa",
      // "attendees": "150+",
      "image": flyerSimposioImg.src,
      "topics": [
        "Tecnología",
        "Inteligencia Artificial",
        "Desarrollo Empresarial",
        "Networking Empresarial",
      ],
      "type": "featured",
      "hasLandingPage": true,
      "landingPageUrl": "https://docs.google.com/forms/d/e/1FAIpQLSfJX4mCbyTkkZm51t277jsRH-C06sZ8TK594r3OtW_8NPoTKw/viewform"
    },
    {
      "id": "1",
      "title": "Semana de Innovación UNSA 2025",
      "description": "Un evento virtual donde expertos internacionales compartirán estrategias para escalar proyectos científicos al mercado, aplicando innovación de manera práctica.",
      "startDate": "2025-11-19",
      "endDate": "2025-11-21",
      "time": "12:45 - 15:00 hs",
      "location": "Virtual",
      "attendees": "150+",
      "image": "/images/semana-poster-cuadrado.jpg",
      "topics": [
        "Innovación",
        "Emprendimiento",
        "Transferencia tecnológica",
        "Escalamiento de proyectos"
      ],
      "type": "featured",
      "hasLandingPage": true,
      "landingPageUrl": "https://ditt.unsa.edu.pe/semana-innovacion"
    },
    {
      "id": "1",
      "title": "Semana de Innovación UNSA 2025",
      "description": "Un evento virtual donde expertos internacionales compartirán estrategias para escalar proyectos científicos al mercado, aplicando innovación de manera práctica.",
      "startDate": "2025-11-19",
      "endDate": "2025-11-21",
      "time": "12:45 - 15:00 hs",
      "location": "Virtual",
      "attendees": "150+",
      "image": "/images/semana-poster-cuadrado.jpg",
      "topics": [
        "Innovación",
        "Emprendimiento",
        "Transferencia tecnológica",
        "Escalamiento de proyectos"
      ],
      "type": "featured",
      "hasLandingPage": true,
      "landingPageUrl": "https://ditt.unsa.edu.pe/semana-innovacion"
    }
  ];

  const featuredEvents = events.filter((e) => e.type === "featured");
  const upcomingEvents = events.filter((e) => e.type === "upcoming");
  
  const handleEventClick = (event: Event) => {
    if (event.hasLandingPage && event.landingPageUrl) {
      if (event.landingPageUrl.startsWith('http://') || event.landingPageUrl.startsWith('https://')) {
        window.open(event.landingPageUrl, '_blank');
      } else {
        window.open(`/${event.landingPageUrl}`, '_blank');
      }
    } else {
      setSelectedEvent(event);
      setIsRegistrationOpen(true);
    }
  };

  const handleCalendarEventClick = (event: Event) => {
    setIsCalendarOpen(false);
    if (!event.hasLandingPage) {
      setSelectedEvent(event);
      setIsRegistrationOpen(true);
    } else if (event.landingPageUrl) {
      window.location.href = `/${event.landingPageUrl}`;
    }
  };

  // Caso: SIN eventos
  if (events.length === 0) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 py-12 sm:py-16 lg:py-0">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 text-center space-y-4 sm:space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CalendarDays className="text-gray-400" size={40} />
            </div>
            <h2 className="text-3xl sm:text-4xl text-gray-900 mb-3 sm:mb-4">
              Próximos <span className="text-[#5E151D]">Eventos</span>
            </h2>
            <div className="bg-blue-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 inline-flex items-start gap-2 sm:gap-3 text-left">
              <AlertCircle className="text-blue-600 flex-shrink-0 mt-0.5 sm:mt-1" size={18} />
              <div>
                <p className="text-sm sm:text-base text-blue-900">
                  Actualmente no hay eventos programados. Estamos trabajando en nuevos eventos increíbles para ti.
                </p>
                <p className="text-xs sm:text-sm text-blue-700 mt-2">
                  Suscríbete a nuestro newsletter para recibir notificaciones.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Caso: SOLO 1 evento
  if (events.length === 1) {
    const event = events[0];
    return (
      <div className="w-full min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 py-12 sm:py-16 lg:py-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-6 sm:mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#5E151D]/10 mb-3 sm:mb-4">
              <Sparkles className="text-[#5E151D]" size={16} />
              <span className="text-sm sm:text-base text-[#5E151D]">Evento Destacado</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900">
              Próximos <span className="text-[#5E151D]">Eventos</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl"
          >
            <div className="grid lg:grid-cols-2">
              {/* Imagen */}
              <div className="relative h-64 sm:h-80 lg:h-auto overflow-hidden">
                <ImageWithFallback
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              {/* Contenido */}
              <div
                className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center"
                style={{ backgroundColor: "#5E151D" }}
              >
                <div className="space-y-4 sm:space-y-5 lg:space-y-6 text-white">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl text-white font-bold">{event.title}</h3>
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                    {event.description}
                  </p>

                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <Calendar className="text-white/80 flex-shrink-0" size={18} />
                      <span className="text-sm sm:text-base">
                        {formatDateRange(event.startDate, event.endDate)} | {event.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <MapPin className="text-white/80 flex-shrink-0" size={18} />
                      <span className="text-sm sm:text-base">{event.location}</span>
                    </div>
                    {event.attendees && (
                      <div className="flex items-center gap-2 sm:gap-3">
                        <Users className="text-white/80 flex-shrink-0" size={18} />
                        <span className="text-sm sm:text-base">{event.attendees} registrados</span>
                      </div>
                    )}
                  </div>

                  {event.topics && event.topics.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {event.topics.map((topic, i) => (
                        <span
                          key={i}
                          className="px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm bg-white/20 text-white"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}

                  <Button
                    size="lg"
                    className="bg-white text-[#5E151D] hover:bg-white/90 group w-full text-sm sm:text-base py-5 sm:py-6"
                    onClick={() => handleEventClick(event)}
                  >
                    {event.hasLandingPage ? "Ver más detalles" : "Registrarse Ahora"}
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <EventRegistrationModal
          isOpen={isRegistrationOpen}
          onClose={() => setIsRegistrationOpen(false)}
          event={selectedEvent}
        />
      </div>
    );
  }

  // Caso: MÚLTIPLES eventos
  return (
    <div className="w-full min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 py-12 sm:py-16 lg:py-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left - Featured Event */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#5E151D]/10">
                <Sparkles className="text-[#5E151D]" size={16} />
                <span className="text-sm sm:text-base text-[#5E151D]">Evento Destacado</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900">
                Próximos <span className="text-[#5E151D]">Eventos</span>
              </h2>
            </div>

            {featuredEvents.length > 0 && (
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl cursor-pointer"
                onClick={() => handleEventClick(featuredEvents[0])}
              >
                <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                  <ImageWithFallback
                    src={featuredEvents[0].image}
                    alt={featuredEvents[0].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                    <h3 className="text-lg sm:text-xl lg:text-2xl text-white font-bold">
                      {featuredEvents[0].title}
                    </h3>
                  </div>
                </div>

                <div
                  className="p-4 sm:p-5 lg:p-6 space-y-3 sm:space-y-4"
                  style={{ backgroundColor: "#5E151D" }}
                >
                  <p className="text-sm sm:text-base text-white/90 line-clamp-2 sm:line-clamp-3">
                    {featuredEvents[0].description}
                  </p>

                  <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                    <div className="flex items-center gap-2 text-white/90">
                      <Calendar size={16} className="text-white flex-shrink-0" />
                      <span className="line-clamp-1">
                        {formatDateRange(featuredEvents[0].startDate, featuredEvents[0].endDate)} | {featuredEvents[0].time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90">
                      <MapPin size={16} className="text-white flex-shrink-0" />
                      <span>{featuredEvents[0].location}</span>
                    </div>
                    {featuredEvents[0].attendees && (
                      <div className="flex items-center gap-2 text-white/90">
                        <Users size={16} className="text-white flex-shrink-0" />
                        <span>{featuredEvents[0].attendees} registrados</span>
                      </div>
                    )}
                  </div>

                  {featuredEvents[0].topics && (
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {featuredEvents[0].topics.map((topic, i) => (
                        <span
                          key={i}
                          className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs bg-white/20 text-white"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}

                  <Button className="w-full bg-white text-[#5E151D] hover:bg-white/90 group text-sm sm:text-base py-4 sm:py-5">
                    {/* {featuredEvents[0].hasLandingPage ? "Ver más detalles" : "Registrarse Ahora"} */}
                    {featuredEvents[0].hasLandingPage ? "Registrarse Ahora" : "Registrarse Ahora"}
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                  </Button>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Right - Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 sm:space-y-6"
          >
            {upcomingEvents.length > 0 ? (
              <>
                <h3 className="text-xl sm:text-2xl text-gray-900">Otros Eventos</h3>

                <div className="space-y-3 sm:space-y-4 max-h-[400px] sm:max-h-[500px] overflow-y-auto pr-2">
                  {upcomingEvents.map((event, index) => {
                    const calDate = getDateForCalendar(event.startDate);
                    return (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        whileHover={{ x: 4 }}
                        className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
                        onClick={() => handleEventClick(event)}
                      >
                        <div className="flex items-start gap-3 sm:gap-4">
                          <div
                            className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-lg sm:rounded-xl flex flex-col items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: "#5E151D" }}
                          >
                            <span className="text-white text-[10px] sm:text-xs">{calDate.month}</span>
                            <span className="text-white text-lg sm:text-xl font-bold">{calDate.day}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900 mb-1.5 sm:mb-2 group-hover:text-[#5E151D] transition-colors line-clamp-2">
                              {event.title}
                            </h4>
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                              <MapPin size={12} className="text-[#5E151D] flex-shrink-0" />
                              <span className="line-clamp-1">{event.location}</span>
                            </div>
                          </div>
                          <ArrowRight
                            className="text-gray-400 group-hover:text-[#5E151D] group-hover:translate-x-1 transition-all flex-shrink-0"
                            size={18}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center shadow-md">
                <CalendarDays className="text-gray-300 mx-auto mb-3 sm:mb-4" size={40} />
                <p className="text-sm sm:text-base text-gray-600">
                  No hay más eventos programados por el momento
                </p>
              </div>
            )}

            <Button
              variant="outline"
              className="w-full border-2 border-[#5E151D] text-[#5E151D] hover:bg-[#5E151D] hover:text-white transition-all text-sm sm:text-base py-4 sm:py-5"
              onClick={() => setIsCalendarOpen(true)}
            >
              <CalendarDays className="mr-2" size={18} />
              Ver calendario completo
            </Button>
          </motion.div>
        </div>
      </div>

      <EventCalendarModal
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        events={events}
        onEventClick={handleCalendarEventClick}
      />
      <EventRegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
        event={selectedEvent}
      />
    </div>
  );
}