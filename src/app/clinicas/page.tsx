"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CLINICS } from "@/lib/data";
import { PageHero, CtaBanner } from "@/components/ui";

// Paleta de cores
const colors = {
  navy: "#0B2B40",
  teal: "#2A7A6E",
  sage: "#B8925A",
  cream: "#F5E6D3",
  earth: "#8B5A2B"
};

// Mapeamento de imagens para cada clínica
const clinicImages = [
  "/images/ESPACO1.png",
  "/images/ESPACO2.png",
  "/images/ESPACO3.png"
];

// Elementos visuais únicos para cada unidade (sem emojis)
const clinicElements = [
  {
    concept: "RAÍZES",
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke={colors.cream} strokeWidth="1.5">
        <path d="M12 4V20M12 4C8 8 8 12 12 16M12 4C16 8 16 12 12 16" strokeLinecap="round"/>
        <path d="M8 18L12 22L16 18" strokeLinecap="round"/>
      </svg>
    ),
    pattern: "radial-gradient(circle at 30% 40%, #2A7A6E15, transparent 70%)",
  },
  {
    concept: "CRESCIMENTO",
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke={colors.cream} strokeWidth="1.5">
        <path d="M12 4V16M12 4L16 8M12 4L8 8" strokeLinecap="round"/>
        <path d="M6 20H18" strokeLinecap="round"/>
        <circle cx="12" cy="16" r="4" stroke={colors.cream} strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    pattern: "radial-gradient(circle at 60% 70%, #B8925A15, transparent 70%)",
  },
  {
    concept: "FLORESCER",
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke={colors.cream} strokeWidth="1.5">
        <path d="M12 4L15 10L21 11L16 16L18 22L12 19L6 22L8 16L3 11L9 10L12 4Z" strokeLinecap="round"/>
      </svg>
    ),
    pattern: "radial-gradient(circle at 40% 50%, #2A7A6E15, #B8925A15, transparent 80%)",
  }
];

// Ícones em SVG para detalhes
const detailIcons = {
  phone: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 5L6 2L9 5L7 7C7 7 8 9 10 11L12 9L15 12L13 15C13 15 10 15 7 12C4 9 3 5 3 5Z" strokeLinecap="round"/>
    </svg>
  ),
  time: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="9" cy="9" r="6"/>
      <path d="M9 5V9L12 11" strokeLinecap="round"/>
    </svg>
  ),
  accessibility: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="9" cy="5" r="2"/>
      <path d="M5 13L7 10L9 13L11 10L13 13" strokeLinecap="round"/>
    </svg>
  )
};

