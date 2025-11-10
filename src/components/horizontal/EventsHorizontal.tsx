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

interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string; // ISO format: "2025-11-19"
  endDate: string;   // ISO format: "2025-11-21"
  time: string;
  location: string;
  attendees?: string;
  image: string;
  topics?: string[];
  type: "featured" | "upcoming";
  hasLandingPage?: boolean;
  landingPageUrl?: string;
}

// Funciones helper para formatear fechas
const formatDateRange = (startDate: string, endDate: string): string => {
  const start = new Date(startDate + 'T12:00:00'); // Agregar hora para evitar problemas de timezone
  const end = new Date(endDate + 'T12:00:00');
  
  const options: Intl.DateTimeFormatOptions = { 
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  };
  
  // Si es el mismo día
  if (startDate === endDate) {
    return start.toLocaleDateString('es-ES', options);
  }
  
  // Si es el mismo mes
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${start.getDate()} al ${end.getDate()} de ${start.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}`;
  }
  
  // Si son meses diferentes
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
  const [isRegistrationOpen, setIsRegistrationOpen] =
    useState(false);
  const [selectedEvent, setSelectedEvent] =
    useState<Event | null>(null);

  // Datos de ejemplo - Puedes modificar esto según tus necesidades
  const events: Event[] = [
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

    // {
    //   id: "2",
    //   title: "Workshop de Desarrollo Web",
    //   description:
    //     "Aprende las últimas técnicas de desarrollo web con React y Next.js de la mano de expertos.",
    //   startDate: "2024-11-20",
    //   endDate: "2024-11-20",
    //   time: "14:00 - 18:00 hs",
    //   location: "Sala de Conferencias 201",
    //   attendees: "80+",
    //   image:
    //     "https://images.unsplash.com/photo-1726220230389-cd363f6a52eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMHdvcmtzaG9wfGVufDF8fHx8MTc2MjM1NjYxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    //   topics: ["React", "Next.js", "Web Development"],
    //   type: "upcoming",
    //   hasLandingPage: false,
    // },
    // {
    //   id: "3",
    //   title: "Hackathon 2024",
    //   description:
    //     "Competencia de 48 horas para desarrollar soluciones innovadoras a problemas reales.",
    //   startDate: "2024-11-25",
    //   endDate: "2024-11-25",
    //   time: "08:00 - 20:00 hs",
    //   location: "Campus Virtual",
    //   attendees: "120+",
    //   image:
    //     "https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwc3R1ZGVudHMlMjBjbGFzc3Jvb218ZW58MXx8fHwxNzYyMzU2NjE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    //   topics: ["Hackathon", "Innovación", "Coding"],
    //   type: "upcoming",
    //   hasLandingPage: false,
    // },
    // Puedes agregar más eventos aquí
  ];

  const featuredEvents = events.filter(
    (e) => e.type === "featured",
  );
  const upcomingEvents = events.filter(
    (e) => e.type === "upcoming",
  );
  
  const handleEventClick = (event: Event) => {
    if (event.hasLandingPage && event.landingPageUrl) {
      // Navegar a landing page en nueva pestaña
      if (event.landingPageUrl.startsWith('http://') || event.landingPageUrl.startsWith('https://')) {
        window.open(event.landingPageUrl, '_blank');
      } else {
        window.open(`/${event.landingPageUrl}`, '_blank');
      }
    } else {
      // Abrir modal de registro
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

  // Renderizar cuando NO hay eventos
  if (events.length === 0) {
    return (
      <div className="w-full h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-3xl mx-auto px-8 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
              <CalendarDays
                className="text-gray-400"
                size={48}
              />
            </div>
            <h2 className="text-4xl text-gray-900 mb-4">
              Próximos{" "}
              <span className="text-[#5E151D]">Eventos</span>
            </h2>
            <div className="bg-blue-50 rounded-2xl p-6 inline-flex items-start gap-3 text-left">
              <AlertCircle
                className="text-blue-600 flex-shrink-0 mt-1"
                size={20}
              />
              <div>
                <p className="text-blue-900">
                  Actualmente no hay eventos programados.
                  Estamos trabajando en nuevos eventos
                  increíbles para ti.
                </p>
                <p className="text-blue-700 text-sm mt-2">
                  Suscríbete a nuestro newsletter para recibir
                  notificaciones.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Renderizar cuando hay SOLO 1 evento
  if (events.length === 1) {
    const event = events[0];
    return (
      <div className="w-full h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-6xl mx-auto px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5E151D]/10 mb-4">
              <Sparkles className="text-[#5E151D]" size={18} />
              <span className="text-[#5E151D]">
                Evento Destacado
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl text-gray-900">
              Próximos{" "}
              <span className="text-[#5E151D]">Eventos</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative h-96 lg:h-auto overflow-hidden">
                <ImageWithFallback
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <div
                className="p-8 lg:p-12 flex flex-col justify-center"
                style={{ backgroundColor: "#5E151D" }}
              >
                <div className="space-y-6 text-white">
                  <h3 className="text-white">{event.title}</h3>
                  <p className="text-white/90">
                    {event.description}
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Calendar
                        className="text-white/80"
                        size={20}
                      />
                      <span>
                        {formatDateRange(event.startDate, event.endDate)} | {event.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin
                        className="text-white/80"
                        size={20}
                      />
                      <span>{event.location}</span>
                    </div>
                    {event.attendees && (
                      <div className="flex items-center gap-3">
                        <Users
                          className="text-white/80"
                          size={20}
                        />
                        <span>
                          {event.attendees} registrados
                        </span>
                      </div>
                    )}
                  </div>

                  {event.topics && event.topics.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {event.topics.map((topic, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full text-sm bg-white/20 text-white"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}

                  <Button
                    size="lg"
                    className="bg-white text-[#5E151D] hover:bg-white/90 group w-full"
                    onClick={() => handleEventClick(event)}
                  >
                    {event.hasLandingPage
                      ? "Ver más detalles"
                      : "Registrarse Ahora"}
                    <ArrowRight
                      className="ml-2 group-hover:translate-x-1 transition-transform"
                      size={20}
                    />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Modals */}
        <EventRegistrationModal
          isOpen={isRegistrationOpen}
          onClose={() => setIsRegistrationOpen(false)}
          event={selectedEvent}
        />
      </div>
    );
  }

  // Renderizar cuando hay MÚLTIPLES eventos
  return (
    <div className="w-full h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center h-full py-16">
          {/* Left - Featured Event(s) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5E151D]/10">
                <Sparkles
                  className="text-[#5E151D]"
                  size={18}
                />
                <span className="text-[#5E151D]">
                  Evento Destacado
                </span>
              </div>

              <h2 className="text-4xl lg:text-5xl text-gray-900">
                Próximos{" "}
                <span className="text-[#5E151D]">Eventos</span>
              </h2>
            </div>

            {featuredEvents.length > 0 && (
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white rounded-3xl overflow-hidden shadow-2xl cursor-pointer"
                onClick={() =>
                  handleEventClick(featuredEvents[0])
                }
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={featuredEvents[0].image}
                    alt={featuredEvents[0].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white mb-2">
                      {featuredEvents[0].title}
                    </h3>
                  </div>
                </div>

                <div
                  className="p-6 space-y-4"
                  style={{ backgroundColor: "#5E151D" }}
                >
                  <p className="text-white/90">
                    {featuredEvents[0].description}
                  </p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-white/90">
                      <Calendar
                        size={18}
                        className="text-white"
                      />
                      <span>
                        {formatDateRange(featuredEvents[0].startDate, featuredEvents[0].endDate)} | {featuredEvents[0].time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90">
                      <MapPin
                        size={18}
                        className="text-white"
                      />
                      <span>{featuredEvents[0].location}</span>
                    </div>
                    {featuredEvents[0].attendees && (
                      <div className="flex items-center gap-2 text-white/90">
                        <Users
                          size={18}
                          className="text-white"
                        />
                        <span>
                          {featuredEvents[0].attendees}{" "}
                          registrados
                        </span>
                      </div>
                    )}
                  </div>

                  {featuredEvents[0].topics && (
                    <div className="flex flex-wrap gap-2">
                      {featuredEvents[0].topics.map(
                        (topic, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full text-sm bg-white/20 text-white"
                          >
                            {topic}
                          </span>
                        ),
                      )}
                    </div>
                  )}

                  <Button className="w-full bg-white text-[#5E151D] hover:bg-white/90 group">
                    {featuredEvents[0].hasLandingPage
                      ? "Ver más detalles"
                      : "Registrarse Ahora"}
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Right - Upcoming Events List */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {upcomingEvents.length > 0 ? (
              <>
                <h3 className="text-2xl text-gray-900">
                  Otros Eventos
                </h3>

                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                  {upcomingEvents.map((event, index) => {
                    const calDate = getDateForCalendar(event.startDate);
                    return (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: index * 0.1,
                        }}
                        whileHover={{ x: 4 }}
                        className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
                        onClick={() => handleEventClick(event)}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className="w-16 h-16 rounded-xl flex flex-col items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: "#5E151D" }}
                          >
                            <span className="text-white text-xs">
                              {calDate.month}
                            </span>
                            <span className="text-white text-xl">
                              {calDate.day}
                            </span>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-gray-900 mb-2 group-hover:text-[#5E151D] transition-colors">
                              {event.title}
                            </h4>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <MapPin
                                size={14}
                                className="text-[#5E151D]"
                              />
                              <span>{event.location}</span>
                            </div>
                          </div>
                          <ArrowRight
                            className="text-gray-400 group-hover:text-[#5E151D] group-hover:translate-x-1 transition-all"
                            size={20}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="bg-white rounded-2xl p-8 text-center shadow-md">
                <CalendarDays
                  className="text-gray-300 mx-auto mb-4"
                  size={48}
                />
                <p className="text-gray-600">
                  No hay más eventos programados por el momento
                </p>
              </div>
            )}

            <Button
              variant="outline"
              className="w-full border-2 border-[#5E151D] text-[#5E151D] hover:bg-[#5E151D] hover:text-white transition-all"
              onClick={() => setIsCalendarOpen(true)}
            >
              <CalendarDays className="mr-2" size={20} />
              Ver calendario completo
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Modals */}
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