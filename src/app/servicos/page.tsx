"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHero, CtaBanner } from "@/components/ui";
import { SERVICES, SITE } from "@/lib/data";

// Paleta de cores
const colors = {
  navy: "#0B2B40",
  teal: "#2A7A6E",
  sage: "#B8925A",
  cream: "#F5E6D3",
  earth: "#8B5A2B"
};

// Elementos visuais únicos para cada serviço
const serviceElements = [
  {
    id: "neuropsicologia",
    concept: "COMPREENSÃO",
    gradient: `linear-gradient(135deg, ${colors.navy}15, ${colors.teal}15)`,
    shape: (
      <svg className="w-16 h-16" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="8" stroke={colors.teal} strokeWidth="1.5" strokeDasharray="4 3"/>
        <circle cx="20" cy="20" r="12" stroke={colors.sage} strokeWidth="1" strokeDasharray="2 4"/>
        <path d="M20 8V32M8 20H32" stroke={colors.teal} strokeWidth="1.2" strokeOpacity="0.5"/>
      </svg>
    ),
    pattern: "radial-gradient(circle at 30% 40%, #2A7A6E15, transparent 70%)",
  },
  {
    id: "psicoterapia",
    concept: "ACOLHIMENTO",
    gradient: `linear-gradient(135deg, ${colors.sage}15, ${colors.teal}15)`,
    shape: (
      <svg className="w-16 h-16" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="10" stroke={colors.teal} strokeWidth="1.5"/>
        <path d="M15 18L20 23L28 15" stroke={colors.sage} strokeWidth="2" strokeLinecap="round"/>
        <circle cx="15" cy="15" r="2" fill={colors.sage} fillOpacity="0.3"/>
        <circle cx="25" cy="15" r="2" fill={colors.sage} fillOpacity="0.3"/>
      </svg>
    ),
    pattern: "radial-gradient(circle at 60% 70%, #B8925A15, transparent 70%)",
  },
  {
    id: "infantil",
    concept: "DESENVOLVIMENTO",
    gradient: `linear-gradient(135deg, ${colors.teal}15, ${colors.sage}15)`,
    shape: (
      <svg className="w-16 h-16" viewBox="0 0 40 40" fill="none">
        <path d="M20 6L30 14L26 26L14 26L10 14L20 6Z" stroke={colors.teal} strokeWidth="1.5"/>
        <circle cx="20" cy="20" r="4" stroke={colors.sage} strokeWidth="1.5"/>
        <path d="M14 20L26 20" stroke={colors.sage} strokeWidth="1.5" strokeDasharray="2 2"/>
      </svg>
    ),
    pattern: "radial-gradient(circle at 40% 30%, #2A7A6E15, #B8925A15, transparent 80%)",
  },
  {
    id: "adolescente",
    concept: "TRANSFORMAÇÃO",
    gradient: `linear-gradient(135deg, ${colors.sage}15, ${colors.navy}15)`,
    shape: (
      <svg className="w-16 h-16" viewBox="0 0 40 40" fill="none">
        <path d="M20 8L28 16L20 24L12 16L20 8Z" stroke={colors.teal} strokeWidth="1.5"/>
        <circle cx="20" cy="22" r="6" stroke={colors.sage} strokeWidth="1.5"/>
        <path d="M16 28L24 28" stroke={colors.sage} strokeWidth="1.5"/>
      </svg>
    ),
    pattern: "radial-gradient(circle at 70% 50%, #B8925A15, transparent 70%)",
  },
  {
    id: "familiar",
    concept: "CONEXÃO",
    gradient: `linear-gradient(135deg, ${colors.teal}15, ${colors.navy}15)`,
    shape: (
      <svg className="w-16 h-16" viewBox="0 0 40 40" fill="none">
        <circle cx="12" cy="15" r="4" stroke={colors.teal} strokeWidth="1.5"/>
        <circle cx="28" cy="15" r="4" stroke={colors.teal} strokeWidth="1.5"/>
        <path d="M8 28C8 24 14 22 20 22C26 22 32 24 32 28" stroke={colors.sage} strokeWidth="1.5"/>
        <path d="M20 22V28" stroke={colors.sage} strokeWidth="1.5"/>
      </svg>
    ),
    pattern: "radial-gradient(circle at 30% 70%, #2A7A6E15, transparent 70%)",
  },
  {
    id: "supervisao",
    concept: "MENTORIA",
    gradient: `linear-gradient(135deg, ${colors.sage}15, ${colors.navy}15)`,
    shape: (
      <svg className="w-16 h-16" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="16" r="6" stroke={colors.teal} strokeWidth="1.5"/>
        <path d="M12 28C12 24 16 22 20 22C24 22 28 24 28 28" stroke={colors.sage} strokeWidth="1.5"/>
        <path d="M26 12L30 8M14 12L10 8" stroke={colors.sage} strokeWidth="1.5"/>
      </svg>
    ),
    pattern: "radial-gradient(circle at 60% 30%, #B8925A15, transparent 70%)",
  },
  {
    id: "musicoterapia",
    concept: "EXPRESSÃO",
    gradient: `linear-gradient(135deg, ${colors.teal}15, ${colors.sage}15)`,
    shape: (
      <svg className="w-16 h-16" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="18" r="8" stroke={colors.teal} strokeWidth="1.5"/>
        <path d="M20 10V26M24 14L26 12M16 14L14 12" stroke={colors.sage} strokeWidth="1.5"/>
        <path d="M14 26L26 26" stroke={colors.teal} strokeWidth="1.5" strokeDasharray="2 2"/>
      </svg>
    ),
    pattern: "radial-gradient(circle at 50% 80%, #2A7A6E15, transparent 70%)",
  },
  {
    id: "avaliacao",
    concept: "ANÁLISE",
    gradient: `linear-gradient(135deg, ${colors.navy}15, ${colors.sage}15)`,
    shape: (
      <svg className="w-16 h-16" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="12" stroke={colors.teal} strokeWidth="1.5" strokeDasharray="3 2"/>
        <path d="M20 12V20L26 24" stroke={colors.sage} strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 28L16 24M28 28L24 24" stroke={colors.sage} strokeWidth="1.5"/>
      </svg>
    ),
    pattern: "radial-gradient(circle at 40% 60%, #B8925A15, transparent 70%)",
  }
];

