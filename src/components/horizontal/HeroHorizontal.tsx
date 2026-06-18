import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Handshake, Shield } from "lucide-react";
import { Button } from "../ui/button";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import DittLogo from "../logos/DittLogo";
import simposioImg from '/public/images/iii-simposio.webp';
import tituloInnovacionImg from '/public/images/titulo-innovacion.svg';

export function HeroHorizontal() {
  return (
    <div
      className="w-full min-h-screen flex items-center justify-center relative overflow-hidden py-12 sm:py-16 lg:py-0"
      style={{
        background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, #5E151D 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 sm:space-y-8 lg:space-y-10 text-center lg:text-left order-2 lg:order-1"
          >
            {/* Logo */}
            <div className="mt-4 mb-3 sm:mb-4 lg:pb-9">
              <DittLogo className="h-10 sm:h-15 lg:h-16 w-auto text-[#5E151D] mx-auto lg:mx-0" />
            </div>

            <div className="space-y-4 sm:space-y-5 lg:space-y-6">
              {/* Título */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="w-full max-w-2xl mx-auto lg:mx-0"
              >
                <div className="flex justify-center lg:justify-start mt-10 lg:mt-0">
                  <img
                    src={tituloInnovacionImg.src}
                    alt="Impulsamos la Innovación"
                    className="h-18 sm:h-25 lg:h-33 w-auto"
                  />
                </div>
              </motion.div>

              {/* Descripción */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0"
              >
                Desde la Universidad Nacional de San Agustín, lideramos
                proyectos que transforman ideas en soluciones reales para la
                sociedad.
              </motion.p>
            </div>

            {/* Botones */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
            >
              <Button
                size="lg"
                style={{ backgroundColor: "#5E151D", cursor: "pointer" }}
                className="hover:opacity-90 group text-sm sm:text-base lg:text-lg px-6 sm:px-7 lg:px-8 py-5 sm:py-6 w-full sm:w-auto"
                onClick={() => {
                  document
                    .getElementById("servicios")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explorar servicios
                <ArrowRight
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                  size={18}
                />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-2 border-[#5E151D] text-[#5E151D] hover:bg-[#5E151D]/5 text-sm sm:text-base lg:text-lg px-6 sm:px-7 lg:px-8 py-5 sm:py-6 cursor-pointer w-full sm:w-auto"
                onClick={() =>
                  window.open("https://ditt.unsa.edu.pe/portafolio", "_blank")
                }
              >
                Catálogo de proyectos
              </Button>
            </motion.div>

            {/* Stats - Solo desktop */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="hidden lg:grid grid-cols-3 gap-6 xl:gap-8 pt-8 border-t border-gray-200"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-[#5E151D]/10">
                    <TrendingUp className="text-[#5E151D]" size={22} />
                  </div>
                </div>
                <div className="text-2xl xl:text-3xl font-bold text-gray-900">
                  4+
                </div>
                <p className="text-xs xl:text-sm text-gray-600">
                  Proyectos transferidos
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-[#5E151D]/10">
                    <Shield className="text-[#5E151D]" size={22} />
                  </div>
                </div>
                <div className="text-2xl xl:text-3xl font-bold text-gray-900">
                  40+
                </div>
                <p className="text-xs xl:text-sm text-gray-600">
                  Patentes Registradas
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-[#5E151D]/10">
                    <Handshake className="text-[#5E151D]" size={22} />
                  </div>
                </div>
                <div className="text-2xl xl:text-3xl font-bold text-gray-900">
                  10+
                </div>
                <p className="text-xs xl:text-sm text-gray-600">
                  Colaboraciones
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative max-w-sm sm:max-w-md mx-auto lg:max-w-none">
              {/* Imagen */}
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl lg:shadow-2xl">
                <ImageWithFallback
                  src={simposioImg.src}
                  alt="Semana de Innovación UNSA"
                  className="w-full h-64 sm:h-72 md:h-80 lg:h-[600px] object-cover"
                />
              </div>

              {/* Floating Card - SIEMPRE VISIBLE */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute -bottom-6 sm:-bottom-8 lg:-bottom-10 left-1/2 transform -translate-x-1/2 bg-white/95 "
              >
                {/* <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-gray-900 mb-1 sm:mb-1.5">
                  III Simposio Internacional
                </h3>
                <p className="text-[10px] sm:text-xs lg:text-sm text-gray-600 mb-2.5 sm:mb-3">
                  El{" "}
                  <span className="font-medium text-[#5E151D]">
                    1 de julio de 4 pm a 8 pm
                  </span>
                </p> */}

                {/* <a
                  href="https://ditt.unsa.edu.pe/semana-innovacion"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button
                    size="sm"
                    style={{ backgroundColor: "#5E151D" }}
                    className="hover:opacity-90 transition-all px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium cursor-pointer w-full"
                  >
                    Ver más detalles
                    <ArrowRight className="ml-1.5 sm:ml-2" size={14} />
                  </Button>
                </a> */}

                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSfJX4mCbyTkkZm51t277jsRH-C06sZ8TK594r3OtW_8NPoTKw/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className=""
                >
                  <Button
                    size="sm"
                    style={{ backgroundColor: "#5E151D" }}
                  >
                    Inscríbete (enlace directo)
                    <ArrowRight className="ml-1.5 sm:ml-2" size={14} />
                  </Button>
                </a>
              </motion.div>
            </div>

            {/* Decorative Elements - Solo desktop grande */}
            <div
              className="hidden xl:block absolute -bottom-6 -right-6 w-40 h-40 rounded-3xl -z-10 opacity-20 blur-xl"
              style={{ backgroundColor: "#5E151D" }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
