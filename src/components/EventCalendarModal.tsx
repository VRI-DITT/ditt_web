import { motion } from 'framer-motion';
import { X, MapPin, Clock, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Badge } from './ui/badge';
import { useState } from 'react';

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  type: 'featured' | 'upcoming';
  hasLandingPage?: boolean;
  landingPageUrl?: string;
}

interface EventCalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  events: Event[];
  onEventClick: (event: Event) => void;
}

export function EventCalendarModal({ isOpen, onClose, events, onEventClick }: EventCalendarModalProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Obtener año y mes actual
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  // Nombres de los meses
  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  // Días de la semana
  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  // Obtener primer día del mes y total de días
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

  // Crear array de días a mostrar
  const calendarDays: (number | null)[] = [];
  
  // Días del mes anterior
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    calendarDays.push(-(daysInPrevMonth - i));
  }
  
  // Días del mes actual
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }
  
  // Días del siguiente mes para completar la grilla
  const remainingDays = 42 - calendarDays.length; // 6 semanas * 7 días
  for (let i = 1; i <= remainingDays; i++) {
    calendarDays.push(-(i + 100)); // Negativo con offset para distinguir
  }

  // Verificar si un día tiene eventos
  const getEventsForDay = (day: number) => {
    if (day < 0) return [];
    
    return events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.getDate() === day &&
             eventDate.getMonth() === currentMonth &&
             eventDate.getFullYear() === currentYear;
    });
  };

  // Navegar meses
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const isToday = (day: number) => {
    if (day < 0) return false;
    const today = new Date();
    return day === today.getDate() &&
           currentMonth === today.getMonth() &&
           currentYear === today.getFullYear();
  };

  const [selectedDayEvents, setSelectedDayEvents] = useState<Event[]>([]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Calendario de Eventos</DialogTitle>
        </DialogHeader>

        <div className="py-4">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl text-gray-900">
              {monthNames[currentMonth]} {currentYear}
            </h3>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={goToToday}
                className="text-[#5E151D] border-[#5E151D]/20 hover:bg-[#5E151D]/5"
              >
                Hoy
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={goToPreviousMonth}
              >
                <ChevronLeft size={20} />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={goToNextMonth}
              >
                <ChevronRight size={20} />
              </Button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Day Names */}
            {dayNames.map((day) => (
              <div
                key={day}
                className="text-center py-3 text-sm text-gray-600"
              >
                {day}
              </div>
            ))}

            {/* Calendar Days */}
            {calendarDays.map((day, index) => {
              const isCurrentMonth = day > 0;
              const dayEvents = isCurrentMonth ? getEventsForDay(day) : [];
              const hasEvents = dayEvents.length > 0;
              const isTodayDay = isToday(day);

              return (
                <motion.div
                  key={index}
                  whileHover={hasEvents ? { scale: 1.05 } : {}}
                  className={`
                    relative aspect-square p-2 rounded-xl border-2 transition-all duration-200
                    ${!isCurrentMonth ? 'bg-gray-50 border-gray-100 opacity-50' : 'bg-white border-gray-200'}
                    ${hasEvents ? 'cursor-pointer hover:border-[#5E151D] hover:shadow-md' : ''}
                    ${isTodayDay ? 'border-[#5E151D] bg-[#5E151D]/5' : ''}
                  `}
                  onClick={() => {
                    if (hasEvents) {
                      setSelectedDayEvents(dayEvents);
                    }
                  }}
                >
                  <div className={`
                    text-sm 
                    ${!isCurrentMonth ? 'text-gray-400' : 'text-gray-900'}
                    ${isTodayDay ? 'font-bold text-[#5E151D]' : ''}
                  `}>
                    {Math.abs(day) > 100 ? Math.abs(day) - 100 : Math.abs(day)}
                  </div>

                  {/* Event Indicators */}
                  {hasEvents && (
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                      {dayEvents.slice(0, 3).map((event, i) => (
                        <div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ 
                            backgroundColor: event.type === 'featured' ? '#5E151D' : '#B2303E' 
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Event Count Badge */}
                  {dayEvents.length > 0 && (
                    <div 
                      className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs text-white"
                      style={{ backgroundColor: '#5E151D' }}
                    >
                      {dayEvents.length}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Event List for Selected Day */}
          {selectedDayEvents.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-lg text-gray-900">
                  Eventos del día {new Date(selectedDayEvents[0].date).getDate()}
                </h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedDayEvents([])}
                >
                  Cerrar
                </Button>
              </div>

              <div className="grid gap-3">
                {selectedDayEvents.map((event) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-gray-50 rounded-2xl p-4 hover:shadow-md transition-all duration-300 cursor-pointer group"
                    onClick={() => onEventClick(event)}
                  >
                    <div className="flex items-start gap-4">
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#5E151D' }}
                      >
                        <span className="text-white text-xl">
                          {new Date(event.date).getDate()}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="text-gray-900 group-hover:text-[#5E151D] transition-colors">
                            {event.title}
                          </h4>
                          {event.type === 'featured' && (
                            <Badge style={{ backgroundColor: '#5E151D' }} className="text-white text-xs">
                              Destacado
                            </Badge>
                          )}
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                          {event.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-2">
                            <Clock size={14} className="text-[#5E151D]" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin size={14} className="text-[#5E151D]" />
                            <span>{event.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex-shrink-0">
                        {event.hasLandingPage ? (
                          <ExternalLink className="text-gray-400 group-hover:text-[#5E151D] transition-colors" size={20} />
                        ) : (
                          <Button 
                            size="sm" 
                            style={{ backgroundColor: '#5E151D' }}
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            Registrarse
                          </Button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Legend */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#5E151D' }} />
                <span>Evento destacado</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#B2303E' }} />
                <span>Evento próximo</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded border-2 border-[#5E151D] bg-[#5E151D]/5" />
                <span>Día actual</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