// TagPill customizado
function TagPill({ label, index }: { label: string; index: number }) {
  return (
    <motion.span 
      className="inline-flex items-center gap-1.5 px-3 py-1 text-xs rounded-full"
      style={{ 
        backgroundColor: `${colors.cream}`,
        color: colors.navy,
        border: `1px solid ${colors.teal}20`,
        boxShadow: `0 2px 5px ${colors.navy}10`,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 + index * 0.03 }}
      whileHover={{ 
        scale: 1.05,
        backgroundColor: colors.teal,
        color: colors.cream,
        borderColor: colors.teal,
      }}
    >
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor">
        <circle cx="5" cy="5" r="2" strokeWidth="1.2"/>
      </svg>
      {label}
    </motion.span>
  );
}

export default function ServicosPage() {
  const [open, setOpen] = useState<string>("neuropsicologia");

  return (
    <>
      <PageHero
        breadcrumb="Serviços"
        title="Nossos Serviços"
        subtitle="Na Floresce, acreditamos em um cuidado integrado, baseado em ciência, acolhimento e individualidade de cada paciente."
      />

      <section className="py-24 px-10 relative overflow-hidden" style={{ backgroundColor: colors.cream }}>
        {/* Fundo com textura orgânica */}
        <div className="absolute inset-0">
          {/* Camadas de energia */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`energy-${i}`}
              className="absolute rounded-full"
              style={{
                width: 200 + i * 150,
                height: 200 + i * 150,
                left: `${5 + i * 20}%`,
                top: `${10 + i * 15}%`,
                background: `radial-gradient(circle at center, ${i % 2 === 0 ? colors.teal : colors.sage}08, transparent)`,
                filter: 'blur(40px)',
              }}
              animate={{
                x: [0, 30, 0],
                y: [0, -20, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Elementos flutuantes */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={`float-${i}`}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -15, 0, 15, 0],
                x: [0, 10, -10, 5, 0],
                rotate: [0, 30, -30, 15, 0],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{
                duration: 10 + i * 2,
                delay: i * 0.3,
                repeat: Infinity,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={colors.sage} strokeWidth="1" opacity="0.3">
                <path d="M10 2L14 7L10 12L6 7L10 2Z" />
              </svg>
            </motion.div>
          ))}
        </div>

        <div className="max-w-[1000px] mx-auto relative z-10">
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
                Jornada de cuidado
              </span>
              <motion.div 
                className="h-px w-12" 
                style={{ backgroundColor: colors.teal }}
                animate={{ scaleX: [1, 1.5, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              />
            </div>
            <h2 className="font-cormorant text-4xl lg:text-5xl font-light" style={{ color: colors.navy }}>
              Cada etapa, um
              <motion.span 
                className="block text-5xl lg:text-6xl mt-2" 
                style={{ color: colors.sage }}
                animate={{ 
                  textShadow: [
                    `0 0 0px ${colors.sage}`,
                    `0 0 20px ${colors.sage}`,
                    `0 0 0px ${colors.sage}`,
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                florescer único
              </motion.span>
            </h2>
          </motion.div>

          {/* Grid de serviços */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service, index) => {
              const isOpen = open === service.id;
              const element = serviceElements.find(s => s.id === service.id) || serviceElements[0];

              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  className="relative scroll-mt-24 h-full"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {/* Card principal */}
                  <motion.div 
                    className="relative rounded-3xl overflow-hidden h-full cursor-pointer group"
                    style={{ 
                      background: element.gradient,
                      border: `1px solid ${colors.navy}15`,
                      boxShadow: isOpen ? `0 15px 40px -15px ${colors.teal}` : `0 5px 20px -10px ${colors.navy}`,
                    }}
                    onClick={() => setOpen(isOpen ? "" : service.id)}
                    whileHover={{ y: -5 }}
                    animate={{
                      borderColor: isOpen ? colors.teal : `${colors.navy}15`,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Padrão de fundo */}
                    <motion.div 
                      className="absolute inset-0 opacity-30"
                      style={{ background: element.pattern }}
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 5,
                        delay: index * 0.2,
                        repeat: Infinity,
                      }}
                    />

                    {/* Formas orgânicas animadas */}
                    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                      <motion.path
                        d="M0,100 Q150,50 300,100 T600,100"
                        stroke={colors.sage}
                        strokeWidth="1"
                        strokeOpacity="0.1"
                        fill="none"
                        animate={{
                          d: [
                            "M0,100 Q150,50 300,100 T600,100",
                            "M0,100 Q150,150 300,100 T600,50",
                            "M0,100 Q150,50 300,100 T600,100",
                          ]
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                        }}
                      />
                    </svg>

                    {/* Conteúdo do card */}
                    <div className="relative p-8">
                      {/* Cabeçalho com ícone */}
                      <div className="flex items-start justify-between mb-6">
                        <motion.div 
                          className="relative"
                          animate={{
                            rotate: isOpen ? [0, 5, -5, 0] : 0,
                          }}
                          transition={{
                            duration: 0.5,
                          }}
                        >
                          {/* Círculo de energia */}
                          <motion.div 
                            className="absolute -inset-4 rounded-full"
                            style={{ 
                              background: `radial-gradient(circle at center, ${colors.teal}20, transparent)`,
                            }}
                            animate={{
                              scale: [1, 1.3, 1],
                              opacity: [0.3, 0, 0.3],
                            }}
                            transition={{
                              duration: 3,
                              delay: index * 0.2,
                              repeat: Infinity,
                            }}
                          />
                          
                          {/* Ícone principal */}
                          <div className="relative z-10">
                            {element.shape}
                          </div>
                        </motion.div>

                        {/* Badge de conceito */}
                        <motion.div 
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{ 
                            backgroundColor: isOpen ? colors.teal : `${colors.teal}10`,
                            color: isOpen ? colors.cream : colors.teal,
                          }}
                          animate={{
                            scale: isOpen ? [1, 1.05, 1] : 1,
                          }}
                          transition={{
                            duration: 2,
                            repeat: isOpen ? Infinity : 0,
                          }}
                        >
                          {element.concept}
                        </motion.div>
                      </div>

                      {/* Título e badges */}
                      <div className="mb-4">
                        <h3 className="text-xl font-semibold mb-2" style={{ color: colors.navy }}>
                          {service.title}
                        </h3>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          <span 
                            className="px-2 py-1 text-xs font-medium rounded-full"
                            style={{ 
                              backgroundColor: `${colors.sage}15`,
                              color: colors.sage,
                            }}
                          >
                            {service.badge}
                          </span>
                        </div>
                      </div>

                      {/* Preview da descrição (quando fechado) */}
                      {!isOpen && (
                        <motion.p 
                          className="text-sm line-clamp-2"
                          style={{ color: `${colors.navy}99` }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          {service.full.substring(0, 100)}...
                        </motion.p>
                      )}

                      {/* Indicador de expandir */}
                      <motion.div 
                        className="absolute bottom-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${colors.teal}10` }}
                        animate={{
                          rotate: isOpen ? 180 : 0,
                          backgroundColor: isOpen ? `${colors.teal}20` : `${colors.teal}10`,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg 
                          width="16" 
                          height="16" 
                          viewBox="0 0 16 16" 
                          fill="none" 
                          stroke={colors.teal}
                          strokeWidth="2"
                        >
                          <path d="M4 6L8 10L12 6" strokeLinecap="round"/>
                        </svg>
                      </motion.div>
                    </div>

                    {/* Conteúdo expandido */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="p-8 pt-0 border-t" style={{ borderColor: `${colors.navy}10` }}>
                            {/* Linha de crescimento */}
                            <motion.div 
                              className="w-16 h-px mb-6"
                              style={{ background: `linear-gradient(90deg, ${colors.sage}, transparent)` }}
                              initial={{ width: 0 }}
                              animate={{ width: 64 }}
                              transition={{ duration: 0.5 }}
                            />

                            {/* Descrição completa */}
                            <motion.p 
                              className="text-sm leading-relaxed mb-6"
                              style={{ color: `${colors.navy}99` }}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 }}
                            >
                              {service.full}
                            </motion.p>

                            {/* Tags */}
                            <motion.div 
                              className="flex flex-wrap gap-2 mb-6"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.2 }}
                            >
                              {service.tags.map((tag, i) => (
                                <TagPill key={tag} label={tag} index={i} />
                              ))}
                            </motion.div>

                            {/* CTA */}
                            <motion.a
                              href={SITE.whatsapp}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group relative inline-flex items-center gap-3 px-6 py-3 overflow-hidden rounded-full"
                              style={{ 
                                background: `linear-gradient(135deg, ${colors.teal}, ${colors.sage})`,
                                color: colors.cream,
                              }}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.3 }}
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
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                                  <path d="M3 8H13M13 8L10 5M13 8L10 11" strokeLinecap="round"/>
                                </svg>
                                Agendar Consulta
                              </span>
                            </motion.a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Elementos decorativos de crescimento */}
                    <motion.div 
                      className="absolute -bottom-2 -left-2 w-12 h-12 opacity-20"
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 8,
                        delay: index * 0.2,
                        repeat: Infinity,
                      }}
                    >
                      <svg viewBox="0 0 30 30" fill="none" stroke={colors.sage} strokeWidth="1.2">
                        <path d="M15 5L23 12L15 19L7 12L15 5Z" />
                      </svg>
                    </motion.div>
                  </motion.div>

                  {/* Conexão entre cards */}
                  {index < SERVICES.length - 1 && index % 2 === 0 && (
                    <motion.div 
                      className="absolute -right-3 top-1/2 w-6 h-6 hidden md:block"
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <svg viewBox="0 0 20 20" fill="none" stroke={colors.sage} strokeWidth="1.2" opacity="0.3">
                        <path d="M10 2L14 7L10 12L6 7L10 2Z" />
                      </svg>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Elemento de encerramento */}
          <motion.div 
            className="flex flex-col items-center mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="w-px h-12 mb-4"
              style={{ background: `linear-gradient(to bottom, transparent, ${colors.sage}, transparent)` }}
              animate={{
                height: ['40px', '60px', '40px'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />
            <div className="flex gap-2">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={`dot-${i}`}
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: colors.sage }}
                  animate={{
                    scale: [1, 1.8, 1],
                    opacity: [0.3, 0.8, 0.3],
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
        </div>
      </section>

      <CtaBanner />
    </>
  );
}