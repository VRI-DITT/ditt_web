import { motion } from 'framer-motion';
import { Linkedin, Mail, Award, BookOpen, Users as UsersIcon } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Button } from '../ui/button';

export function TeamHorizontal() {
  const team = [
    {
      name: 'Dr. Jesus Silva',
      role: 'Director General',
      department: 'Dirección Académica',
      bio: 'PhD en Ciencias de la Computación. 20+ años de experiencia en educación tecnológica.',
      image: 'https://ditt.unsa.edu.pe/images/jesus-silva.jpg',
      linkedin: '#',
      email: 'mfernandez@isftinnovando.edu.ar',
    },
    {
      name: 'Mg. Giussi Huarcaya',
      role: 'Coordinadora de Transferencia Tec.',
      department: 'Investigación y Desarrollo',
      bio: 'Especialista en IA y Machine Learning. Líder en proyectos de transformación digital.',
      image: 'https://ditt.unsa.edu.pe/images/giussi.png',
      linkedin: '#',
      email: 'crodriguez@isftinnovando.edu.ar',
    },
    {
      name: 'Dr. Richard Tecsi',
      role: 'Coordinador de ODAP',
      department: 'Gestión Educativa',
      bio: 'Experta en pedagogía digital y diseño curricular para carreras tecnológicas.',
      image: 'https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGJ1c2luZXNzfGVufDF8fHx8MTc2MjMxMTExNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      linkedin: '#',
      email: 'amartinez@isftinnovando.edu.ar',
    },
    {
      name: 'Phd. Bryan Alvares',
      role: 'Jefe de Laboratorios',
      department: 'Infraestructura Tecnológica',
      bio: 'Ingeniero en Sistemas. Especialista en redes, ciberseguridad e infraestructura IT.',
      image: 'https://images.unsplash.com/photo-1758691736975-9f7f643d178e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwdGVhbSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjIyNzg4NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      linkedin: '#',
      email: 'jlopez@isftinnovando.edu.ar',
    },
  ];

  const stats = [
    { icon: UsersIcon, value: '50+', label: 'Profesores' },
    { icon: Award, value: '15+', label: 'Años de trayectoria' },
    { icon: BookOpen, value: '10+', label: 'Carreras activas' },
  ];

  return (
    <section id='equipo' className="w-full h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-[#5E151D]/5 blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-[#5E151D]/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
        <div className="flex flex-col justify-center h-full py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5E151D]/10 mb-4">
              <UsersIcon className="text-[#5E151D]" size={20} />
              <span className="text-[#5E151D]">Nuestro Equipo</span>
            </div>
            <h2 className="text-4xl lg:text-5xl text-gray-900 mb-4">
              Conoce a los <span className="text-[#5E151D]">Líderes</span> de ISFT
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un equipo de profesionales comprometidos con la excelencia educativa
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl p-6 shadow-md text-center"
                >
                  <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: '#5E151D' }}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <div className="text-3xl text-gray-900 mb-1">{stat.value}</div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Team Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#5E151D]/90 via-[#5E151D]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <p className="text-white text-sm line-clamp-3">{member.bio}</p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <h3 className="text-gray-900 mb-1 group-hover:text-[#5E151D] transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-sm mb-1" style={{ color: '#5E151D' }}>
                      {member.role}
                    </p>
                    <p className="text-xs text-gray-500 mb-4">{member.department}</p>

                    {/* Social Links */}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 border-[#5E151D]/20 hover:bg-[#5E151D]/5 hover:border-[#5E151D] group/btn"
                        asChild
                      >
                        <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                          <Linkedin size={16} className="text-[#5E151D]" />
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 border-[#5E151D]/20 hover:bg-[#5E151D]/5 hover:border-[#5E151D] group/btn"
                        asChild
                      >
                        <a href={`mailto:${member.email}`}>
                          <Mail size={16} className="text-[#5E151D]" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
