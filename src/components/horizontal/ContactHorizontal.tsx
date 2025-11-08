import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, MessageCircle, Building2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export function ContactHorizontal() {
  const contactInfo = [
    { 
      icon: Mail, 
      title: 'Email', 
      value: 'vri.ditt@unsa.edu.pe',
      link: 'mailto:vri.ditt@unsa.edu.pe'
    },
    { 
      icon: MapPin, 
      title: 'Dirección', 
      value: 'Francisco Velasco 125, Parque Industrial, Arequipa, Perú',
      link: 'https://maps.google.com/?q=Francisco+Velasco+125+Arequipa'
    },
  ];

  const subjects = [
    'Registro de patentes',
    'Vigilancia tecnológica',
    'Transferencia tecnológica',
    'Capacitación y eventos',
    'Consultoría especializada',
    'Alianzas estratégicas',
    'Otro'
  ];

  return (
    <section id="contacto" className="w-full h-screen flex items-center justify-center relative overflow-hidden bg-white">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-96 h-96 rounded-full bg-[#5E151D]/5 blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-[#5E151D]/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-5 gap-8 items-start h-full py-12">
          {/* Left - Contact Info (2 columns) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Header */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5E151D]/10">
                <MessageCircle className="text-[#5E151D]" size={18} />
                <span className="text-[#5E151D]">Estamos aquí para ayudarte</span>
              </div>
              
              <h2 className="text-4xl lg:text-5xl text-gray-900 leading-tight">
                Conversemos sobre tu{' '}
                <span className="text-[#5E151D]">Proyecto</span>
              </h2>
              
              <p className="text-lg text-gray-600">
                Conecta con nuestro equipo para impulsar tus ideas innovadoras
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-3">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={index}
                    href={info.link}
                    target={info.icon === MapPin ? '_blank' : undefined}
                    rel={info.icon === MapPin ? 'noopener noreferrer' : undefined}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ x: 4 }}
                    className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-all duration-300 flex items-center gap-4 group cursor-pointer"
                  >
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: '#5E151D' }}
                    >
                      <Icon className="text-white" size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500 mb-1">{info.title}</p>
                      <p className="text-sm text-gray-900 font-medium group-hover:text-[#5E151D] transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Office Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="rounded-2xl p-5 text-white"
              style={{ backgroundColor: '#5E151D' }}
            >
              <h4 className="text-white font-semibold mb-3">Horarios de Atención</h4>
              <div className="space-y-2 text-white/90 text-sm">
                <p>Lunes a Viernes: 08:00 - 16:00 hs</p>
                <p>Sábados y Domingos: Cerrado</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Contact Form (3 columns) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="bg-gray-50 rounded-3xl p-8 shadow-xl">
              <div className="mb-6">
                <h3 className="text-2xl text-gray-900 font-semibold mb-2">Envíanos un mensaje</h3>
                <p className="text-gray-600 text-sm">Completa el formulario y nos pondremos en contacto contigo pronto</p>
              </div>

              <form className="space-y-5">
                {/* Nombre y Apellido */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-gray-700">
                      Nombre <span className="text-red-500">*</span>
                    </Label>
                    <Input 
                      id="firstName" 
                      placeholder="Tu nombre" 
                      required
                      className="bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-gray-700">
                      Apellido <span className="text-red-500">*</span>
                    </Label>
                    <Input 
                      id="lastName" 
                      placeholder="Tu apellido" 
                      required
                      className="bg-white"
                    />
                  </div>
                </div>

                {/* Email y Teléfono */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-700">
                      Email <span className="text-red-500">*</span>
                    </Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="tu@email.com" 
                      required
                      className="bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-gray-700">
                      Teléfono
                    </Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="+51 123 456 789"
                      className="bg-white"
                    />
                  </div>
                </div>

                {/* Mensaje */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-gray-700">
                    Mensaje <span className="text-red-500">*</span>
                  </Label>
                  <Textarea 
                    id="message" 
                    placeholder="Cuéntanos sobre tu proyecto o consulta..."
                    rows={4}
                    required
                    className="bg-white resize-none"
                  />
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full group hover:opacity-90 transition-opacity" 
                  style={{ backgroundColor: '#5E151D' }}
                >
                  <Send className="mr-2 group-hover:translate-x-1 transition-transform" size={20} />
                  Enviar Mensaje
                </Button>
              </form>
            </div>

            {/* Map Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 h-64 rounded-2xl overflow-hidden shadow-lg"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3827.167262390114!2d-71.54661442379653!3d-16.416329438579087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91424b660448ac11%3A0xf0327f7592573e5d!2sParque%20Cient%C3%ADfico%20Tecnol%C3%B3gico%20Arequipa%20-UNSA!5e0!3m2!1ses!2spe!4v1758033443046!5m2!1ses!2spe"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación DITT - UNSA"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}