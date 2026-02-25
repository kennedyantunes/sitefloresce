"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE, SERVICES } from "@/lib/data";
import { Menu, X } from "lucide-react";
import Image from "next/image";

// Paleta de cores
const colors = {
  navy: "#0B2B40",
  teal: "#2A7A6E",
  sage: "#B8925A",
  cream: "#F5E6D3",
  earth: "#8B5A2B"
};

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* TOP BAR - Raízes e conexões */}
      <motion.div 
        className="relative overflow-hidden"
        style={{ backgroundColor: colors.navy }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Camada de terra */}
        <div className="absolute inset-0">
          <div className="absolute bottom-0 left-0 w-full h-8" 
               style={{ background: `linear-gradient(to top, ${colors.earth}40, transparent)` }} />
        </div>

        {/* Raízes decorativas */}
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`root-${i}`}
              className="absolute bottom-0"
              style={{
                left: `${10 + i * 20}%`,
                width: '1px',
                height: '30px',
                background: `linear-gradient(to top, ${colors.sage}60, transparent)`,
              }}
              animate={{
                height: ['20px', '35px', '20px'],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                delay: i * 0.2,
                repeat: Infinity,
              }}
            />
          ))}
        </div>

        {/* Linha orgânica superior */}
        <svg className="absolute top-0 left-0 w-full h-2" preserveAspectRatio="none">
          <motion.path
            d="M0,2 Q200,0 400,2 T800,2 T1200,2"
            stroke={colors.sage}
            strokeWidth="1"
            fill="none"
            strokeOpacity="0.3"
            animate={{
              d: [
                "M0,2 Q200,0 400,2 T800,2 T1200,2",
                "M0,2 Q200,4 400,2 T800,0 T1200,2",
                "M0,2 Q200,0 400,2 T800,2 T1200,2",
              ]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </svg>

        <div className="max-w-[1400px] mx-auto py-2 px-10 flex justify-end items-center gap-8 text-xs relative z-10">
          {[
            { href: `tel:${SITE.phone.replace(/\D/g, "")}`, icon: "phone", text: SITE.phone },
            { href: `mailto:${SITE.email}`, icon: "email", text: SITE.email },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              className="relative group"
              style={{ color: `${colors.cream}99` }}
              whileHover={{ color: colors.cream }}
            >
              {/* Elemento decorativo no hover */}
              <motion.div 
                className="absolute -inset-2 rounded-full"
                style={{ border: `1px solid ${colors.sage}30` }}
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              
              <span className="relative z-10 flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2">
                  {item.icon === "phone" ? (
                    <path d="M3.5 2.5L5.5 4.5L3.5 6.5L5.5 8.5L3.5 10.5" strokeLinecap="round"/>
                  ) : (
                    <path d="M11 3L8 6L11 9M3 3L6 6L3 9" strokeLinecap="round"/>
                  )}
                </svg>
                {item.text}
              </span>
            </motion.a>
          ))}
          
          <span style={{ color: `${colors.cream}30` }}>|</span>
          
          <motion.a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1.5 group relative"
            style={{ color: `${colors.cream}99` }}
            whileHover={{ color: colors.cream }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor">
                <circle cx="7" cy="7" r="4" strokeWidth="1.2"/>
                <path d="M11 3L11.01 2.99" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </motion.div>
            @floresceclinica
          </motion.a>
        </div>

        {/* Linha orgânica inferior */}
        <svg className="absolute bottom-0 left-0 w-full h-2" preserveAspectRatio="none">
          <motion.path
            d="M0,0 Q200,2 400,0 T800,0 T1200,0"
            stroke={colors.teal}
            strokeWidth="1"
            fill="none"
            strokeOpacity="0.3"
            animate={{
              d: [
                "M0,0 Q200,2 400,0 T800,0 T1200,0",
                "M0,0 Q200,-2 400,0 T800,2 T1200,0",
                "M0,0 Q200,2 400,0 T800,0 T1200,0",
              ]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </svg>
      </motion.div>

      {/* MAIN HEADER */}
      <motion.header 
        className={`sticky top-0 z-[200] transition-all duration-500`}
        style={{ 
          background: scrolled 
            ? `linear-gradient(135deg, ${colors.cream}dd, ${colors.cream}cc)`
            : colors.cream,
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Formas orgânicas de fundo */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Curvas suaves */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <motion.path
              d="M0,30 Q300,0 600,30 T1200,30"
              stroke={colors.sage}
              strokeWidth="1"
              fill="none"
              strokeOpacity="0.1"
              animate={{
                d: [
                  "M0,30 Q300,0 600,30 T1200,30",
                  "M0,30 Q300,60 600,30 T1200,30",
                  "M0,30 Q300,0 600,30 T1200,30",
                ]
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </svg>

          {/* Elementos flutuantes */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`float-${i}`}
              className="absolute rounded-full"
              style={{
                width: 100 + i * 50,
                height: 100 + i * 50,
                left: `${10 + i * 30}%`,
                top: '50%',
                background: `radial-gradient(circle at center, ${colors.teal}10, transparent)`,
                filter: 'blur(20px)',
              }}
              animate={{
                x: [0, 30, 0],
                y: [0, -20, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 8 + i,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Linha orgânica superior */}
        <svg className="absolute top-0 left-0 w-full h-4" preserveAspectRatio="none">
          <motion.path
            d="M0,4 Q400,0 800,4 T1600,4"
            stroke={colors.teal}
            strokeWidth="2"
            fill="none"
            strokeOpacity="0.2"
            animate={{
              d: [
                "M0,4 Q400,0 800,4 T1600,4",
                "M0,4 Q400,8 800,4 T1600,0",
                "M0,4 Q400,0 800,4 T1600,4",
              ]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </svg>

        <div className="max-w-[1400px] mx-auto flex items-center h-[90px] px-10 relative">
          {/* Elemento decorativo lateral - haste crescendo */}
          <motion.div 
            className="absolute left-0 top-0 bottom-0 w-px"
            style={{ 
              background: `linear-gradient(to bottom, transparent, ${colors.sage}40, ${colors.teal}40, ${colors.sage}40, transparent)`,
            }}
            animate={{
              scaleY: [0.8, 1.2, 0.8],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          />

          {/* LOGO - FLORESCE2 COM MOLDURA ORGÂNICA */}
          <Link href="/" className="relative group mr-12 flex-shrink-0">
            <div className="relative w-[180px] h-[60px]">
              {/* Molduras orgânicas */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 180 60">
                <motion.path
                  d="M20,10 Q40,5 60,10 Q80,15 100,10 Q120,5 140,10 Q160,15 160,30 Q160,45 140,50 Q120,55 100,50 Q80,45 60,50 Q40,55 20,50 Q0,45 0,30 Q0,15 20,10"
                  fill="none"
                  stroke={colors.sage}
                  strokeWidth="1.5"
                  strokeOpacity="0.3"
                  animate={{
                    strokeOpacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />
              </svg>

              {/* Imagem da logo */}
              <div className="absolute inset-2 overflow-hidden rounded-[30%_70%_40%_60%/50%_40%_60%_50%]">
                <Image
                  src="/images/FLORESCE2.png"
                  alt="Floresce"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Elementos decorativos - pétalas */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={`logo-petal-${i}`}
                  className="absolute w-6 h-6"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: `rotate(${i * 90}deg) translateY(-35px)`,
                  }}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2],
                    rotate: [`${i * 90}deg`, `${i * 90 + 10}deg`, `${i * 90}deg`],
                  }}
                  transition={{
                    duration: 3,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                >
                  <svg viewBox="0 0 20 20" fill="none" stroke={colors.sage} strokeWidth="1.2">
                    <path d="M10 2L15 7L10 12L5 7L10 2Z" />
                  </svg>
                </motion.div>
              ))}
            </div>

            {/* Efeito de brilho no hover */}
            <motion.div 
              className="absolute -inset-4 rounded-full"
              style={{ 
                background: `radial-gradient(circle at center, ${colors.teal}20, transparent)`,
                filter: 'blur(10px)',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileHover={{ opacity: 1, scale: 1.2 }}
              transition={{ duration: 0.5 }}
            />
          </Link>

          {/* DESKTOP NAV - COM CURVAS ORGÂNICAS */}
          <nav className="hidden lg:flex items-stretch flex-1 gap-1">
            {[
              { href: "/", label: "Início" },
              { href: "/sobre", label: "Sobre Nós" },
              { href: "/clinicas", label: "Nossas Clínicas" },
              { href: "/servicos", label: "Serviços" },
              { href: "/educacao", label: "Educação Continuada" },
            ].map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setHoveredLink(link.href)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <Link
                  href={link.href}
                  className="relative px-5 h-[90px] flex items-center"
                >
                  {/* Fundo orgânico no hover/active */}
                  <AnimatePresence>
                    {(hoveredLink === link.href || pathname === link.href) && (
                      <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg className="w-full h-full" viewBox="0 0 100 90">
                          <motion.path
                            d="M10,45 Q30,30 50,45 Q70,60 90,45"
                            fill="none"
                            stroke={colors.teal}
                            strokeWidth="2"
                            strokeOpacity="0.2"
                          />
                        </svg>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <span 
                    className="relative z-10 text-sm font-medium transition-colors"
                    style={{ 
                      color: pathname === link.href ? colors.teal : colors.navy,
                    }}
                  >
                    {link.label}
                  </span>

                  {/* Indicador orgânico de página ativa */}
                  {pathname === link.href && (
                    <motion.div 
                      className="absolute -bottom-1 left-1/2"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg width="20" height="10" viewBox="0 0 20 10">
                        <motion.path
                          d="M2,2 Q10,0 18,2"
                          stroke={colors.teal}
                          strokeWidth="2"
                          fill="none"
                          animate={{
                            d: [
                              "M2,2 Q10,0 18,2",
                              "M2,2 Q10,4 18,2",
                              "M2,2 Q10,0 18,2",
                            ]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                        />
                      </svg>
                    </motion.div>
                  )}
                </Link>

                {/* Elemento decorativo flutuante */}
                {hoveredLink === link.href && (
                  <motion.div
                    className="absolute -top-2 left-1/2 w-4 h-4"
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                  >
                    <svg viewBox="0 0 16 16" fill="none" stroke={colors.sage} strokeWidth="1.2">
                      <path d="M8 2L12 6L8 10L4 6L8 2Z" />
                    </svg>
                  </motion.div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA ORGÂNICO */}
          <motion.a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:block relative group ml-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Camadas orgânicas */}
            <div className="relative">
              {/* Anéis de energia */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={`ring-${i}`}
                  className="absolute inset-0 rounded-full"
                  style={{
                    border: `1px solid ${colors.teal}`,
                    opacity: 0.3 - i * 0.1,
                  }}
                  animate={{
                    scale: [1, 1.2 + i * 0.1, 1],
                    opacity: [0.3 - i * 0.1, 0, 0.3 - i * 0.1],
                  }}
                  transition={{
                    duration: 2.5,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                />
              ))}

              {/* Botão principal com forma orgânica */}
              <div 
                className="relative px-8 py-3 overflow-hidden"
                style={{ 
                  background: `linear-gradient(135deg, ${colors.teal}, ${colors.sage})`,
                  borderRadius: '40% 60% 30% 70% / 50% 40% 60% 50%',
                }}
              >
                {/* Brilho no hover */}
                <motion.div 
                  className="absolute inset-0"
                  style={{ 
                    background: `linear-gradient(90deg, transparent, ${colors.cream}40, transparent)`,
                  }}
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />

                <span className="relative z-10 flex items-center gap-2 text-sm font-semibold text-white whitespace-nowrap">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                    <path d="M3 8H13M13 8L10 5M13 8L10 11" strokeLinecap="round"/>
                  </svg>
                  Agendar Consulta
                </span>
              </div>
            </div>

            {/* Elementos decorativos flutuantes */}
            {[...Array(2)].map((_, i) => (
              <motion.div
                key={`cta-leaf-${i}`}
                className="absolute -z-10"
                style={{
                  left: i === 0 ? '-20px' : 'auto',
                  right: i === 1 ? '-20px' : 'auto',
                  top: i === 0 ? '-20px' : 'auto',
                  bottom: i === 1 ? '-20px' : 'auto',
                }}
                animate={{
                  rotate: [0, 45, -45, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 4,
                  delay: i * 0.3,
                  repeat: Infinity,
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.sage} strokeWidth="1.2">
                  <path d="M12 4L18 12L12 20L6 12L12 4Z" />
                </svg>
              </motion.div>
            ))}
          </motion.a>

          {/* HAMBURGER ORGÂNICO */}
          <motion.button
            className="ml-auto lg:hidden relative"
            onClick={() => setMobileOpen(!mobileOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <div className="relative w-10 h-10 flex items-center justify-center">
              {/* Fundo orgânico */}
              <motion.div 
                className="absolute inset-0 rounded-full"
                style={{ 
                  background: `radial-gradient(circle at center, ${colors.teal}20, transparent)`,
                }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />

              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -180, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 180, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <X size={24} color={colors.navy} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 180, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -180, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Menu size={24} color={colors.navy} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.button>
        </div>

        {/* Linha orgânica inferior */}
        <svg className="absolute bottom-0 left-0 w-full h-4" preserveAspectRatio="none">
          <motion.path
            d="M0,0 Q400,4 800,0 T1600,0"
            stroke={colors.sage}
            strokeWidth="2"
            fill="none"
            strokeOpacity="0.2"
            animate={{
              d: [
                "M0,0 Q400,4 800,0 T1600,0",
                "M0,0 Q400,-4 800,0 T1600,4",
                "M0,0 Q400,4 800,0 T1600,0",
              ]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </svg>
      </motion.header>

      {/* MOBILE MENU ORGÂNICO */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            className="fixed inset-x-0 top-[142px] bottom-0 z-[150] lg:hidden overflow-hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* Fundo com blur */}
            <div className="absolute inset-0" style={{ backgroundColor: `${colors.navy}cc`, backdropFilter: 'blur(10px)' }} />

            {/* Formas orgânicas de fundo */}
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
              <motion.path
                d="M0,300 Q400,200 800,300 T1600,300"
                stroke={colors.sage}
                strokeWidth="2"
                fill="none"
                strokeOpacity="0.1"
                animate={{
                  d: [
                    "M0,300 Q400,200 800,300 T1600,300",
                    "M0,300 Q400,400 800,300 T1600,200",
                    "M0,300 Q400,200 800,300 T1600,300",
                  ]
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                }}
              />
            </svg>

            {/* Conteúdo do menu */}
            <div className="relative h-full overflow-y-auto p-8">
              <div className="flex flex-col gap-4 max-w-sm mx-auto">
                {[
                  { href: "/", label: "Início" },
                  { href: "/sobre", label: "Sobre Nós" },
                  { href: "/clinicas", label: "Nossas Clínicas" },
                  { href: "/servicos", label: "Serviços" },
                  { href: "/educacao", label: "Educação Continuada" },
                ].map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="group relative block py-4 px-6"
                    >
                      {/* Fundo orgânico */}
                      <motion.div 
                        className="absolute inset-0 rounded-[30%_70%_40%_60%/40%_60%_30%_70%]"
                        style={{ 
                          background: pathname === link.href ? colors.teal : 'transparent',
                          opacity: pathname === link.href ? 0.2 : 0,
                        }}
                        whileHover={{ 
                          background: colors.teal,
                          opacity: 0.1,
                          scale: 1.05,
                        }}
                      />

                      <span 
                        className="relative z-10 text-lg font-medium"
                        style={{ color: pathname === link.href ? colors.cream : colors.cream }}
                      >
                        {link.label}
                      </span>

                      {/* Indicador orgânico */}
                      {pathname === link.href && (
                        <motion.div
                          className="absolute right-6 top-1/2 -translate-y-1/2"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        >
                          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={colors.sage}>
                            <path d="M5 10L8 13L15 6" strokeWidth="2"/>
                          </svg>
                        </motion.div>
                      )}
                    </Link>
                  </motion.div>
                ))}

                {/* CTA mobile */}
                <motion.a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-4 block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div 
                    className="relative px-8 py-4 text-center overflow-hidden"
                    style={{ 
                      background: `linear-gradient(135deg, ${colors.teal}, ${colors.sage})`,
                      borderRadius: '40% 60% 30% 70% / 50% 40% 60% 50%',
                    }}
                  >
                    <span className="relative z-10 text-white font-semibold flex items-center justify-center gap-2">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor">
                        <path d="M3 9H15M15 9L12 6M15 9L12 12" strokeLinecap="round"/>
                      </svg>
                      Agendar Consulta
                    </span>
                  </div>
                </motion.a>
              </div>
            </div>

            {/* Elementos decorativos */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={`mobile-deco-${i}`}
                className="absolute rounded-full"
                style={{
                  width: 200 + i * 100,
                  height: 200 + i * 100,
                  left: `${10 + i * 30}%`,
                  top: `${20 + i * 20}%`,
                  background: `radial-gradient(circle at center, ${colors.sage}20, transparent)`,
                  filter: 'blur(40px)',
                }}
                animate={{
                  x: [0, 50, 0],
                  y: [0, -30, 0],
                }}
                transition={{
                  duration: 10 + i,
                  repeat: Infinity,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}