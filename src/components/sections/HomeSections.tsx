"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { SITE, SERVICES, CLINICS, PROCESS_STEPS } from "@/lib/data";
import { SectionTag, SectionHeading } from "@/components/ui";
import Image from "next/image";

// Paleta de cores consistente com o Hero
const colors = {
  navy: "#0B2B40",
  teal: "#2A7A6E",
  sage: "#B8925A",
  cream: "#F5E6D3",
  earth: "#8B5A2B"
};

// ─── TRUST BAR ───────────────────────────────────────────────────────────────
// ─── TRUST BAR ───────────────────────────────────────────────────────────────
export function TrustBar() {
  const items = [
    { title: "Clínica Integrada", sub: "Medicina + Psicoterapia", concept: "SEMENTE" },
    { title: "Baseado em Evidências", sub: "Protocolos científicos", concept: "BROTO" },
    { title: "Todas as Idades", sub: "Crianças, adolescentes e adultos", concept: "FLOR" },
    { title: "3 Unidades", sub: "Asa Norte · Park Sul · Planaltina", concept: "FOLHA" },
    { title: "Sigilo Garantido", sub: "Ética e confidencialidade", concept: "FRUTO" },
  ];

  // Ícones em SVG para cada conceito - mais orgânicos
  const getIcon = (concept: string) => {
    switch(concept) {
      case "SEMENTE":
        return (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="14" cy="14" r="6" stroke={colors.teal} strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
            <path d="M14 8V20M8 14H20" stroke={colors.teal} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.8" />
            <circle cx="14" cy="14" r="2" stroke={colors.sage} strokeWidth="1" fill="none" />
          </svg>
        );
      case "BROTO":
        return (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 6V22M14 6C10 10 10 16 14 20M14 6C18 10 18 16 14 20" stroke={colors.sage} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M10 18L14 22L18 18" stroke={colors.teal} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.8" />
          </svg>
        );
      case "FLOR":
        return (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 6L16 11L21 12L17 16L18 21L14 18L10 21L11 16L7 12L12 11L14 6Z" stroke={colors.teal} strokeWidth="1.5" fill="none" />
            <circle cx="14" cy="14" r="2" stroke={colors.sage} strokeWidth="1" fill="none" />
          </svg>
        );
      case "FOLHA":
        return (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 7C10 11 10 17 14 21C18 17 18 11 14 7Z" stroke={colors.sage} strokeWidth="1.5" fill="none" />
            <path d="M14 15V23" stroke={colors.teal} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.8" />
            <path d="M11 19L14 22L17 19" stroke={colors.teal} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.8" />
          </svg>
        );
      case "FRUTO":
        return (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="14" cy="13" r="6" stroke={colors.teal} strokeWidth="1.5" fill="none" />
            <path d="M10 19L12 17M18 19L16 17" stroke={colors.sage} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M14 7V9" stroke={colors.sage} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative overflow-hidden"
      style={{ backgroundColor: colors.navy }}
    >
      {/* Camada de solo/terra */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-full h-12" 
             style={{ background: `linear-gradient(to top, ${colors.earth}30, transparent)` }} />
      </div>

      {/* Elementos de fundo - caules e folhas */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`stem-${i}`}
            className="absolute bottom-0"
            style={{
              left: `${5 + i * 12}%`,
              width: '1px',
              height: '40px',
              background: `linear-gradient(to top, ${colors.sage}40, transparent)`,
            }}
            animate={{
              height: ['40px', '60px', '40px'],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 4,
              delay: i * 0.3,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Conteúdo principal */}
      <div className="relative z-10 max-w-[1240px] mx-auto">
        {/* Linha de crescimento superior com folhas */}
        <div className="relative h-8">
          <motion.div 
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${colors.sage}, ${colors.teal}, ${colors.sage}, transparent)` }}
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          
          {/* Folhas decorativas */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`leaf-top-${i}`}
              className="absolute -top-2"
              style={{ left: `${10 + i * 20}%` }}
              animate={{
                y: [0, -3, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 3,
                delay: i * 0.3,
                repeat: Infinity,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={colors.sage} strokeWidth="1" opacity="0.4">
                <path d="M8 2L12 6L8 10L4 6L8 2Z" />
              </svg>
            </motion.div>
          ))}
        </div>

        {/* Grid de itens */}
        <div className="grid grid-cols-5 gap-2 py-8 px-6">
          {items.map((item, i) => (
            <motion.div 
              key={i} 
              className="flex flex-col items-center text-center group relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
            >
              {/* Haste de conexão com o solo */}
              <motion.div 
                className="absolute -top-4 w-px h-4"
                style={{ background: `linear-gradient(to bottom, ${colors.sage}40, transparent)` }}
                animate={{
                  height: ['16px', '24px', '16px'],
                }}
                transition={{
                  duration: 2.5,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              />

              {/* Container do ícone com efeito de solo */}
              <motion.div 
                className="relative mb-3"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Círculo de terra/solo */}
                <motion.div 
                  className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-1 rounded-full"
                  style={{ backgroundColor: `${colors.earth}40` }}
                  animate={{
                    width: ['32px', '40px', '32px'],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                />

                {/* Camadas de crescimento */}
                <motion.div 
                  className="absolute inset-0 rounded-full"
                  style={{ 
                    background: `radial-gradient(circle at center, ${colors.teal}30, transparent)`,
                  }}
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    delay: i * 0.3,
                    repeat: Infinity,
                  }}
                />

                {/* Ícone principal */}
                <motion.div 
                  className="relative z-10 w-14 h-14 flex items-center justify-center"
                  animate={{ 
                    y: [0, -2, 0],
                  }}
                  transition={{ 
                    duration: 3,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                >
                  {getIcon(item.concept)}
                </motion.div>

                {/* Partículas de pólen/sementes */}
                {[...Array(2)].map((_, j) => (
                  <motion.div
                    key={`pollen-${i}-${j}`}
                    className="absolute w-1 h-1 rounded-full"
                    style={{ backgroundColor: colors.sage }}
                    animate={{
                      y: [0, -10, 0],
                      x: [0, j % 2 === 0 ? 5 : -5, 0],
                      opacity: [0, 0.5, 0],
                      scale: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      delay: i * 0.3 + j * 0.5,
                      repeat: Infinity,
                    }}
                  />
                ))}
              </motion.div>

              {/* Texto */}
              <div>
                <motion.strong 
                  className="block text-sm font-semibold mb-1"
                  style={{ color: colors.cream }}
                  animate={{ 
                    y: [0, -1, 0],
                  }}
                  transition={{ 
                    duration: 2.5,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                >
                  {item.title}
                </motion.strong>
                
                <span className="text-xs block" style={{ color: `${colors.cream}70` }}>
                  {item.sub}
                </span>
                
                {/* Conceito com linha decorativa */}
                <motion.div 
                  className="flex items-center justify-center gap-1 mt-1"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                >
                  <motion.div 
                    className="w-2 h-px"
                    style={{ backgroundColor: colors.sage }}
                  />
                  <span className="text-[0.5rem] uppercase tracking-wider" style={{ color: colors.sage }}>
                    {item.concept}
                  </span>
                  <motion.div 
                    className="w-2 h-px"
                    style={{ backgroundColor: colors.sage }}
                  />
                </motion.div>
              </div>

              {/* Folha decorativa que aparece no hover */}
              <motion.div
                className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                animate={{
                  rotate: [0, 45, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={colors.sage} strokeWidth="1.2">
                  <path d="M8 2L12 6L8 10L4 6L8 2Z" />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Linha de crescimento inferior */}
        <div className="relative h-8">
          <motion.div 
            className="absolute bottom-0 left-0 right-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${colors.teal}, ${colors.sage}, ${colors.teal}, transparent)` }}
            animate={{
              x: ['100%', '-100%'],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          
          {/* Raízes decorativas */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`root-${i}`}
              className="absolute bottom-0"
              style={{ left: `${10 + i * 20}%` }}
              animate={{
                height: [8, 12, 8],
                y: [0, 2, 0],
              }}
              transition={{
                duration: 3,
                delay: i * 0.3,
                repeat: Infinity,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={colors.earth} strokeWidth="1" opacity="0.3">
                <path d="M10 0V10M10 10L6 6M10 10L14 6" />
              </svg>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Partículas flutuantes */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`float-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -15, 0],
              x: [0, 5, -5, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 5 + i,
              delay: i * 0.5,
              repeat: Infinity,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke={colors.sage} strokeWidth="0.8">
              <circle cx="6" cy="6" r="2" strokeDasharray="2 1" />
            </svg>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── AUDIENCE ─────────────────────────────────────────────────────────────────
const AUDIENCE = [
  {
    id: "familia",
    num: "01",
    title: "Para a Família",
    text: "Informações, orientações e suporte para famílias que buscam acolhimento e desenvolvimento para quem amam.",
    concept: "SEMENTE",
    gradient: `linear-gradient(135deg, ${colors.earth}, ${colors.teal})`,
    modal: {
      title: "Para a Família",
      sub: "Informações e suporte para quem cuida de quem ama.",
      body: [
        "A Floresce é um parceiro da sua família. Sabemos que buscar ajuda para quem amamos exige coragem e informação. Nossa equipe orienta os pais e responsáveis em cada etapa, com transparência e acolhimento.",
        "Oferecemos também grupos de psicoeducação para famílias e atendemos dúvidas sobre o processo terapêutico dos seus filhos.",
      ],
      cta: { label: "Falar com a equipe", href: SITE.whatsapp, external: true },
    },
  },
  {
    id: "profissionais",
    num: "02",
    title: "Para Profissionais",
    text: "Conheça nosso modelo interdisciplinar, oportunidades de parceria e educação continuada.",
    concept: "BROTO",
    gradient: `linear-gradient(135deg, ${colors.teal}, ${colors.sage})`,
    modal: {
      title: "Para Profissionais",
      sub: "Parceria, interdisciplinaridade e educação continuada.",
      body: [
        "A Floresce valoriza o trabalho interdisciplinar. Nosso modelo integra medicina, psicologia, nutrição e musicoterapia em torno do mesmo paciente.",
        "Conheça nossas oportunidades de supervisão, parcerias e presença em congressos da área.",
      ],
      cta: { label: "Ver Educação Continuada →", href: "/educacao", external: false },
    },
  },
  {
    id: "pacientes",
    num: "03",
    title: "Para Pacientes",
    text: "Acompanhamento individualizado com plano terapêutico integrado e um espaço seguro para o seu crescimento.",
    concept: "FLOR",
    gradient: `linear-gradient(135deg, ${colors.sage}, ${colors.teal})`,
    modal: {
      title: "Para Pacientes",
      sub: "Cuidado individualizado, integrado e acolhedor.",
      body: [
        "Na Floresce, cada pessoa é acolhida com respeito e escuta. Seu plano de cuidado é construído de forma individualizada, considerando sua história e necessidades.",
        "Diferentes especialistas trabalham juntos pensando em você como um todo — esse é o nosso diferencial.",
      ],
      cta: { label: "Agendar Primeira Consulta", href: SITE.whatsapp, external: true },
    },
  },
];

export function AudienceSection() {
  const [active, setActive] = useState<string | null>(null);
  const modal = AUDIENCE.find((a) => a.id === active)?.modal;

  // Ícone SVG para cada conceito
  const getConceptIcon = (concept: string, index: number) => {
    switch(concept) {
      case "SEMENTE":
        return (
          <motion.svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, delay: index * 0.2, repeat: Infinity }}
          >
            <circle cx="12" cy="12" r="6" stroke={colors.teal} strokeWidth="1.2" fill="none" />
            <path d="M12 6V18M6 12H18" stroke={colors.teal} strokeWidth="1.2" strokeLinecap="round" />
          </motion.svg>
        );
      case "BROTO":
        return (
          <motion.svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3, delay: index * 0.2, repeat: Infinity }}
          >
            <path d="M12 4V20M12 4C8 8 8 12 12 16M12 4C16 8 16 12 12 16" stroke={colors.sage} strokeWidth="1.2" strokeLinecap="round" />
          </motion.svg>
        );
      case "FLOR":
        return (
          <motion.svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
            animate={{ scale: [1, 1.1, 1], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 4, delay: index * 0.2, repeat: Infinity }}
          >
            <path d="M12 2L14 7L19 8L15 12L16 18L12 15L8 18L9 12L5 8L10 7L12 2Z" stroke={colors.teal} strokeWidth="1.2" fill="none" />
          </motion.svg>
        );
      default:
        return null;
    }
  };

  return (
    <section className="py-24 px-10 relative overflow-hidden" style={{ backgroundColor: colors.cream }}>
      {/* Fundo com textura orgânica */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <pattern id="dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
            <circle cx="15" cy="15" r="1" fill={colors.navy} />
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="max-w-[1240px] mx-auto relative z-10">
        <motion.div 
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionTag style={{ color: colors.teal }}>Para quem é a Floresce</SectionTag>
          <SectionHeading style={{ color: colors.navy }}>
            Cuidado especializado<br />para cada fase da vida
          </SectionHeading>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AUDIENCE.map((col, index) => (
            <motion.div
              key={col.id}
              className="relative cursor-pointer group"
              onClick={() => setActive(col.id)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="bg-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
                {/* Camada de crescimento */}
                <motion.div 
                  className="absolute inset-0"
                  style={{ background: col.gradient, opacity: 0.1 }}
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 5,
                    delay: index * 0.2,
                    repeat: Infinity,
                  }}
                />

                {/* Barra superior animada */}
                <motion.div 
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: `linear-gradient(90deg, ${colors.teal}, ${colors.sage})` }}
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                />

                {/* Ícone animado */}
                <motion.div 
                  className="mb-6 flex justify-center"
                  animate={{ 
                    y: [0, -3, 0],
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                >
                  {getConceptIcon(col.concept, index)}
                </motion.div>

                {/* Número decorativo */}
                <motion.div 
                  className="font-cormorant text-[4rem] font-medium absolute bottom-2 right-4"
                  style={{ color: `${colors.navy}08` }}
                  animate={{ 
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ 
                    duration: 5,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                >
                  {col.num}
                </motion.div>

                {/* Conceito */}
                <motion.div 
                  className="text-center mb-4"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, delay: index * 0.2, repeat: Infinity }}
                >
                  <span className="text-xs tracking-[3px] font-light" style={{ color: colors.teal }}>
                    {col.concept}
                  </span>
                </motion.div>

                <h3 className="text-xl font-semibold text-center mb-3" style={{ color: colors.navy }}>{col.title}</h3>
                <p className="text-sm leading-relaxed text-center mb-6" style={{ color: `${colors.navy}99` }}>{col.text}</p>
                
                <motion.div 
                  className="flex justify-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.span 
                    className="inline-flex items-center gap-2 text-sm font-medium border-b pb-0.5 cursor-pointer"
                    style={{ color: colors.teal, borderColor: colors.teal }}
                    animate={{ gap: [8, 12, 8] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Saiba mais
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                      <path d="M6 12L10 8L6 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.span>
                </motion.div>
              </div>

              {/* Elementos decorativos de crescimento */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute -z-10"
                  style={{
                    left: `${20 + i * 30}%`,
                    bottom: -10,
                  }}
                  animate={{
                    y: [0, -15, 0],
                    opacity: [0.1, 0.3, 0.1],
                  }}
                  transition={{
                    duration: 4,
                    delay: i * 0.3 + index * 0.2,
                    repeat: Infinity,
                  }}
                >
                  <svg width="20" height="30" viewBox="0 0 10 20" fill="none" stroke={colors.sage} strokeWidth="0.5">
                    <path d="M5 0V20M5 0C2 3 2 8 5 12M5 0C8 3 8 8 5 12" />
                  </svg>
                </motion.div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && modal && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={(e) => { if (e.target === e.currentTarget) setActive(null); }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="rounded-2xl p-10 max-w-[520px] w-full relative shadow-2xl overflow-hidden"
              style={{ backgroundColor: colors.cream }}
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -30 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Elementos decorativos */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full">
                  <pattern id="modal-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="1" fill={colors.navy} />
                  </pattern>
                  <rect x="0" y="0" width="100%" height="100%" fill="url(#modal-dots)" />
                </svg>
              </div>

              <motion.button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-sm hover:bg-opacity-80 transition-colors z-20"
                style={{ backgroundColor: `${colors.navy}10`, color: colors.navy }}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                ✕
              </motion.button>

              <h3 className="font-cormorant text-2xl font-medium mb-2" style={{ color: colors.navy }}>{modal.title}</h3>
              <p className="text-sm mb-6" style={{ color: `${colors.navy}99` }}>{modal.sub}</p>
              
              {modal.body.map((p, i) => (
                <motion.p 
                  key={i} 
                  className="text-sm leading-relaxed mb-4"
                  style={{ color: colors.navy }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  {p}
                </motion.p>
              ))}

              <motion.div
                className="mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {modal.cta.external ? (
                  <motion.a 
                    href={modal.cta.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white text-sm font-medium px-6 py-3 rounded-lg transition-all"
                    style={{ backgroundColor: colors.teal }}
                    whileHover={{ scale: 1.05, backgroundColor: colors.sage }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {modal.cta.label}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                      <path d="M6 12L10 8L6 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.a>
                ) : (
                  <Link href={modal.cta.href} onClick={() => setActive(null)}>
                    <motion.span 
                      className="inline-flex items-center gap-2 text-white text-sm font-medium px-6 py-3 rounded-lg transition-all cursor-pointer"
                      style={{ backgroundColor: colors.teal }}
                      whileHover={{ scale: 1.05, backgroundColor: colors.sage }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {modal.cta.label}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                        <path d="M6 12L10 8L6 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.span>
                  </Link>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── ABOUT PREVIEW ────────────────────────────────────────────────────────────
// ─── ABOUT PREVIEW ────────────────────────────────────────────────────────────
export function AboutPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-24 px-10 relative overflow-hidden" style={{ backgroundColor: colors.navy }}>
      {/* Elementos decorativos de crescimento - MAIS ORGÂNICOS */}
      <div className="absolute inset-0">
        {/* Linhas de crescimento como raízes */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + i * 15}%`,
              top: 0,
              height: '100%',
              width: '1px',
              background: `linear-gradient(to bottom, transparent, ${colors.sage}20, transparent)`,
            }}
            animate={{
              scaleY: [0.8, 1.2, 0.8],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 5,
              delay: i * 0.3,
              repeat: Infinity,
            }}
          />
        ))}

        {/* Elementos flutuantes - sementes/folhas */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, -20, 0],
              rotate: [0, 180, 360],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          >
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke={colors.sage} strokeWidth="0.8">
              <path d="M15 5L25 15L15 25L5 15L15 5Z" />
            </svg>
          </motion.div>
        ))}
      </div>

      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Lado esquerdo - Imagem com efeito de florescimento */}
        <motion.div 
          className="relative"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Container principal com efeito de broto */}
          <div className="relative aspect-[4/5] w-full">
            {/* Camadas de pétalas/energia */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-[40%_60%_30%_70%/30%_50%_50%_70%]"
                style={{
                  background: `radial-gradient(circle at center, ${i % 2 === 0 ? colors.teal : colors.sage}${20 - i * 2}, transparent)`,
                  scale: 1 + i * 0.12,
                }}
                animate={{
                  scale: [1 + i * 0.12, 1.2 + i * 0.12, 1 + i * 0.12],
                  rotate: [0, 10, -10, 0],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 6,
                  delay: i * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* Imagem principal - LOGO FLORESCE2 */}
            <motion.div 
              className="absolute inset-0 rounded-[40%_60%_30%_70%/30%_50%_50%_70%] overflow-hidden shadow-2xl"
              animate={{
                boxShadow: [
                  `0 20px 40px -20px ${colors.teal}`,
                  `0 40px 60px -20px ${colors.teal}`,
                  `0 20px 40px -20px ${colors.teal}`,
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              {/* Overlay com gradiente suave */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal/20 to-sage/20 mix-blend-overlay z-10" />
              
              <Image
                src="/images/FLORESCE2.png"
                alt="Floresce Logo"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 90vw, 45vw"
                priority
              />
            </motion.div>

            {/* Elementos decorativos - pétalas ao redor */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-12 h-12"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `rotate(${i * 45}deg) translateY(-180%) rotate(0deg)`,
                }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.5, 0.2],
                  rotate: [`${i * 45}deg`, `${i * 45 + 10}deg`, `${i * 45}deg`],
                }}
                transition={{
                  duration: 4,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              >
                <svg viewBox="0 0 30 30" fill="none" stroke={colors.sage} strokeWidth="1">
                  <path d="M15 2L25 10L20 22L10 22L5 10L15 2Z" />
                </svg>
              </motion.div>
            ))}

            {/* Badge flutuante com efeito de crescimento */}
            <motion.div 
              className="absolute -bottom-4 -right-4 rounded-2xl px-8 py-5 text-center z-20"
              style={{ backgroundColor: colors.sage }}
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              whileHover={{ y: -5 }}
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <strong className="font-cormorant text-3xl text-white block leading-none">Brasília</strong>
                <span className="text-sm text-white/80 tracking-wide">Distrito Federal</span>
              </motion.div>
              
              {/* Linha decorativa */}
              <motion.div 
                className="absolute -top-1 left-1/2 w-8 h-px bg-white/50"
                animate={{ width: [8, 16, 8], left: ['50%', '50%', '50%'] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Lado direito - Texto com elementos visuais */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Elemento decorativo de haste */}
          <motion.div 
            className="absolute -left-8 top-0 w-px h-24"
            style={{ background: `linear-gradient(to bottom, ${colors.sage}, transparent)` }}
            animate={{ height: [24, 48, 24] }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {/* Badge de história com efeito */}
          <motion.div 
            className="flex items-center gap-3 mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <motion.div 
              className="h-px w-12"
              style={{ backgroundColor: colors.sage }}
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
            <span className="text-xs tracking-[3px] uppercase" style={{ color: `${colors.cream}80` }}>
              Nossa História
            </span>
            <motion.div 
              className="w-1 h-1 rounded-full"
              style={{ backgroundColor: colors.sage }}
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          {/* Título com efeito de crescimento */}
          <motion.h2 
            className="font-cormorant text-4xl lg:text-5xl font-light mb-6"
            style={{ color: colors.cream }}
            animate={{ 
              textShadow: [
                `0 0 0px ${colors.teal}`,
                `0 0 20px ${colors.teal}`,
                `0 0 0px ${colors.teal}`,
              ],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            Acolhimento que nasce
            <motion.span 
              className="block text-5xl lg:text-6xl mt-2"
              style={{ color: colors.sage }}
              animate={{ x: [-2, 2, -2] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              de um propósito claro
            </motion.span>
          </motion.h2>

          {/* Textos com fade sequencial */}
          <motion.div className="space-y-4 mb-8">
            {[
              "A Floresce nasceu da convergência de dois compromissos: a medicina psiquiátrica rigorosa de Letícia de Lara e a psicoterapia baseada em evidências de Nayara Calixto.",
              "Mais do que uma clínica, somos um espaço de cuidado onde medicina e psicoterapia dialogam de forma contínua, oferecendo ao paciente um olhar completo sobre sua saúde mental."
            ].map((text, index) => (
              <motion.p 
                key={index}
                className="text-base leading-relaxed"
                style={{ color: `${colors.cream}90` }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                {text}
              </motion.p>
            ))}
          </motion.div>

          {/* Fundadoras com design mais criativo */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
          >
            {[
              { initial: "L", name: "Letícia de Lara", role: "Médica Psiquiatra · CRM", icon: "🌱" },
              { initial: "N", name: "Nayara Calixto",  role: "Psicóloga · CRP", icon: "🌿" },
            ].map((f, i) => (
              <motion.div 
                key={f.initial}
                className="relative overflow-hidden rounded-xl p-4"
                style={{ 
                  background: `linear-gradient(135deg, ${colors.cream}08, ${colors.cream}15)`,
                  border: `1px solid ${colors.cream}20`,
                }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                {/* Elemento decorativo de fundo */}
                <motion.div
                  className="absolute -right-4 -bottom-4 text-4xl opacity-10"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                >
                  {f.icon}
                </motion.div>

                <div className="flex items-center gap-3">
                  <motion.div 
                    className="w-14 h-14 rounded-full flex items-center justify-center font-cormorant text-2xl font-semibold flex-shrink-0 relative"
                    style={{ backgroundColor: colors.teal, color: colors.cream }}
                    animate={{ 
                      scale: [1, 1.05, 1],
                      boxShadow: [
                        `0 0 0px ${colors.teal}`,
                        `0 0 15px ${colors.teal}`,
                        `0 0 0px ${colors.teal}`,
                      ],
                    }}
                    transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
                  >
                    {f.initial}
                    
                    {/* Anel de energia */}
                    <motion.div 
                      className="absolute inset-0 rounded-full"
                      style={{ border: `2px solid ${colors.sage}` }}
                      animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
                      transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                    />
                  </motion.div>
                  <div>
                    <strong className="block text-sm" style={{ color: colors.cream }}>{f.name}</strong>
                    <span className="text-xs" style={{ color: `${colors.cream}70` }}>{f.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA com efeito de broto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7 }}
          >
            <Link href="/sobre">
              <motion.span 
                className="group relative inline-flex items-center gap-3 text-sm font-medium px-8 py-4 rounded-lg transition-all cursor-pointer overflow-hidden"
                style={{ 
                  background: `linear-gradient(135deg, ${colors.cream}10, ${colors.cream}15)`,
                  border: `1px solid ${colors.cream}30`,
                  color: colors.cream 
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Elemento de crescimento no hover */}
                <motion.div 
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(90deg, transparent, ${colors.sage}30, transparent)` }}
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                />
                
                <span className="relative z-10">Conheça nossa equipe</span>
                <motion.svg 
                  className="relative z-10 w-4 h-4" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 16 16"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path d="M6 12L10 8L6 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </motion.svg>
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── SERVICES PREVIEW ─────────────────────────────────────────────────────────
// ─── SERVICES PREVIEW ─────────────────────────────────────────────────────────
export function ServicesPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // Elementos visuais para cada serviço - inspirados na natureza
  const serviceElements = [
    {
      concept: "SEMENTE",
      shape: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="8" stroke={colors.teal} strokeWidth="1.5" strokeDasharray="2 2" fill="none"/>
          <path d="M20 12V28M12 20H28" stroke={colors.sage} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      concept: "BROTO",
      shape: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 10V30M20 10C16 14 16 20 20 24M20 10C24 14 24 20 20 24" stroke={colors.teal} strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M15 25L20 30L25 25" stroke={colors.sage} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      concept: "FOLHA",
      shape: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 10C15 15 15 25 20 30C25 25 25 15 20 10Z" stroke={colors.teal} strokeWidth="1.5" fill="none"/>
          <path d="M20 20L20 35" stroke={colors.sage} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      concept: "FLOR",
      shape: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 10L23 17L31 18L25 24L27 32L20 28L13 32L15 24L9 18L17 17L20 10Z" stroke={colors.teal} strokeWidth="1.5" fill="none"/>
          <circle cx="20" cy="21" r="3" stroke={colors.sage} strokeWidth="1.5" fill="none"/>
        </svg>
      )
    },
    {
      concept: "FRUTO",
      shape: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="23" r="8" stroke={colors.teal} strokeWidth="1.5" fill="none"/>
          <path d="M20 10V15" stroke={colors.sage} strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M15 20L18 23L22 19" stroke={colors.sage} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      concept: "RAIZ",
      shape: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 10V30M20 10C15 12 12 17 12 22M20 10C25 12 28 17 28 22" stroke={colors.teal} strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M10 28L15 25L20 30L25 25L30 28" stroke={colors.sage} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      )
    },
  ];

  return (
    <section ref={ref} className="py-24 px-10 relative overflow-hidden" style={{ backgroundColor: colors.cream }}>
      {/* Camada de fundo orgânico */}
      <div className="absolute inset-0">
        {/* Formas orgânicas suaves */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`bg-${i}`}
            className="absolute rounded-full mix-blend-overlay"
            style={{
              background: `radial-gradient(circle at center, ${i % 2 === 0 ? colors.teal : colors.sage}15, transparent)`,
              width: 400 + i * 200,
              height: 400 + i * 200,
              left: `${10 + i * 30}%`,
              top: `${20 + i * 20}%`,
              filter: "blur(60px)",
            }}
            animate={{
              x: [0, 50, 0],
              y: [0, -30, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 15 + i * 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Textura de folhas/sementes */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -15, 0, 15, 0],
              x: [0, 10, -10, 5, 0],
              rotate: [0, 30, -30, 15, 0],
              opacity: [0.05, 0.1, 0.05],
            }}
            transition={{
              duration: 10 + i * 2,
              delay: i * 0.5,
              repeat: Infinity,
            }}
          >
            <svg width="30" height="30" viewBox="0 0 20 30" fill="none" stroke={colors.sage} strokeWidth="0.8" opacity="0.2">
              <path d="M10 0V30M10 0C5 5 5 12 10 18M10 0C15 5 15 12 10 18" />
            </svg>
          </motion.div>
        ))}
      </div>

      <div className="max-w-[1240px] mx-auto relative z-10">
        {/* Cabeçalho */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="flex items-center justify-center gap-3 mb-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <motion.div 
              className="h-px w-12"
              style={{ backgroundColor: colors.teal }}
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
            <span className="text-xs tracking-[3px] uppercase" style={{ color: colors.teal }}>
              O que oferecemos
            </span>
            <motion.div 
              className="h-px w-12"
              style={{ backgroundColor: colors.teal }}
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
          </motion.div>

          <h2 className="font-cormorant text-4xl lg:text-5xl font-light" style={{ color: colors.navy }}>
            Especialidades que
            <span className="block text-5xl lg:text-6xl mt-2" style={{ color: colors.sage }}>
              florescem em cuidado
            </span>
          </h2>
        </motion.div>

        {/* Grid de serviços */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const element = serviceElements[index % serviceElements.length];
            
            return (
              <motion.div 
                key={service.id}
                className="group relative"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
              >
                {/* Card principal */}
                <div 
                  className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 relative overflow-hidden h-full flex flex-col"
                  style={{ 
                    border: `1px solid ${colors.navy}10`,
                    boxShadow: `0 10px 30px -15px ${colors.navy}`,
                  }}
                >
                  {/* Elementos decorativos de fundo - caules/hastes */}
                  <motion.div 
                    className="absolute inset-0 opacity-10"
                    style={{
                      background: `repeating-linear-gradient(45deg, ${colors.teal}20 0px, ${colors.teal}20 2px, transparent 2px, transparent 8px)`,
                    }}
                  />

                  {/* Camada de crescimento - sobe no hover */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-transparent"
                    whileHover={{
                      background: `linear-gradient(to top, ${colors.teal}10, transparent)`,
                    }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Ícone/forma orgânica */}
                  <motion.div 
                    className="relative mb-8 flex justify-center"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {/* Círculo de fundo */}
                    <motion.div 
                      className="absolute inset-0 rounded-full"
                      style={{ 
                        background: `radial-gradient(circle at center, ${colors.teal}20, transparent)`,
                      }}
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 4,
                        delay: index * 0.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    
                    {/* Forma principal */}
                    <div className="relative z-10">
                      {element.shape}
                    </div>

                    {/* Pontos decorativos */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 rounded-full"
                        style={{
                          backgroundColor: colors.sage,
                          left: `${40 + i * 20}%`,
                          top: `${30 + i * 15}%`,
                        }}
                        animate={{
                          scale: [0, 1, 0],
                          opacity: [0, 0.5, 0],
                        }}
                        transition={{
                          duration: 3,
                          delay: i * 0.5 + index * 0.2,
                          repeat: Infinity,
                        }}
                      />
                    ))}
                  </motion.div>

                  {/* Conceito */}
                  <motion.div 
                    className="text-center mb-3"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, delay: index * 0.2, repeat: Infinity }}
                  >
                    <span className="text-xs tracking-[4px] font-light" style={{ color: colors.sage }}>
                      {element.concept}
                    </span>
                  </motion.div>

                  {/* Título */}
                  <h3 className="text-xl font-semibold text-center mb-3" style={{ color: colors.navy }}>
                    {service.title}
                  </h3>
                  
                  {/* Descrição */}
                  <p className="text-sm leading-relaxed text-center flex-1 mb-6" style={{ color: `${colors.navy}99` }}>
                    {service.short}
                  </p>
                  
                  {/* Link com efeito de broto */}
                  <div className="text-center">
                    <Link href={`/servicos#${service.id}`}>
                      <motion.div 
                        className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer group/link"
                        style={{ color: colors.teal }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <span>Descobrir</span>
                        <motion.div
                          animate={{
                            y: [0, -2, 0],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                          }}
                        >
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M8 3V13M8 13L12 9M8 13L4 9" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </motion.div>
                      </motion.div>
                    </Link>
                  </div>

                  {/* Elemento de crescimento - haste */}
                  <motion.div 
                    className="absolute -bottom-2 left-1/2 w-px h-0 bg-gradient-to-t"
                    style={{ 
                      background: `linear-gradient(to top, ${colors.teal}, transparent)`,
                    }}
                    animate={{
                      height: [0, 40, 0],
                    }}
                    transition={{
                      duration: 3,
                      delay: index * 0.3,
                      repeat: Infinity,
                    }}
                  />
                </div>

                {/* Elementos decorativos externos - folhas */}
                <motion.div
                  className="absolute -top-3 -right-3 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    rotate: [0, 45, 0],
                  }}
                  transition={{
                    duration: 4,
                    delay: index * 0.2,
                    repeat: Infinity,
                  }}
                >
                  <svg viewBox="0 0 30 30" fill="none" stroke={colors.sage} strokeWidth="1.5" opacity="0.3">
                    <path d="M15 2L25 10L20 22L10 22L5 10L15 2Z" />
                  </svg>
                </motion.div>

                <motion.div
                  className="absolute -bottom-3 -left-3 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    rotate: [0, -45, 0],
                  }}
                  transition={{
                    duration: 5,
                    delay: index * 0.3,
                    repeat: Infinity,
                  }}
                >
                  <svg viewBox="0 0 20 30" fill="none" stroke={colors.teal} strokeWidth="1.5" opacity="0.3">
                    <path d="M10 0V30M10 0C5 5 5 12 10 18M10 0C15 5 15 12 10 18" />
                  </svg>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Barra de crescimento inferior */}
        <motion.div 
          className="relative h-1 w-32 mx-auto mt-16"
          style={{ backgroundColor: `${colors.navy}10` }}
        >
          <motion.div 
            className="absolute inset-y-0 left-0"
            style={{ backgroundColor: colors.teal }}
            animate={{
              width: ["0%", "100%", "0%"],
              left: ["0%", "0%", "100%"],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}

// ─── CLINICS PREVIEW ──────────────────────────────────────────────────────────
export function ClinicsPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // Array com as imagens das unidades
  const clinicImages = [
    "/images/ESPACO1.png",
    "/images/ESPACO2.png", 
    "/images/ESPACO3.png"
  ];

  const clinicConcepts = ["ENRAIZAR", "CRESCER", "FLORESCER"];

  return (
    <section ref={ref} className="py-24 px-10 relative overflow-hidden" style={{ backgroundColor: colors.cream }}>
      <div className="max-w-[1240px] mx-auto">
        <motion.div 
          className="flex justify-between items-end mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div>
            <SectionTag style={{ color: colors.teal }}>Nossas unidades</SectionTag>
            <SectionHeading style={{ color: colors.navy }}>
              Onde nos encontrar<br />em Brasília
            </SectionHeading>
          </div>
          <Link href="/clinicas" className="hidden md:block">
            <motion.span 
              className="inline-flex items-center gap-2 text-sm font-medium pb-1 border-b"
              style={{ color: colors.teal, borderColor: colors.teal }}
              whileHover={{ gap: '12px' }}
            >
              Ver todas as unidades
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                <path d="M6 12L10 8L6 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CLINICS.map((clinic, index) => (
            <motion.div
              key={clinic.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
            >
              <Link href="/clinicas" className="no-underline">
                <motion.div 
                  className="rounded-2xl overflow-hidden group"
                  style={{ border: `1px solid ${colors.navy}15` }}
                  whileHover={{ 
                    y: -5,
                    boxShadow: `0 20px 30px -15px ${colors.navy}`,
                  }}
                >
                  {/* Imagem da unidade */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={clinicImages[index]}
                      alt={`Unidade ${clinic.title}`}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Overlay com gradiente */}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />

                    {/* Badge */}
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium z-10"
                      style={{ backgroundColor: colors.sage, color: colors.cream }}>
                      {clinic.tag}
                    </span>

                    {/* Conceito */}
                    <motion.div 
                      className="absolute bottom-3 right-3 text-xs tracking-[2px] z-10"
                      style={{ color: colors.cream }}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, delay: index * 0.2, repeat: Infinity }}
                    >
                      {clinicConcepts[index % clinicConcepts.length]}
                    </motion.div>
                  </div>

                  {/* Conteúdo */}
                  <div className="p-6" style={{ backgroundColor: colors.cream }}>
                    <h3 className="text-lg font-semibold mb-2" style={{ color: colors.navy }}>{clinic.title}</h3>
                    <address className="not-italic text-sm leading-relaxed mb-4" style={{ color: `${colors.navy}99` }}>
                      {clinic.address}
                    </address>
                    
                    {clinic.details.map((detail, i) => (
                      <motion.div 
                        key={i} 
                        className="flex items-start gap-2 text-sm mb-2"
                        style={{ color: `${colors.navy}99` }}
                        initial={{ opacity: 0, x: -5 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3 + i * 0.1 }}
                      >
                        <span className="flex-shrink-0">{detail.icon}</span>
                        <span>{detail.text}</span>
                      </motion.div>
                    ))}

                    <motion.div 
                      className="mt-4 pt-3 border-t"
                      style={{ borderColor: `${colors.navy}15` }}
                    >
                      <motion.span 
                        className="inline-flex items-center gap-2 text-sm font-medium"
                        style={{ color: colors.teal }}
                        whileHover={{ gap: '12px' }}
                      >
                        Ver localização
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                          <path d="M6 12L10 8L6 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </motion.span>
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROCESS ──────────────────────────────────────────────────────────────────
export function ProcessSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // Imagens do processo (assumindo que você tenha imagens como PROCESSO1.png, PROCESSO2.png, etc.)
  const processImages = [
    "/images/PROCESSO1.png", // Acolhimento
    "/images/PROCESSO2.png", // Avaliação
    "/images/PROCESSO3.png", // Acompanhamento
    "/images/PROCESSO4.png", // Evolução
  ];

  // Conceitos para cada etapa
  const processConcepts = [
    { concept: "ACOLHIMENTO", subtitle: "Primeiro contato" },
    { concept: "AVALIAÇÃO", subtitle: "Compreensão" },
    { concept: "ACOMPANHAMENTO", subtitle: "Jornada" },
    { concept: "EVOLUÇÃO", subtitle: "Florescimento" },
  ];

  return (
    <section ref={ref} className="py-24 px-10 relative overflow-hidden" style={{ backgroundColor: colors.navy }}>
      {/* Linhas de crescimento */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-full w-px"
            style={{
              left: `${20 + i * 15}%`,
              background: `linear-gradient(to bottom, transparent, ${colors.sage}30, transparent)`,
            }}
            animate={{
              scaleY: [0.8, 1.2, 0.8],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 4,
              delay: i * 0.3,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Elementos flutuantes (folhas/sementes) */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 45, -45, 0],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          >
            <svg width="30" height="30" viewBox="0 0 20 30" fill="none" stroke={colors.sage} strokeWidth="0.5">
              <path d="M10 0V30M10 0C5 5 5 12 10 18M10 0C15 5 15 12 10 18" />
            </svg>
          </motion.div>
        ))}
      </div>

      <div className="max-w-[1240px] mx-auto relative z-10">
<motion.div 
  className="text-center mb-16"
  initial={{ opacity: 0, y: 30 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.8 }}
>
  <SectionTag style={{ color: colors.sage }}>Como funciona</SectionTag>
  <h2 className="font-cormorant text-4xl lg:text-5xl font-light mb-4" style={{ color: colors.cream }}>
    Sua jornada de cuidado
  </h2>
  <motion.p 
    className="text-base leading-relaxed max-w-2xl mx-auto"
    style={{ color: `${colors.cream}80` }}
    initial={{ opacity: 0 }}
    animate={isInView ? { opacity: 1 } : {}}
    transition={{ delay: 0.2 }}
  >
    Um caminho estruturado, acolhedor e baseado em evidências para o seu bem-estar.
  </motion.p>
</motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div 
              key={i} 
              className="text-center relative group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
            >
              {/* Conexão entre os passos */}
              {i < PROCESS_STEPS.length - 1 && (
                <motion.div 
                  className="hidden md:block absolute top-20 left-[60%] w-[80%] h-px"
                  style={{ background: `linear-gradient(90deg, ${colors.sage}, transparent)` }}
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                />
              )}

              {/* Container da imagem com efeitos */}
              <motion.div 
                className="relative w-32 h-32 mx-auto mb-5"
                whileHover={{ scale: 1.05 }}
              >
                {/* Moldura orgânica */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 120">
                  <motion.path
                    d="M60,20 Q80,20 90,40 Q100,60 80,80 Q70,95 50,95 Q25,95 25,70 Q20,45 40,30 Q45,20 60,20"
                    fill="none"
                    stroke={colors.sage}
                    strokeWidth="1.5"
                    strokeOpacity="0.3"
                    animate={{
                      strokeOpacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      delay: i * 0.2,
                      repeat: Infinity,
                    }}
                  />
                </svg>

                {/* Imagem do processo */}
                <div className="absolute inset-3 rounded-full overflow-hidden">
                  <Image
                    src={processImages[i]}
                    alt={step.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Anel de energia */}
                <motion.div 
                  className="absolute inset-0 rounded-full"
                  style={{ border: `2px solid ${colors.sage}` }}
                  animate={{ 
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0, 0.3],
                  }}
                  transition={{ 
                    duration: 2.5,
                    delay: i * 0.3,
                    repeat: Infinity,
                  }}
                />

                {/* Badge do conceito */}
                <motion.div 
                  className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-full text-[0.6rem] font-medium whitespace-nowrap"
                  style={{ 
                    backgroundColor: colors.sage,
                    color: colors.navy,
                  }}
                  animate={{
                    y: [0, -2, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                >
                  {processConcepts[i].concept}
                </motion.div>
              </motion.div>

              {/* Título */}
              <motion.h4 
                className="text-base font-semibold mb-1"
                style={{ color: colors.cream }}
                animate={{ 
                  y: [0, -2, 0],
                }}
                transition={{ 
                  duration: 3,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              >
                {step.title}
              </motion.h4>

              {/* Subtítulo */}
              <motion.p 
                className="text-xs mb-2"
                style={{ color: `${colors.sage}99` }}
              >
                {processConcepts[i].subtitle}
              </motion.p>

              {/* Descrição */}
              <motion.p 
                className="text-sm leading-relaxed"
                style={{ color: `${colors.cream}70` }}
              >
                {step.text}
              </motion.p>

              {/* Elemento decorativo inferior */}
              <motion.div
                className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-6 h-6"
                animate={{
                  y: [0, -5, 0],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                  duration: 2.5,
                  delay: i * 0.3,
                  repeat: Infinity,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 10 20" fill="none" stroke={colors.sage} strokeWidth="0.8">
                  <path d="M5 0V20M5 0C2 3 2 8 5 12M5 0C8 3 8 8 5 12" />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
// ─── MEDIA / EVENTS ───────────────────────────────────────────────────────────
const EVENTS = [
  { label: "Oficinas Terapêuticas",     sub: "Atividades em grupo", gradient: `linear-gradient(135deg, ${colors.navy}, ${colors.teal})` },
  { label: "Eventos Especiais",         sub: "Datas comemorativas", gradient: `linear-gradient(135deg, ${colors.teal}, ${colors.sage})` },
  { label: "Grupos de Apoio",           sub: "Encontros temáticos", gradient: `linear-gradient(135deg, ${colors.sage}, ${colors.navy})` },
  { label: "Educação Continuada",        sub: "Congressos e eventos", gradient: `linear-gradient(135deg, ${colors.navy}, ${colors.sage})` },
  { label: "Cotidiano da Clínica",       sub: "@floresceclinica",    gradient: `linear-gradient(135deg, ${colors.teal}, ${colors.navy})` },
];

export function MediaSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-24 px-10 relative overflow-hidden" style={{ backgroundColor: colors.cream }}>
      <div className="max-w-[1240px] mx-auto">
        <motion.div 
          className="flex justify-between items-end mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div>
            <SectionTag style={{ color: colors.teal }}>Eventos & Mídia</SectionTag>
            <SectionHeading style={{ color: colors.navy }}>
              A Floresce em movimento
            </SectionHeading>
          </div>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hidden md:block">
            <motion.span 
              className="inline-flex items-center gap-2 text-sm font-medium pb-1 border-b"
              style={{ color: colors.teal, borderColor: colors.teal }}
              whileHover={{ gap: '12px' }}
            >
              Ver Instagram
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                <path d="M6 12L10 8L6 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.span>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          {EVENTS.map((event, index) => (
            <motion.div 
              key={index} 
              className="rounded-xl overflow-hidden relative cursor-pointer group h-64 md:h-80"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                y: -5,
                boxShadow: `0 20px 30px -15px ${colors.navy}`,
              }}
            >
              <motion.div 
                className="w-full h-full"
                style={{ background: event.gradient }}
                animate={{ 
                  scale: [1, 1.02, 1],
                }}
                transition={{ 
                  duration: 4,
                  delay: index * 0.2,
                  repeat: Infinity,
                }}
              >
                {/* Elementos decorativos */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      left: `${10 + i * 20}%`,
                      top: `${10 + i * 15}%`,
                    }}
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.3, 1],
                    }}
                    transition={{
                      duration: 12 + i * 2,
                      repeat: Infinity,
                    }}
                  >
                    <svg width="25" height="25" viewBox="0 0 20 20" fill="none" stroke={colors.cream} strokeWidth="0.8">
                      <path d="M10 2L12 7L18 8L13 12L15 18L10 15L5 18L7 12L2 8L8 7L10 2Z" />
                    </svg>
                  </motion.div>
                ))}

                {/* Conteúdo */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 bg-gradient-to-t from-black/60 to-transparent">
                  <motion.span 
                    className="text-white font-medium text-sm mb-1"
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 2, delay: index * 0.2, repeat: Infinity }}
                  >
                    {event.label}
                  </motion.span>
                  <span className="text-white/70 text-xs">{event.sub}</span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Social strip */}
        <motion.div 
          className="flex items-center justify-between flex-wrap gap-4 px-8 py-5 rounded-xl"
          style={{ 
            backgroundColor: `${colors.navy}05`,
            border: `1px solid ${colors.navy}15`,
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm" style={{ color: `${colors.navy}99` }}>
            Acompanhe a Floresce: <strong style={{ color: colors.navy }}>@floresceclinica</strong>
          </p>
          <div className="flex gap-3">
            {[
              { href: SITE.instagram, label: "Instagram" },
              { href: SITE.tiktok,    label: "TikTok" },
              { href: SITE.youtube,   label: "YouTube" },
            ].map((social) => (
              <motion.a 
                key={social.href} 
                href={social.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{ 
                  border: `1px solid ${colors.navy}15`,
                  backgroundColor: colors.cream,
                  color: `${colors.navy}99`,
                }}
                whileHover={{ 
                  scale: 1.05,
                  borderColor: colors.teal,
                  color: colors.teal,
                }}
                whileTap={{ scale: 0.95 }}
              >
                {social.label}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor">
                  <path d="M5 9L9 5M9 5H6M9 5V8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}