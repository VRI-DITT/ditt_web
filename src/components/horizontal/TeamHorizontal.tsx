import { motion } from 'framer-motion';
import { Linkedin, Mail, Users as UsersIcon } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Button } from '../ui/button';

// 1. Importa tus imágenes locales desde la carpeta public aquí arriba
import jesusSilvaImg from '/public/images/jesus-silva.webp';
import giussiImg from '/public/images/giussi.webp';
import bryanImg from '/public/images/bryan.jpg';

export function TeamHorizontal() {
  // 2. Usamos .src en las imágenes locales; la de Richard se queda igual como string externo
  const team = [
    {
      name: 'Ing. Jesus Silva Fernandez',
      role: 'Director de la Dirección',
      department: 'DITT',
      bio: 'Lidera la dirección estratégica de innovación y transferencia tecnológica de la UNSA.',
      image: jesusSilvaImg.src, // <- Cambiado
      linkedin: '#',
      email: 'jsilva@unsa.edu.pe',
    },
    {
      name: 'Mg. Giussi Huarcaya',
      role: 'Coordinadora de Transferencia Tec.',
      department: 'Transferencia Tecnológica',
      bio: 'Gestiona proyectos de transferencia tecnológica y vinculación con la industria.',
      image: giussiImg.src, // <- Cambiado
      linkedin: '#',
      email: 'ghuarcaya@unsa.edu.pe',
    },
    {
      name: 'Dr. Richard Tecsi Llerena',
      role: 'Coordinador de ODAP',
      department: 'Propiedad Intelectual',
      bio: 'Especialista en protección de patentes, derechos de autor y propiedad intelectual.',
      image: 'https://media.istockphoto.com/id/846359040/es/vector/patente-protegida-sello-distintivo-conjunto.jpg?s=612x612&w=0&k=20&c=FmyNkpMDEglBXiqTObV9H9V3u9BG2a6y8_GnLBrPfGM=', // URL externa queda intacta
      linkedin: '#',
      email: 'rtecsi@unsa.edu.pe',
    },
    {
      name: 'Bryan Alvarez Osorio',
      role: 'Coordinador de Laboratorio',
      department: 'Laboratorio de Innovación',
      bio: 'Dirige el Laboratorio de Innovación, especializado en el desarrollo de proyectos móviles, IoT y metaverso.',
      image: bryanImg.src, // <- Cambiado
      linkedin: '#',
      email: 'balvares@unsa.edu.pe',
    }
  ];

  return (
    <section 
      id='equipo' 
      className="w-full lg:h-screen flex items-center justify-center relative bg-gradient-to-br from-white via-gray-50 to-white py-20 sm:py-24 lg:py-0"
    >
      {/* Decorative Elements - Solo desktop */}
      <div className="hidden lg:block absolute top-20 right-20 w-96 h-96 rounded-full bg-[#5E151D]/5 blur-3xl" />
      <div className="hidden lg:block absolute bottom-20 left-20 w-96 h-96 rounded-full bg-[#5E151D]/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        <div className="flex flex-col justify-center space-y-10 sm:space-y-12 lg:space-y-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#5E151D]/10 mb-4">
              <UsersIcon className="text-[#5E151D]" size={18} />
              <span className="text-sm sm:text-base text-[#5E151D]">Nuestro Equipo</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4">
              Líderes en <span className="text-[#5E151D]">Innovación</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Profesionales comprometidos con la transferencia tecnológica y el desarrollo científico
            </p>
          </motion.div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-4">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500">
                  {/* Image */}
                  <div className="relative h-48 sm:h-56 lg:h-60 overflow-hidden">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Overlay on hover - Solo visible en tablet y desktop */}
                    <div className="hidden sm:flex absolute inset-0 bg-gradient-to-t from-[#5E151D]/90 via-[#5E151D]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-end p-4">
                      <p className="text-white text-xs sm:text-sm line-clamp-3 leading-relaxed">
                        {member.bio}
                      </p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <h3 className="text-base sm:text-lg text-gray-900 mb-1 group-hover:text-[#5E151D] transition-colors line-clamp-2 leading-tight font-semibold">
                      {member.name}
                    </h3>
                    <p className="text-xs sm:text-sm mb-1 line-clamp-2 leading-tight font-medium" style={{ color: '#5E151D' }}>
                      {member.role}
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-500 mb-4 line-clamp-1">
                      {member.department}
                    </p>

                    {/* Bio - Solo visible en mobile */}
                    <p className="sm:hidden text-xs text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                      {member.bio}
                    </p>

                    {/* Social Links */}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 border-[#5E151D]/20 hover:bg-[#5E151D]/5 hover:border-[#5E151D] group/btn h-9 px-2"
                        asChild
                      >
                        <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                          <Linkedin size={14} className="text-[#5E151D]" />
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 border-[#5E151D]/20 hover:bg-[#5E151D]/5 hover:border-[#5E151D] group/btn h-9 px-2"
                        asChild
                      >
                        <a href={`mailto:${member.email}`}>
                          <Mail size={14} className="text-[#5E151D]" />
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

// import { motion } from 'framer-motion';
// import { Linkedin, Mail, Award, BookOpen, Users as UsersIcon, ChevronLeft, ChevronRight } from 'lucide-react';
// import { useState } from 'react';
// import { ImageWithFallback } from '../figma/ImageWithFallback';
// import { Button } from '../ui/button';

// export function TeamHorizontal() {
//   const [currentPage, setCurrentPage] = useState(0);
//   const membersPerPage = 8;

//   const team = [
//     {
//       name: 'Dr. Jesus Silva',
//       role: 'Director General',
//       department: 'DITT',
//       bio: 'Lidera la dirección estratégica de innovación y transferencia tecnológica de la UNSA.',
//       image: 'https://ditt.unsa.edu.pe/images/jesus-silva.jpg',
//       linkedin: '#',
//       email: 'jsilva@unsa.edu.pe',
//     },
//     {
//       name: 'Mg. Giussi Huarcaya',
//       role: 'Coordinadora de Transferencia Tec.',
//       department: 'Transferencia Tecnológica',
//       bio: 'Gestiona proyectos de transferencia tecnológica y vinculación con la industria.',
//       image: 'https://ditt.unsa.edu.pe/images/giussi.png',
//       linkedin: '#',
//       email: 'ghuarcaya@unsa.edu.pe',
//     },
//     {
//       name: 'Dr. Richard Tecsi',
//       role: 'Coordinador de ODAP',
//       department: 'Propiedad Intelectual',
//       bio: 'Especialista en protección de patentes, derechos de autor y propiedad intelectual.',
//       image: 'https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGJ1c2luZXNzfGVufDF8fHx8MTc2MjMxMTExNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
//       linkedin: '#',
//       email: 'rtecsi@unsa.edu.pe',
//     },
//     {
//       name: 'Phd. Bryan Alvares',
//       role: 'Jefe de Laboratorios',
//       department: 'Laboratorio de Innovación',
//       bio: 'Administra los laboratorios de prototipado y desarrollo de proyectos tecnológicos.',
//       image: 'https://images.unsplash.com/photo-1758691736975-9f7f643d178e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwdGVhbSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjIyNzg4NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
//       linkedin: '#',
//       email: 'balvares@unsa.edu.pe',
//     },
//   ];

//   const totalPages = Math.ceil(team.length / membersPerPage);
//   const startIndex = currentPage * membersPerPage;
//   const endIndex = startIndex + membersPerPage;
//   const currentMembers = team.slice(startIndex, endIndex);

//   const handlePrevPage = () => {
//     setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
//   };

//   const handleNextPage = () => {
//     setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
//   };

//   // Función para dividir en filas y calcular el centrado
//   const getRowsWithCentering = () => {
//     const columnsPerRow = 4;
//     const rows = [];
    
//     for (let i = 0; i < currentMembers.length; i += columnsPerRow) {
//       const rowMembers = currentMembers.slice(i, i + columnsPerRow);
//       rows.push(rowMembers);
//     }
    
//     return rows;
//   };

//   const rows = getRowsWithCentering();

//   return (
//     <section id='equipo' className="w-full h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white">
//       {/* Decorative Elements */}
//       <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-[#5E151D]/5 blur-3xl" />
//       <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-[#5E151D]/5 blur-3xl" />

//       <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
//         <div className="flex flex-col justify-center h-full py-12">
//           {/* Header */}
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="text-center mb-8"
//           >
//             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5E151D]/10 mb-4">
//               <UsersIcon className="text-[#5E151D]" size={20} />
//               <span className="text-[#5E151D]">Nuestro Equipo</span>
//             </div>
//             <h2 className="text-4xl lg:text-5xl text-gray-900 mb-4">
//               Líderes en <span className="text-[#5E151D]">Innovación</span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Profesionales comprometidos con la transferencia tecnológica y el desarrollo científico
//             </p>
//           </motion.div>

//           {/* Team Grid with Pagination */}
//           <div className="relative">
//             <motion.div
//               key={currentPage}
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               transition={{ duration: 0.3 }}
//               className="flex flex-col gap-6 mb-6"
//             >
//               {rows.map((rowMembers, rowIndex) => (
//                 <div
//                   key={`row-${rowIndex}`}
//                   className="flex justify-center gap-6"
//                 >
//                   <div 
//                     className="grid gap-6"
//                     style={{
//                       gridTemplateColumns: `repeat(${rowMembers.length}, minmax(0, 1fr))`,
//                       maxWidth: rowMembers.length === 4 ? '100%' : `${rowMembers.length * 25}%`
//                     }}
//                   >
//                     {rowMembers.map((member, index) => {
//                       const globalIndex = rowIndex * 4 + index;
//                       return (
//                         <motion.div
//                           key={`${currentPage}-${globalIndex}`}
//                           initial={{ opacity: 0, y: 30 }}
//                           animate={{ opacity: 1, y: 0 }}
//                           transition={{ duration: 0.5, delay: globalIndex * 0.1 }}
//                           whileHover={{ y: -8 }}
//                           className="group w-full"
//                         >
//                           <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500">
//                             {/* Image */}
//                             <div className="relative h-48 overflow-hidden">
//                               <ImageWithFallback
//                                 src={member.image}
//                                 alt={member.name}
//                                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                               />
//                               {/* Overlay on hover */}
//                               <div className="absolute inset-0 bg-gradient-to-t from-[#5E151D]/90 via-[#5E151D]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
//                                 <p className="text-white text-xs line-clamp-3">{member.bio}</p>
//                               </div>
//                             </div>

//                             {/* Info */}
//                             <div className="p-3">
//                               <h3 className="text-gray-900 text-sm font-semibold mb-1 group-hover:text-[#5E151D] transition-colors">
//                                 {member.name}
//                               </h3>
//                               <p className="text-xs mb-1" style={{ color: '#5E151D' }}>
//                                 {member.role}
//                               </p>
//                               <p className="text-xs text-gray-500 mb-2">{member.department}</p>

//                               {/* Social Links */}
//                               <div className="flex gap-2">
//                                 <Button
//                                   size="sm"
//                                   variant="outline"
//                                   className="flex-1 border-[#5E151D]/20 hover:bg-[#5E151D]/5 hover:border-[#5E151D] h-7"
//                                   asChild
//                                 >
//                                   <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
//                                     <Linkedin size={12} className="text-[#5E151D]" />
//                                   </a>
//                                 </Button>
//                                 <Button
//                                   size="sm"
//                                   variant="outline"
//                                   className="flex-1 border-[#5E151D]/20 hover:bg-[#5E151D]/5 hover:border-[#5E151D] h-7"
//                                   asChild
//                                 >
//                                   <a href={`mailto:${member.email}`}>
//                                     <Mail size={12} className="text-[#5E151D]" />
//                                   </a>
//                                 </Button>
//                               </div>
//                             </div>
//                           </div>
//                         </motion.div>
//                       );
//                     })}
//                   </div>
//                 </div>
//               ))}
//             </motion.div>

//             {/* Pagination Controls - Only show if more than 8 members */}
//             {totalPages > 1 && (
//               <div className="flex items-center justify-center gap-4">
//                 <button
//                   onClick={handlePrevPage}
//                   className="w-10 h-10 rounded-full bg-white shadow-md hover:shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 group"
//                 >
//                   <ChevronLeft className="text-[#5E151D] group-hover:-translate-x-0.5 transition-transform" size={20} />
//                 </button>

//                 <div className="flex gap-2">
//                   {Array.from({ length: totalPages }).map((_, index) => (
//                     <button
//                       key={index}
//                       onClick={() => setCurrentPage(index)}
//                       className={`transition-all duration-300 rounded-full ${
//                         currentPage === index
//                           ? 'w-8 h-3'
//                           : 'w-3 h-3 hover:scale-125'
//                       }`}
//                       style={{
//                         backgroundColor: currentPage === index ? '#5E151D' : '#CBD5E1',
//                       }}
//                       aria-label={`Ir a página ${index + 1}`}
//                     />
//                   ))}
//                 </div>

//                 <button
//                   onClick={handleNextPage}
//                   className="w-10 h-10 rounded-full bg-white shadow-md hover:shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 group"
//                 >
//                   <ChevronRight className="text-[#5E151D] group-hover:translate-x-0.5 transition-transform" size={20} />
//                 </button>

//                 <span className="text-sm text-gray-600 ml-2">
//                   {currentPage + 1} / {totalPages}
//                 </span>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }