"use client";

import { SITE } from "@/lib/data";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  const [activeStage, setActiveStage] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Paleta de cores personalizada
  const colors = {
    navy: "#0B2B40",
    teal: "#2A7A6E",
    sage: "#B8925A",
    cream: "#F5E6D3",
    earth: "#8B5A2B"
  };

  // Estágios do florescimento - PROCESSO (imagens 3-11) e RESULTADO (imagem 2)
  const stages = [
    {
      id: 0,
      title: "Plantar",
      description: "Toda transformação começa com uma semente. O primeiro passo é criar um espaço seguro para que o cuidado possa germinar.",
      concept: "SEMENTE",
      image: "/images/FLORESCE3.png",
      gradient: "from-amber-800/20 to-amber-950/20",
      progress: 10
    },
    {
      id: 1,
      title: "Germinar",
      description: "A vida que surge em silêncio. Nos primeiros momentos, o cuidado começa a despertar possibilidades adormecidas.",
      concept: "GERMINAÇÃO",
      image: "/images/FLORESCE4.png",
      gradient: "from-amber-700/20 to-amber-900/20",
      progress: 20
    },
    {
      id: 2,
      title: "Raízes",
      description: "Fundamentos que sustentam. Construímos bases sólidas para que o crescimento seja seguro e duradouro.",
      concept: "ENRAIZAR",
      image: "/images/FLORESCE5.png",
      gradient: "from-amber-600/20 to-amber-800/20",
      progress: 30
    },
    {
      id: 3,
      title: "Broto",
      description: "As primeiras folhas surgem. Pequenos sinais de mudança que anunciam um novo tempo.",
      concept: "BROTO",
      image: "/images/FLORESCE6.png",
      gradient: "from-emerald-700/20 to-emerald-900/20",
      progress: 40
    },
    {
      id: 4,
      title: "Caule",
      description: "Fortalecer-se para crescer. Cada sessão é um novo anel que acrescenta estrutura e resiliência.",
      concept: "FORTALECER",
      image: "/images/FLORESCE7.png",
      gradient: "from-emerald-600/20 to-emerald-800/20",
      progress: 50
    },
    {
      id: 5,
      title: "Folhas",
      description: "Expandir-se para o mundo. Acolher novas perspectivas e se abrir para o que antes parecia distante.",
      concept: "EXPANSÃO",
      image: "/images/FLORESCE8.png",
      gradient: "from-teal-600/20 to-teal-800/20",
      progress: 60
    },
    {
      id: 6,
      title: "Botão",
      description: "O que estava guardado começa a se revelar. A iminência do florescer traz sua própria beleza.",
      concept: "PREPARAÇÃO",
      image: "/images/FLORESCE9.png",
      gradient: "from-teal-500/20 to-sage-700/20",
      progress: 70
    },
    {
      id: 7,
      title: "Desabrochar",
      description: "O movimento mais delicado. As pétalas se abrem num gesto de confiança e entrega.",
      concept: "ABERTURA",
      image: "/images/FLORESCE10.png",
      gradient: "from-sage-500/20 to-sage-700/20",
      progress: 80
    },
    {
      id: 8,
      title: "Florescer",
      description: "O resultado de todo cuidado. Cada pétala revela a beleza única que sempre esteve ali, esperando.",
      concept: "FLOR",
      image: "/images/FLORESCE2.png",
      gradient: `from-[${colors.sage}]/20 to-[${colors.teal}]/20`,
      progress: 100
    }
  ];

useEffect(() => {
  const interval = setInterval(() => {
    setActiveStage((prev) => {
      const next = (prev + 1) % stages.length;
      return next;
    });
  }, activeStage === 8 ? 10000 : 5000); // FLORESCE2 (índice 8) = 10 segundos, outras = 3 segundos
  
  return () => clearInterval(interval);
}, [activeStage, stages.length]);

  // Elementos decorativos de folhas/sementes
  const leafElements = [...Array(15)].map((_, i) => ({
    id: i,
    size: 20 + Math.random() * 80,
    left: Math.random() * 100,
    top: Math.random() * 100,
    rotation: Math.random() * 360,
    delay: Math.random() * 5,
    duration: 15 + Math.random() * 20,
    opacity: 0.1 + Math.random() * 0.15
  }));

  return (
    <section
      ref={containerRef}
      className="relative min-h-[900px] lg:min-h-[1000px] flex items-center overflow-hidden"
      style={{ backgroundColor: colors.navy }}
    >
      {/* Camada de solo/terra com cor da paleta */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-full h-48" 
             style={{ background: `linear-gradient(to top, ${colors.earth}40, transparent)` }} />
      </div>

      {/* Elementos orgânicos flutuantes - folhas e sementes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {leafElements.map((el) => (
          <motion.div
            key={el.id}
            className="absolute"
            style={{
              left: `${el.left}%`,
              top: `${el.top}%`,
              width: el.size,
              height: el.size,
            }}
            animate={{
              y: [0, -40, 0, 40, 0],
              x: [0, 30, -30, 20, 0],
              rotate: [0, 60, -60, 30, 0],
              opacity: [el.opacity, el.opacity * 2, el.opacity],
            }}
            transition={{
              duration: el.duration,
              delay: el.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Forma de folha em SVG */}
            <svg viewBox="0 0 100 100" className="w-full h-full fill-current" style={{ color: `${colors.teal}20` }}>
              <path d="M50,10 Q70,30 70,50 Q70,70 50,90 Q30,70 30,50 Q30,30 50,10" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Linhas de crescimento */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.1 }}>
        {[...Array(6)].map((_, i) => (
          <motion.path
            key={i}
            d={`M${100 + i * 250},900 Q${200 + i * 250},600 ${150 + i * 250},200`}
            stroke={i % 2 === 0 ? colors.teal : colors.sage}
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="8,12"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 10, delay: i * 0.3, repeat: Infinity }}
          />
        ))}
      </svg>

      <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[900px] lg:min-h-[1000px]">
          
          {/* Lado esquerdo - Jornada do florescimento */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.8 }}
              >
                {/* Badge do estágio */}
                <motion.div 
                  className="mb-6 inline-block"
                  animate={{ 
                    x: [-1, 1, -1],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="text-xs tracking-[6px] font-light px-3 py-1 border rounded-full"
                        style={{ borderColor: `${colors.teal}50`, color: `${colors.teal}` }}>
                    {stages[activeStage].concept}
                  </span>
                </motion.div>

                {/* Título com efeito de crescimento */}
                <motion.h2 
                  className="font-cormorant text-6xl lg:text-7xl font-light mb-6"
                  style={{ color: colors.cream }}
                  animate={{
                    textShadow: stages[activeStage].id === 8 ? [
                      `0 0 0px ${colors.teal}`,
                      `0 0 30px ${colors.teal}80`,
                      `0 0 0px ${colors.teal}`,
                    ] : "none"
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {stages[activeStage].title}
                </motion.h2>

                {/* Descrição */}
                <p className="text-xl leading-relaxed max-w-[500px] mb-10"
                   style={{ color: `${colors.cream}99` }}>
                  {stages[activeStage].description}
                </p>


               
              </motion.div>
            </AnimatePresence>
            
            {/* Barra de progresso com gradiente contínuo */}
<div className="space-y-4 mb-12">
  <div className="flex justify-between text-xs">
    <span style={{ color: `${colors.cream}80` }}>PROCESSO</span>
    <span style={{ color: activeStage === 8 ? colors.teal : `${colors.cream}80` }}>
      FLORESCIMENTO
    </span>
  </div>
  
  {/* Barra de progresso com gradiente contínuo */}
  <div className="relative">
    {/* Barra de fundo */}
    <div className="absolute inset-0 h-2 rounded-full" 
         style={{ backgroundColor: `${colors.cream}20` }} />
    
    {/* Barra de progresso com gradiente único */}
    <motion.div 
      className="relative h-2 rounded-full overflow-hidden"
      style={{
        background: `linear-gradient(90deg, ${colors.earth}, ${colors.teal}, ${colors.sage})`,
        width: `${stages[activeStage].progress}%`,
      }}
      initial={{ width: "0%" }}
      animate={{ width: `${stages[activeStage].progress}%` }}
      transition={{ duration: 0.8 }}
    />
    
    {/* Marcadores de estágio */}
    <div className="absolute top-0 left-0 w-full h-2 pointer-events-none">
      {stages.map((stage) => (
        <div
          key={stage.id}
          className="absolute top-0 w-0.5 h-2"
          style={{
            left: `${stage.progress}%`,
            backgroundColor: stage.id <= activeStage ? colors.cream : `${colors.cream}40`,
            transform: "translateX(-50%)",
          }}
        />
      ))}
    </div>
  </div>

  
  {/* Indicadores de estágio interativos */}
  <div className="flex gap-1 pt-2">
    {stages.map((stage, index) => (
      <motion.button
        key={stage.id}
        onClick={() => setActiveStage(index)}
        className="h-1 rounded-full transition-all duration-300"
        style={{ 
          width: index === 8 ? '24px' : '12px',
          backgroundColor: index <= activeStage ? colors.teal : `${colors.cream}30`,
        }}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.8 }}
      />
    ))}
  </div>
  
</div>
 {/* Botão de ação */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/contato"
                    className="group inline-flex items-center gap-3 px-8 py-4 rounded-full transition-all"
                    style={{ 
                      backgroundColor: `${colors.teal}20`,
                      borderColor: `${colors.teal}50`,
                      borderWidth: 1,
                      color: colors.cream
                    }}
                  >
                    <span>Iniciar jornada</span>
                    <motion.svg 
                      className="w-4 h-4" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </motion.svg>
                  </Link>
                </motion.div>
          </div>

          

          {/* Lado direito - Imagem que evolui até florescer */}
          <div className="relative h-[500px] lg:h-[600px] flex items-center justify-center">
            <div className="relative w-full max-w-[500px] aspect-square">
              
              {/* Camadas de pétalas com cores da paleta */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `radial-gradient(circle at center, ${activeStage === 8 ? colors.teal : colors.sage}${activeStage === 8 ? '30' : '20'}, transparent)`,
                    scale: 1 + i * 0.12,
                  }}
                  animate={{
                    scale: activeStage === 8 
                      ? [1 + i * 0.12, 1.25 + i * 0.12, 1 + i * 0.12]
                      : [1 + i * 0.12, 1.15 + i * 0.12, 1 + i * 0.12],
                    rotate: [0, 20, 0],
                    opacity: activeStage === 8 ? [0.1, 0.25, 0.1] : [0.08, 0.15, 0.08],
                  }}
                  transition={{
                    duration: 6,
                    delay: i * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}

              {/* Imagem principal com efeito de evolução */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage}
                  initial={{ 
                    scale: 0.7,
                    opacity: 0,
                    rotate: -15,
                  }}
                  animate={{ 
                    scale: 1,
                    opacity: 1,
                    rotate: 0,
                  }}
                  exit={{ 
                    scale: 1.3,
                    opacity: 0,
                    rotate: 10,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 80,
                    damping: 15,
                  }}
                  className="absolute inset-0"
                >
                  <div className="relative w-full h-full">
                    {/* Moldura orgânica */}
                    <svg className="absolute inset-0 w-full h-full z-20" viewBox="0 0 400 400">
                      <motion.path
                        d={activeStage === 8 
                          ? "M120,60 Q200,20 280,80 Q360,140 300,240 Q280,320 200,330 Q100,340 70,260 Q30,180 80,120 Q100,70 120,60"
                          : "M130,70 Q200,40 270,90 Q340,150 290,240 Q260,310 200,310 Q110,320 80,250 Q50,190 90,130 Q110,80 130,70"
                        }
                        fill="none"
                        stroke={colors.cream}
                        strokeWidth="2"
                        strokeOpacity={activeStage === 8 ? 0.3 : 0.15}
                        animate={{
                          strokeOpacity: [0.15, 0.3, 0.15],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                        }}
                      />
                    </svg>

                    {/* Imagem com corte orgânico */}
                    <div className={`absolute inset-0 overflow-hidden transition-all duration-1000 ${
                      activeStage === 8 
                        ? 'rounded-[40%_60%_30%_70%/30%_50%_50%_70%]' 
                        : 'rounded-[60%_40%_50%_50%/40%_60%_40%_60%]'
                    } shadow-2xl`}>
                      <div className="absolute inset-0 z-10 mix-blend-overlay"
                           style={{ background: `linear-gradient(135deg, ${stages[activeStage].gradient})` }} />
                      <Image
                        src={stages[activeStage].image}
                        alt={stages[activeStage].title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 90vw, 45vw"
                        priority
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Partículas de pólen */}
              {[...Array(activeStage === 8 ? 15 : 8)].map((_, i) => (
                <motion.div
                  key={`pollen-${i}`}
                  className="absolute w-1 h-1 rounded-full"
                  style={{ backgroundColor: colors.teal }}
                  animate={{
                    y: [0, -60, 0],
                    x: [0, 30, -30, 0],
                    scale: [0, 1, 0],
                    opacity: [0, activeStage === 8 ? 0.6 : 0.3, 0],
                  }}
                  transition={{
                    duration: 5 + i,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Elemento inferior */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[0.6rem] tracking-[4px] uppercase"
              style={{ color: `${colors.cream}50` }}>
          {activeStage === 8 ? 'FLORESCEU' : 'FLORESCENDO'}
        </span>
        <motion.div
          className="w-6 h-9 border rounded-full flex justify-center relative overflow-hidden"
          style={{ borderColor: `${colors.cream}30` }}
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div 
            className="absolute bottom-0 w-1"
            style={{ backgroundColor: colors.teal }}
            animate={{ 
              height: activeStage === 8 ? ['30%', '60%', '30%'] : ['20%', '40%', '20%'],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}