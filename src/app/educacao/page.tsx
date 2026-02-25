"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PageHero, CtaBanner } from "@/components/ui";
import { SITE } from "@/lib/data";

// Paleta de cores
const colors = {
  navy: "#0B2B40",
  teal: "#2A7A6E",
  sage: "#B8925A",
  cream: "#F5E6D3",
  earth: "#8B5A2B"
};

// Ícones SVG para cada item (sem emojis)
const items = [
  { 
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="8" r="4"/>
        <path d="M5 18C5 15 8 12 12 12C16 12 19 15 19 18" strokeLinecap="round"/>
        <path d="M16 4L20 2M8 4L4 2" strokeLinecap="round"/>
        <path d="M12 4V8" strokeLinecap="round"/>
      </svg>
    ), 
    title: "Congressos Nacionais", 
    text: "Participação nos principais congressos brasileiros de psiquiatria, psicologia e saúde mental.",
    concept: "EXPANSÃO",
    gradient: `linear-gradient(135deg, ${colors.teal}10, ${colors.sage}10)`,
    pattern: "radial-gradient(circle at 30% 40%, #2A7A6E15, transparent 70%)",
  },
  { 
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4H20V16H4V4Z" strokeLinecap="round"/>
        <path d="M8 20H16" strokeLinecap="round"/>
        <path d="M12 16V20" strokeLinecap="round"/>
        <circle cx="12" cy="10" r="2" fill="currentColor" fillOpacity="0.2"/>
      </svg>
    ), 
    title: "Formação Contínua", 
    text: "Investimento constante em capacitação técnica e atualização dos protocolos baseados em evidências.",
    concept: "ENRAIZAMENTO",
    gradient: `linear-gradient(135deg, ${colors.sage}10, ${colors.navy}10)`,
    pattern: "radial-gradient(circle at 60% 70%, #B8925A15, transparent 70%)",
  },
  { 
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="8"/>
        <path d="M12 4V20M4 12H20" strokeLinecap="round" strokeOpacity="0.5"/>
        <path d="M7 7L17 17M17 7L7 17" strokeLinecap="round" strokeOpacity="0.3"/>
      </svg>
    ), 
    title: "Eventos Internacionais", 
    text: "Presença em eventos internacionais de referência em psiquiatria e psicoterapia.",
    concept: "FLORESCIMENTO",
    gradient: `linear-gradient(135deg, ${colors.navy}10, ${colors.teal}10)`,
    pattern: "radial-gradient(circle at 40% 50%, #2A7A6E15, #B8925A15, transparent 80%)",
  },
];

// Dados de eventos (simulados)
const events = [
  { year: "2024", event: "Congresso Brasileiro de Psiquiatria", location: "São Paulo", status: "presente" },
  { year: "2024", event: "Simpósio Internacional de Psicoterapia", location: "Lisboa", status: "presente" },
  { year: "2023", event: "Jornada de Neuropsicologia", location: "Brasília", status: "presente" },
  { year: "2023", event: "Congresso Mundial de Saúde Mental", location: "Buenos Aires", status: "presente" },
  { year: "2022", event: "Encontro de Terapias Cognitivas", location: "Rio de Janeiro", status: "presente" },
];

