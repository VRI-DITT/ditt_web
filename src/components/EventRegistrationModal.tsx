import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Users, Send } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
}

interface EventRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: Event | null;
}

export function EventRegistrationModal({ isOpen, onClose, event }: EventRegistrationModalProps) {
  if (!event) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica de registro
    console.log('Registrando para el evento:', event.id);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">Registrarse al Evento</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Event Info */}
          <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
            <h3 className="text-gray-900">{event.title}</h3>
            <div className="grid sm:grid-cols-2 gap-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-[#5E151D]" />
                <span>{new Date(event.date).toLocaleDateString('es-ES', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-[#5E151D]" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-[#5E151D]" />
                <span>{event.location}</span>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Nombre *</Label>
                <Input id="firstName" required placeholder="Tu nombre" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Apellido *</Label>
                <Input id="lastName" required placeholder="Tu apellido" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input id="email" type="email" required placeholder="tu@email.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input id="phone" type="tel" placeholder="+54 11 1234-5678" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="institution">Institución / Empresa</Label>
              <Input id="institution" placeholder="Nombre de tu institución" />
            </div>

            <div className="flex items-center gap-2 p-4 bg-blue-50 rounded-xl text-sm text-blue-900">
              <Users size={16} className="flex-shrink-0" />
              <span>
                Recibirás un correo de confirmación con los detalles del evento
              </span>
            </div>

            <div className="flex gap-3 pt-4">
              <Button 
                type="submit" 
                className="flex-1"
                style={{ backgroundColor: '#5E151D' }}
              >
                <Send className="mr-2" size={18} />
                Confirmar Registro
              </Button>
              <Button 
                type="button" 
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                Cancelar
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
