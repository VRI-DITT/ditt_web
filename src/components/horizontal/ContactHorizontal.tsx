import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, MessageCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';

export function ContactHorizontal() {
  const contactInfo = [
    { icon: Phone, title: 'Teléfono', value: '+54 11 1234-5678' },
    { icon: Mail, title: 'Email', value: 'info@isftinnovando.edu.ar' },
    { icon: MapPin, title: 'Dirección', value: 'Av. Tecnología 1234, CABA' },
  ];

  return (
    <section id="contacto" className="w-full h-screen flex items-center justify-center relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center h-full py-16">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5E151D]/10">
                <MessageCircle className="text-[#5E151D]" size={18} />
                <span className="text-[#5E151D]">Estamos aquí para ayudarte</span>
              </div>
              
              <h2 className="text-4xl lg:text-5xl text-gray-900">
                Conversemos sobre tu{' '}
                <span className="text-[#5E151D]">Proyecto</span>
              </h2>
              
              <p className="text-xl text-gray-600">
                Da el siguiente paso en tu carrera profesional
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ x: 4 }}
                    className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#5E151D' }}
                      >
                        <Icon className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">{info.title}</p>
                        <p className="text-gray-900">{info.value}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Office Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="rounded-2xl p-6 text-white"
              style={{ backgroundColor: '#5E151D' }}
            >
              <h4 className="text-white mb-4">Horarios de Atención</h4>
              <div className="space-y-2 text-white/90 text-sm">
                <p>Lunes a Viernes: 08:00 - 20:00 hs</p>
                <p>Sábados: 09:00 - 13:00 hs</p>
                <p>Domingos: Cerrado</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gray-50 rounded-3xl p-8 shadow-xl"
          >
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Nombre</Label>
                  <Input id="firstName" placeholder="Tu nombre" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Apellido</Label>
                  <Input id="lastName" placeholder="Tu apellido" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="tu@email.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Teléfono</Label>
                <Input id="phone" type="tel" placeholder="+54 11 1234-5678" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Mensaje</Label>
                <Textarea 
                  id="message" 
                  placeholder="Cuéntanos sobre tu proyecto o consulta..."
                  rows={4}
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                className="w-full group" 
                style={{ backgroundColor: '#5E151D' }}
              >
                <Send className="mr-2" size={20} />
                Enviar Mensaje
              </Button>
            </form>

            {/* Map Preview */}
            <div className="mt-6 h-48 rounded-2xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52562.77992799102!2d-58.44517532089843!3d-34.603491199999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca3b4ef90cbd%3A0xa0b3812e88e88e87!2sBuenos%20Aires%2C%20CABA!5e0!3m2!1ses!2sar!4v1234567890123!5m2!1ses!2sar"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-96 h-96 rounded-full bg-[#5E151D]/5 blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-[#5E151D]/5 blur-3xl" />
    </section>
  );
}