export default function ClinicasPage() {
  return (
    <>
      <PageHero
        breadcrumb="Nossas Clínicas"
        title="Nossas Unidades"
        subtitle="Espaços planejados para seu conforto, bem-estar e acolhimento, em pontos estratégicos de Brasília."
      />

      <section className="py-24 px-10 relative overflow-hidden" style={{ backgroundColor: colors.cream }}>
        {/* Fundo orgânico */}
        <div className="absolute inset-0">
          <svg className="w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
                <circle cx="15" cy="15" r="1.5" fill={colors.sage} />
              </pattern>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>

        <div className="max-w-[1240px] mx-auto relative z-10">
          {/* Título da seção */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <motion.div 
                className="h-px w-12" 
                style={{ backgroundColor: colors.teal }}
                animate={{ scaleX: [1, 1.5, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <span className="text-xs tracking-[3px] uppercase" style={{ color: colors.teal }}>
                Onde estamos
              </span>
              <motion.div 
                className="h-px w-12" 
                style={{ backgroundColor: colors.teal }}
                animate={{ scaleX: [1, 1.5, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              />
            </div>
            <h2 className="font-cormorant text-4xl lg:text-5xl font-light" style={{ color: colors.navy }}>
              Espaços pensados para
              <motion.span 
                className="block text-5xl lg:text-6xl mt-2" 
                style={{ color: colors.sage }}
                animate={{ x: [-2, 2, -2] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                acolher você
              </motion.span>
            </h2>
          </motion.div>

          {/* Container flexível para os cards */}
          <div className="flex flex-col gap-24">
            {CLINICS.map((clinic, index) => (
              <motion.div
                key={clinic.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative"
              >
                {/* Elemento de ligação entre cards */}
                {index < CLINICS.length - 1 && (
                  <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
                    <motion.div 
                      className="w-px h-12" 
                      style={{ background: `linear-gradient(to bottom, transparent, ${colors.sage}, transparent)` }}
                      animate={{ height: ['40px', '60px', '40px'] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <motion.div 
                      className="w-2 h-2 rounded-full" 
                      style={{ backgroundColor: colors.sage }}
                      animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                )}

                {/* Card com layout alternado */}
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  
                  {/* Lado da imagem - com efeito de florescimento */}
                  <div className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <motion.div 
                      className="relative aspect-square rounded-full overflow-hidden"
                      style={{
                        boxShadow: `0 20px 40px -15px ${colors.navy}`,
                      }}
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {/* Camadas de fundo */}
                      <motion.div 
                        className="absolute inset-0" 
                        style={{ background: clinicElements[index].pattern }}
                        animate={{
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                        }}
                      />
                      
                      {/* Imagem */}
                      <Image
                        src={clinicImages[index]}
                        alt={`Unidade ${clinic.title}`}
                        fill
                        className="object-cover mix-blend-overlay opacity-90"
                        priority
                      />

                      {/* Moldura orgânica */}
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                        <motion.circle 
                          cx="200" cy="200" r="180" 
                          fill="none" 
                          stroke={colors.cream} 
                          strokeWidth="2" 
                          strokeDasharray="8 8" 
                          strokeOpacity="0.3"
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        />
                        <motion.circle 
                          cx="200" cy="200" r="160" 
                          fill="none" 
                          stroke={colors.sage} 
                          strokeWidth="1" 
                          strokeDasharray="4 4" 
                          strokeOpacity="0.2"
                          animate={{ rotate: [360, 0] }}
                          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        />
                      </svg>

                      {/* Badge flutuante */}
                      <motion.div 
                        className="absolute top-8 left-8 z-10"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        <span 
                          className="px-4 py-2 rounded-full text-sm font-medium tracking-wider"
                          style={{ 
                            backgroundColor: colors.cream,
                            color: colors.navy,
                            boxShadow: `0 4px 10px ${colors.navy}30`,
                          }}
                        >
                          {clinic.tag}
                        </span>
                      </motion.div>

                      {/* Ícone conceitual */}
                      <motion.div 
                        className="absolute bottom-8 right-8"
                        animate={{ 
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1],
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                      >
                        {clinicElements[index].icon}
                      </motion.div>
                    </motion.div>

                    {/* Elementos decorativos ao redor */}
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={`deco-${index}-${i}`}
                        className="absolute w-6 h-6"
                        style={{
                          left: `${30 + i * 15}%`,
                          top: `${10 + i * 20}%`,
                        }}
                        animate={{
                          rotate: [0, 360],
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 8 + i,
                          repeat: Infinity,
                          delay: i * 0.3,
                        }}
                      >
                        <svg viewBox="0 0 20 20" fill="none" stroke={colors.sage} strokeWidth="1.2" opacity="0.3">
                          <path d="M10 2L14 7L10 12L6 7L10 2Z" />
                        </svg>
                      </motion.div>
                    ))}
                  </div>

                  {/* Lado das informações */}
                  <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                    {/* Linha de crescimento */}
                    <motion.div 
                      className="absolute -left-8 top-0 w-px"
                      style={{ background: `linear-gradient(to bottom, ${colors.sage}, transparent)` }}
                      animate={{ height: ['0%', '100%', '0%'] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    />

                    {/* Conceito */}
                    <motion.div 
                      className="mb-4"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <span className="text-sm tracking-[4px] font-light" style={{ color: colors.teal }}>
                        {clinicElements[index].concept}
                      </span>
                    </motion.div>

                    {/* Título */}
                    <h3 className="font-cormorant text-4xl font-light mb-4" style={{ color: colors.navy }}>
                      {clinic.title}
                    </h3>

                    {/* Endereço com ícone SVG */}
                    <div className="flex items-start gap-3 mb-6">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={colors.sage} strokeWidth="1.2">
                        <path d="M10 2C6.5 2 3.5 4.5 3.5 8.5C3.5 12 10 18 10 18C10 18 16.5 12 16.5 8.5C16.5 4.5 13.5 2 10 2Z" />
                        <circle cx="10" cy="8" r="2" fill={colors.sage} fillOpacity="0.3" />
                      </svg>
                      <address className="not-italic text-sm leading-relaxed" style={{ color: `${colors.navy}99` }}>
                        {clinic.address}
                      </address>
                    </div>

                    {/* Detalhes em grid com ícones SVG */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {clinic.details.map((detail, i) => (
                        <motion.div 
                          key={i}
                          className="flex items-center gap-2 p-3 rounded-lg"
                          style={{ backgroundColor: `${colors.navy}05` }}
                          whileHover={{ scale: 1.02, backgroundColor: `${colors.navy}10` }}
                        >
                          {detail.icon === "📞" ? detailIcons.phone : 
                           detail.icon === "⏰" ? detailIcons.time : 
                           detailIcons.accessibility}
                          <span className="text-xs" style={{ color: `${colors.navy}99` }}>{detail.text}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA ou mensagem */}
                    {clinic.mapsUrl ? (
                      <motion.a
                        href={clinic.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center gap-3 px-8 py-4 overflow-hidden rounded-full"
                        style={{ 
                          background: `linear-gradient(135deg, ${colors.teal}, ${colors.sage})`,
                          color: colors.cream,
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <motion.div 
                          className="absolute inset-0"
                          style={{ background: `linear-gradient(90deg, transparent, ${colors.cream}30, transparent)` }}
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '100%' }}
                          transition={{ duration: 0.6 }}
                        />
                        <span className="relative z-10 flex items-center gap-2 text-sm font-medium">
                          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor">
                            <path d="M3 9H15M15 9L11 5M15 9L11 13" strokeLinecap="round"/>
                          </svg>
                          Como chegar
                        </span>
                      </motion.a>
                    ) : (
                      <motion.div 
                        className="p-5 rounded-2xl"
                        style={{ 
                          background: `linear-gradient(135deg, ${colors.navy}08, ${colors.navy}03)`,
                          border: `1px solid ${colors.navy}15`,
                        }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <p className="text-sm leading-relaxed" style={{ color: `${colors.navy}99` }}>
                          Em breve: nova unidade em preparação.
                          <br />
                          <span className="text-xs" style={{ color: colors.sage }}>Siga nossas redes para novidades</span>
                        </p>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Elemento de conexão com a natureza */}
                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 w-32 h-8 flex justify-center gap-1">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={`connector-${index}-${i}`}
                      className="w-1 rounded-full"
                      style={{ backgroundColor: colors.sage }}
                      animate={{
                        height: ['8px', '16px', '8px'],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{
                        duration: 2,
                        delay: i * 0.2,
                        repeat: Infinity,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Elemento de encerramento */}
          <motion.div 
            className="flex justify-center mt-24"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <motion.div 
                className="w-20 h-20 rounded-full border-2 border-dashed" 
                style={{ borderColor: `${colors.sage}40` }}
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors.teal }} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}