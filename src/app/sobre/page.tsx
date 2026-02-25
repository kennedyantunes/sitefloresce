"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { TEAM } from "@/lib/data";
import { PageHero, CtaBanner } from "@/components/ui";

// Paleta de cores
const colors = {
  navy: "#0B2B40",
  teal: "#2A7A6E",
  sage: "#B8925A",
  cream: "#F5E6D3",
  earth: "#8B5A2B"
};

// Elementos visuais para cada profissional
const professionalElements = [
  {
    concept: "RAÍZES",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 4V20M12 4C8 8 8 12 12 16M12 4C16 8 16 12 12 16" strokeLinecap="round"/>
        <path d="M8 18L12 22L16 18" strokeLinecap="round"/>
      </svg>
    ),
    gradient: `linear-gradient(135deg, ${colors.teal}20, ${colors.sage}10)`,
  },
  {
    concept: "FLORESCER",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 4L15 10L21 11L16 16L18 22L12 19L6 22L8 16L3 11L9 10L12 4Z" strokeLinecap="round"/>
      </svg>
    ),
    gradient: `linear-gradient(135deg, ${colors.sage}20, ${colors.teal}10)`,
  }
];

export default function SobrePage() {
  const missionRef = useRef(null);
  const teamRef = useRef(null);
  const isMissionInView = useInView(missionRef, { once: true, amount: 0.3 });
  const isTeamInView = useInView(teamRef, { once: true, amount: 0.3 });

  return (
    <>
      <PageHero
        breadcrumb="Sobre Nós"
        title="Sobre a Floresce"
        subtitle="Conheça a história, o propósito e as profissionais por trás de uma clínica criada para unir ciência e cuidado humano."
      />

      {/* SEÇÃO MISSÃO - JARDIM DO CONHECIMENTO */}
      <section ref={missionRef} className="py-24 px-10 relative overflow-hidden" style={{ backgroundColor: colors.cream }}>
        {/* Jardim de fundo */}
        <div className="absolute inset-0">
          {/* Camadas de luz */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`light-${i}`}
              className="absolute rounded-full"
              style={{
                width: 300 + i * 200,
                height: 300 + i * 200,
                left: `${5 + i * 20}%`,
                top: `${10 + i * 15}%`,
                background: `radial-gradient(circle at center, ${i % 2 === 0 ? colors.teal : colors.sage}08, transparent)`,
                filter: 'blur(60px)',
              }}
              animate={{
                x: [0, 40, 0],
                y: [0, -20, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 12 + i * 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Elementos naturais */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            {[...Array(4)].map((_, i) => (
              <motion.path
                key={`wave-${i}`}
                d={`M0,${400 + i * 150} Q400,${350 + i * 150} 800,${400 + i * 150} T1600,${400 + i * 150}`}
                stroke={colors.sage}
                strokeWidth="1"
                strokeOpacity="0.08"
                fill="none"
                animate={{
                  d: [
                    `M0,${400 + i * 150} Q400,${350 + i * 150} 800,${400 + i * 150} T1600,${400 + i * 150}`,
                    `M0,${400 + i * 150} Q400,${450 + i * 150} 800,${400 + i * 150} T1600,${350 + i * 150}`,
                    `M0,${400 + i * 150} Q400,${350 + i * 150} 800,${400 + i * 150} T1600,${400 + i * 150}`,
                  ]
                }}
                transition={{
                  duration: 15,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              />
            ))}
          </svg>
        </div>

        <div className="max-w-[1240px] mx-auto relative z-10">
          {/* Elemento de abertura */}
          <motion.div 
            className="flex justify-center mb-12"
            initial={{ scale: 0 }}
            animate={isMissionInView ? { scale: 1 } : {}}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <div className="relative">
              <div className="w-20 h-20 rounded-full border-2 border-dashed" style={{ borderColor: `${colors.sage}40` }} />
              <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors.teal }} />
              </motion.div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Lado esquerdo - Texto */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              {/* Tag orgânica */}
              <motion.div 
                className="flex items-center gap-3 mb-6"
                initial={{ opacity: 0, x: -20 }}
                animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 }}
              >
                <motion.div 
                  className="h-px w-12"
                  style={{ backgroundColor: colors.teal }}
                  animate={{ scaleX: [1, 1.5, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <span className="text-xs tracking-[3px] uppercase" style={{ color: colors.teal }}>
                  Nossa Jornada
                </span>
                <motion.div 
                  className="w-1 h-1 rounded-full"
                  style={{ backgroundColor: colors.sage }}
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>

              {/* Título principal */}
              <h2 className="font-cormorant text-4xl lg:text-5xl font-light mb-6 leading-tight" style={{ color: colors.navy }}>
                Onde ciência e cuidado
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
                  caminham juntos
                </motion.span>
              </h2>

              {/* Textos com entrada sequencial */}
              <div className="space-y-5">
                {[
                  "A Floresce nasceu de um propósito muito claro: unir medicina e psicoterapia em um mesmo espaço, de forma integrada, ética e profundamente humana. Mais do que uma clínica, somos um ambiente de acolhimento onde cada pessoa é vista em sua totalidade — corpo, mente, história e contexto.",
                  "Fundada por Letícia de Lara e Nayara Calixto, a Floresce representa a convergência de duas histórias, duas formações e um único compromisso. O nome Floresce não é apenas poético — é uma filosofia. Acreditamos que todo ser humano carrega em si a capacidade de crescer, de transformar e de florescer.",
                  "Nosso papel é criar as condições científicas, técnicas e humanas para que isso aconteça."
                ].map((text, index) => (
                  <motion.p 
                    key={index}
                    className="text-base leading-relaxed"
                    style={{ color: `${colors.navy}99` }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    {text}
                  </motion.p>
                ))}
              </div>

              {/* Elemento de crescimento */}
              <motion.div 
                className="flex items-center gap-4 mt-8"
                initial={{ opacity: 0 }}
                animate={isMissionInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
              >
                <motion.div 
                  className="w-12 h-px"
                  style={{ background: `linear-gradient(90deg, ${colors.sage}, transparent)` }}
                />
                <span className="text-xs tracking-[2px]" style={{ color: colors.sage }}>CRESCENDO JUNTOS</span>
              </motion.div>
            </motion.div>

            {/* Lado direito - Elemento visual */}
            <motion.div 
              className="relative h-[500px] hidden lg:block"
              initial={{ opacity: 0, x: 30 }}
              animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Árvore do conhecimento */}
              <div className="relative w-full h-full">
                {/* Tronco */}
                <motion.div 
                  className="absolute bottom-0 left-1/2 w-16 h-3/4"
                  style={{ 
                    background: `linear-gradient(to top, ${colors.earth}, ${colors.sage})`,
                    borderRadius: '40% 40% 0 0',
                    transform: 'translateX(-50%)',
                  }}
                  initial={{ scaleY: 0 }}
                  animate={isMissionInView ? { scaleY: 1 } : {}}
                  transition={{ duration: 1, delay: 0.5 }}
                />

                {/* Galhos */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={`branch-${i}`}
                    className="absolute"
                    style={{
                      left: '50%',
                      bottom: `${40 + i * 10}%`,
                      width: `${80 - i * 10}px`,
                      height: '4px',
                      background: `linear-gradient(90deg, ${colors.earth}, ${colors.sage})`,
                      transformOrigin: 'left center',
                      transform: `translateX(-50%) rotate(${-15 + i * 7}deg)`,
                    }}
                    initial={{ scaleX: 0 }}
                    animate={isMissionInView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                  />
                ))}

                {/* Folhas */}
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={`leaf-${i}`}
                    className="absolute"
                    style={{
                      left: `${40 + Math.random() * 40}%`,
                      top: `${10 + Math.random() * 30}%`,
                    }}
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 3 + i,
                      delay: i * 0.2,
                      repeat: Infinity,
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.sage} strokeWidth="1.2">
                      <path d="M12 4L16 10L12 16L8 10L12 4Z" />
                    </svg>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEÇÃO EQUIPE - JARDIM DAS PROFISSIONAIS */}
      <section ref={teamRef} className="py-24 px-10 relative overflow-hidden" style={{ backgroundColor: colors.cream }}>
        {/* Fundo com textura orgânica */}
        <div className="absolute inset-0">
          <svg className="w-full h-full opacity-20">
            <pattern id="garden-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill={colors.sage} fillOpacity="0.3" />
            </pattern>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#garden-pattern)" />
          </svg>
        </div>

        <div className="max-w-[1240px] mx-auto relative z-10">
          {/* Cabeçalho da seção */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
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
                Quem cuida
              </span>
              <motion.div 
                className="h-px w-12" 
                style={{ backgroundColor: colors.teal }}
                animate={{ scaleX: [1, 1.5, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              />
            </div>
            <h2 className="font-cormorant text-4xl lg:text-5xl font-light" style={{ color: colors.navy }}>
              Nossas raízes,
              <span className="block text-5xl lg:text-6xl mt-2" style={{ color: colors.sage }}>
                nosso florescer
              </span>
            </h2>
          </motion.div>

          {/* Cards em formato de jardim */}
          <div className="relative">
            {/* Linha de conexão */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px" 
                 style={{ background: `linear-gradient(to bottom, transparent, ${colors.sage}, transparent)` }} />

            {TEAM.map((member, index) => {
              const element = professionalElements[index % professionalElements.length];
              
              return (
                <motion.div
                  key={member.name}
                  className={`relative flex flex-col lg:flex-row items-center gap-8 mb-16 last:mb-0 ${
                    index % 2 === 0 ? '' : 'lg:flex-row-reverse'
                  }`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.2 }}
                >
                  {/* Marcador na linha do tempo */}
                  <motion.div 
                    className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full z-10"
                    style={{ 
                      backgroundColor: colors.cream,
                      border: `3px solid ${colors.sage}`,
                    }}
                    animate={{
                      scale: [1, 1.3, 1],
                      boxShadow: [
                        `0 0 0px ${colors.sage}`,
                        `0 0 20px ${colors.sage}`,
                        `0 0 0px ${colors.sage}`,
                      ]
                    }}
                    transition={{
                      duration: 3,
                      delay: index * 0.2,
                      repeat: Infinity,
                    }}
                  />

                  {/* Lado da imagem */}
                  <div className="w-full lg:w-5/12">
                    <motion.div 
                      className="relative aspect-square rounded-full overflow-hidden"
                      style={{
                        boxShadow: `0 20px 40px -15px ${colors.navy}`,
                        border: `4px solid ${colors.cream}`,
                      }}
                      whileHover={{ scale: 1.02 }}
                    >
                      {/* Camadas de energia */}
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={`energy-${index}-${i}`}
                          className="absolute inset-0 rounded-full"
                          style={{
                            border: `2px solid ${colors.sage}`,
                            borderColor: i % 2 === 0 ? colors.teal : colors.sage,
                          }}
                          animate={{
                            scale: [1, 1.2 + i * 0.1, 1],
                            opacity: [0.3, 0, 0.3],
                          }}
                          transition={{
                            duration: 3,
                            delay: i * 0.3,
                            repeat: Infinity,
                          }}
                        />
                      ))}

                      {/* Imagem (placeholder por enquanto) */}
                      <div className="w-full h-full flex items-center justify-center text-8xl"
                           style={{ background: element.gradient }}>
                        <span className="text-white/30 text-9xl">
                          {member.emoji}
                        </span>
                      </div>

                      {/* Ícone conceitual */}
                      <motion.div 
                        className="absolute bottom-4 right-4 text-white z-10"
                        animate={{ 
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1],
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                      >
                        {element.icon}
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Lado do texto */}
                  <div className="w-full lg:w-5/12">
                    <motion.div 
                      className="p-8 rounded-3xl relative overflow-hidden"
                      style={{ 
                        background: element.gradient,
                        border: `1px solid ${colors.navy}15`,
                      }}
                      whileHover={{ y: -5 }}
                    >
                      {/* Padrão de fundo */}
                      <div className="absolute inset-0 opacity-20">
                        <svg className="w-full h-full">
                          <pattern id={`pattern-${index}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                            <circle cx="10" cy="10" r="1" fill={colors.sage} />
                          </pattern>
                          <rect x="0" y="0" width="100%" height="100%" fill={`url(#pattern-${index})`} />
                        </svg>
                      </div>

                      {/* Conceito */}
                      <motion.div 
                        className="inline-block px-3 py-1 rounded-full text-xs mb-4"
                        style={{ 
                          backgroundColor: colors.cream,
                          border: `1px solid ${colors.sage}`,
                        }}
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        {element.concept}
                      </motion.div>

                      {/* Nome */}
                      <h3 className="font-cormorant text-3xl font-medium mb-2" style={{ color: colors.navy }}>
                        {member.name}
                      </h3>
                      
                      {/* Credenciais */}
                      <p className="text-sm mb-4" style={{ color: colors.sage }}>
                        {member.crp}
                      </p>
                      
                      {/* Bio */}
                      <p className="text-sm leading-relaxed" style={{ color: `${colors.navy}99` }}>
                        {member.bio}
                      </p>

                      {/* Elementos decorativos */}
                      <motion.div 
                        className="absolute -bottom-2 -right-2 w-12 h-12 opacity-20"
                        animate={{
                          rotate: [0, 360],
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                        }}
                      >
                        <svg viewBox="0 0 30 30" fill="none" stroke={colors.teal} strokeWidth="1.2">
                          <path d="M15 5L23 12L15 19L7 12L15 5Z" />
                        </svg>
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Elemento de encerramento */}
          <motion.div 
            className="flex flex-col items-center mt-16"
            initial={{ opacity: 0 }}
            animate={isTeamInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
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