export default function EducacaoPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <>
      <PageHero
        breadcrumb="Educação Continuada"
        title="Educação Continuada"
        subtitle="Acreditamos que a ciência está em constante movimento. Estamos sempre presentes nos principais congressos e eventos da área."
      />

      <section className="py-24 px-10 relative overflow-hidden" style={{ backgroundColor: colors.cream }}>
        {/* Fundo orgânico sofisticado */}
        <div className="absolute inset-0">
          {/* Camadas de luz */}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={`light-${i}`}
              className="absolute rounded-full"
              style={{
                width: 300 + i * 200,
                height: 300 + i * 200,
                left: `${10 + i * 25}%`,
                top: `${15 + i * 20}%`,
                background: `radial-gradient(circle at center, ${i % 2 === 0 ? colors.teal : colors.sage}08, transparent)`,
                filter: 'blur(50px)',
              }}
              animate={{
                x: [0, 30, 0],
                y: [0, -20, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 10 + i * 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Linhas de crescimento elegantes */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            {[...Array(4)].map((_, i) => (
              <motion.path
                key={`line-${i}`}
                d={`M0,${200 + i * 150} Q400,${150 + i * 150} 800,${200 + i * 150} T1600,${200 + i * 150}`}
                stroke={colors.sage}
                strokeWidth="1"
                strokeOpacity="0.08"
                fill="none"
                animate={{
                  d: [
                    `M0,${200 + i * 150} Q400,${150 + i * 150} 800,${200 + i * 150} T1600,${200 + i * 150}`,
                    `M0,${200 + i * 150} Q400,${250 + i * 150} 800,${200 + i * 150} T1600,${150 + i * 150}`,
                    `M0,${200 + i * 150} Q400,${150 + i * 150} 800,${200 + i * 150} T1600,${200 + i * 150}`,
                  ]
                }}
                transition={{
                  duration: 12,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              />
            ))}
          </svg>

          {/* Partículas de conhecimento */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-1 h-1 rounded-full"
              style={{
                backgroundColor: i % 3 === 0 ? colors.teal : colors.sage,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0, 20, 0],
                x: [0, 10, -10, 5, 0],
                scale: [0, 1, 0],
                opacity: [0, 0.3, 0],
              }}
              transition={{
                duration: 5 + i,
                delay: i * 0.2,
                repeat: Infinity,
              }}
            />
          ))}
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
                Conhecimento em movimento
              </span>
              <motion.div 
                className="h-px w-12" 
                style={{ backgroundColor: colors.teal }}
                animate={{ scaleX: [1, 1.5, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              />
            </div>
            <h2 className="font-cormorant text-4xl lg:text-5xl font-light" style={{ color: colors.navy }}>
              O saber que
              <motion.span 
                className="block text-5xl lg:text-6xl mt-2" 
                style={{ color: colors.sage }}
                animate={{ 
                  x: [-2, 2, -2],
                  textShadow: [
                    `0 0 0px ${colors.sage}`,
                    `0 0 20px ${colors.sage}`,
                    `0 0 0px ${colors.sage}`,
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                floresce continuamente
              </motion.span>
            </h2>
          </motion.div>

          {/* Cards de pilares */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {items.map((item, index) => (
              <motion.div
                key={item.title}
                className="group relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div 
                  className="relative p-8 rounded-3xl overflow-hidden h-full"
                  style={{ 
                    background: item.gradient,
                    border: `1px solid ${colors.navy}15`,
                    boxShadow: `0 10px 30px -15px ${colors.navy}`,
                  }}
                >
                  {/* Padrão de fundo */}
                  <motion.div 
                    className="absolute inset-0 opacity-30"
                    style={{ background: item.pattern }}
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 2, -2, 0],
                    }}
                    transition={{
                      duration: 6,
                      delay: index * 0.2,
                      repeat: Infinity,
                    }}
                  />

                  {/* Ícone com efeito */}
                  <motion.div 
                    className="relative mb-6 flex justify-center"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {/* Círculo de energia */}
                    <motion.div 
                      className="absolute inset-0 rounded-full"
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
                    
                    <div className="relative z-10" style={{ color: colors.teal }}>
                      {item.icon}
                    </div>
                  </motion.div>

                  {/* Conceito */}
                  <motion.div 
                    className="text-center mb-3"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 3, delay: index * 0.2, repeat: Infinity }}
                  >
                    <span className="text-xs tracking-[4px] font-light" style={{ color: colors.sage }}>
                      {item.concept}
                    </span>
                  </motion.div>

                  {/* Título */}
                  <h3 className="text-xl font-semibold text-center mb-3" style={{ color: colors.navy }}>
                    {item.title}
                  </h3>

                  {/* Descrição */}
                  <p className="text-sm text-center leading-relaxed" style={{ color: `${colors.navy}99` }}>
                    {item.text}
                  </p>

                  {/* Elemento decorativo */}
                  <motion.div 
                    className="absolute -bottom-2 -right-2 w-12 h-12 opacity-20"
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
                </div>

                {/* Conexão entre cards */}
                {index < items.length - 1 && (
                  <motion.div 
                    className="absolute -right-4 top-1/2 w-8 h-8 hidden md:block"
                    animate={{
                      rotate: [0, 360],
                      x: [0, 5, 0],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke={colors.sage} strokeWidth="1.2" opacity="0.3">
                      <path d="M12 4L16 10L12 16L8 10L12 4Z" />
                    </svg>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Timeline de eventos */}
          <motion.div 
            ref={ref}
            className="mb-24"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center mb-12">
              <h3 className="font-cormorant text-3xl font-light mb-3" style={{ color: colors.navy }}>
                Presença em eventos
              </h3>
              <div className="flex justify-center gap-2">
                {[...Array(3)].map((_, i) => (
                  <motion.div 
                    key={i}
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: colors.sage }}
                    animate={{
                      scale: [1, 1.5, 1],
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
            </div>

            <div className="relative">
              {/* Linha do tempo central */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full" 
                   style={{ background: `linear-gradient(to bottom, transparent, ${colors.sage}, transparent)` }} />

              {events.map((event, index) => (
                <motion.div
                  key={index}
                  className={`relative flex items-center gap-8 mb-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {/* Marcador na linha do tempo */}
                  <motion.div 
                    className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full z-10"
                    style={{ 
                      backgroundColor: colors.cream,
                      border: `2px solid ${colors.sage}`,
                    }}
                    animate={{
                      scale: [1, 1.3, 1],
                    }}
                    transition={{
                      duration: 2,
                      delay: index * 0.2,
                      repeat: Infinity,
                    }}
                  />

                  {/* Conteúdo do evento */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <motion.div 
                      className="p-6 rounded-2xl"
                      style={{ 
                        backgroundColor: `${colors.cream}`,
                        border: `1px solid ${colors.navy}15`,
                        boxShadow: `0 5px 15px -10px ${colors.navy}`,
                      }}
                      whileHover={{ 
                        y: -5,
                        boxShadow: `0 15px 30px -15px ${colors.teal}`,
                        borderColor: colors.teal,
                      }}
                    >
                      <span className="text-sm font-semibold" style={{ color: colors.teal }}>
                        {event.year}
                      </span>
                      <h4 className="text-base font-medium mt-1 mb-2" style={{ color: colors.navy }}>
                        {event.event}
                      </h4>
                      <p className="text-xs" style={{ color: `${colors.navy}70` }}>
                        {event.location}
                      </p>
                      
                      {/* Badge de status */}
                      <motion.div 
                        className="inline-flex items-center gap-1 mt-3 px-2 py-1 rounded-full text-xs"
                        style={{ 
                          backgroundColor: `${colors.sage}15`,
                          color: colors.sage,
                        }}
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                          <circle cx="4" cy="4" r="2" fill={colors.sage} />
                        </svg>
                        {event.status}
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Espaço vazio para o outro lado */}
                  <div className="w-5/12" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Galeria em preparação - versão sofisticada */}
          <motion.div 
            className="relative rounded-3xl overflow-hidden"
            style={{ 
              background: `linear-gradient(135deg, ${colors.navy}, ${colors.teal})`,
              boxShadow: `0 20px 40px -20px ${colors.navy}`,
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Elementos decorativos */}
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full">
                <pattern id="gallery-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <circle cx="20" cy="20" r="2" fill={colors.cream} />
                </pattern>
                <rect x="0" y="0" width="100%" height="100%" fill="url(#gallery-pattern)" />
              </svg>

              {/* Formas orgânicas */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={`gallery-${i}`}
                  className="absolute rounded-full"
                  style={{
                    width: 100 + i * 50,
                    height: 100 + i * 50,
                    left: `${10 + i * 20}%`,
                    top: `${20 + i * 15}%`,
                    background: `radial-gradient(circle at center, ${colors.cream}20, transparent)`,
                    filter: 'blur(30px)',
                  }}
                  animate={{
                    x: [0, 20, 0],
                    y: [0, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 8 + i,
                    repeat: Infinity,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 p-16 text-center">
              <motion.div 
                className="flex justify-center mb-6"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <svg width="60" height="60" viewBox="0 0 60 60" fill="none" stroke={colors.cream} strokeWidth="1.5">
                  <circle cx="30" cy="30" r="12" strokeDasharray="4 3"/>
                  <circle cx="30" cy="30" r="20" strokeDasharray="6 4" strokeOpacity="0.5"/>
                  <path d="M30 10V50M10 30H50" strokeOpacity="0.3"/>
                </svg>
              </motion.div>

              <h3 className="font-cormorant text-3xl font-light mb-4" style={{ color: colors.cream }}>
                Galeria em florescimento
              </h3>

              <p className="text-sm max-w-2xl mx-auto mb-8" style={{ color: `${colors.cream}80` }}>
                Letícia e Nayara estão organizando a galeria completa de congressos, eventos e formações. 
                Em breve você encontrará aqui todos os registros desse caminho de conhecimento.
              </p>

              <motion.a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 px-8 py-4 overflow-hidden rounded-full"
                style={{ 
                  backgroundColor: colors.cream,
                  color: colors.navy,
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div 
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(90deg, transparent, ${colors.teal}30, transparent)` }}
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative z-10 flex items-center gap-2 text-sm font-medium">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor">
                    <circle cx="9" cy="9" r="5"/>
                    <path d="M13 5L13.01 4.99" strokeLinecap="round"/>
                  </svg>
                  Acompanhar no Instagram
                </span>
              </motion.a>
            </div>

            {/* Elementos decorativos nas bordas */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`edge-${i}`}
                className="absolute w-6 h-6"
                style={{
                  left: i < 3 ? '10%' : 'auto',
                  right: i >= 3 ? '10%' : 'auto',
                  top: i % 2 === 0 ? '10%' : 'auto',
                  bottom: i % 2 === 1 ? '10%' : 'auto',
                }}
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 10,
                  delay: i * 0.3,
                  repeat: Infinity,
                }}
              >
                <svg viewBox="0 0 20 20" fill="none" stroke={colors.cream} strokeWidth="1.2" opacity="0.3">
                  <path d="M10 2L14 7L10 12L6 7L10 2Z" />
                </svg>
              </motion.div>
            ))}
          </motion.div>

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
                  key={`footer-${i}`}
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