"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SITE } from "@/lib/data";

// Paleta de cores
const colors = {
  navy: "#0B2B40",
  teal: "#2A7A6E",
  sage: "#B8925A",
  cream: "#F5E6D3",
  earth: "#8B5A2B"
};

// ─── Section Tag ──────────────────────────────────────────────────────────────
export function SectionTag({ children }: { children: React.ReactNode }) {
  return <div className="section-tag">{children}</div>;
}

// ─── Section Heading ─────────────────────────────────────────────────────────
export function SectionHeading({ children, white }: { children: React.ReactNode; white?: boolean }) {
  return (
    <h2
      className={`font-cormorant text-[clamp(2rem,3vw,2.8rem)] font-medium leading-[1.18] tracking-[-0.2px] mb-3.5
        ${white ? "text-white" : "text-navy"}`}
    >
      {children}
    </h2>
  );
}

// ─── Page Hero Banner ─────────────────────────────────────────────────────────
export function PageHero({
  breadcrumb,
  title,
  subtitle,
}: {
  breadcrumb: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="bg-navy-md py-[72px] px-10">
      <div className="max-w-[1240px] mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <Link href="/" className="text-[0.78rem] text-white/45 hover:text-white/80 transition-colors no-underline">
            Início
          </Link>
          <span className="text-white/20 text-xs">/</span>
          <span className="text-[0.78rem] text-white/45">{breadcrumb}</span>
        </div>
        <h1 className="font-cormorant text-[clamp(2rem,4vw,3rem)] font-medium text-white mb-3 leading-tight">
          {title}
        </h1>
        <p className="text-[1rem] text-white/60 max-w-[600px] leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────
// ─── CTA Banner ───────────────────────────────────────────────────────────────
export function CtaBanner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.section
      ref={ref}
      className="relative py-24 px-10 overflow-hidden"
      style={{ backgroundColor: colors.teal }}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 1 }}
    >
      {/* Camada de solo/terra */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-full h-32" 
             style={{ background: `linear-gradient(to top, ${colors.earth}60, transparent)` }} />
      </div>

      {/* Linhas de crescimento - caules */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`stem-${i}`}
            className="absolute bottom-0"
            style={{
              left: `${5 + i * 12}%`,
              width: '2px',
              height: '100px',
              background: `linear-gradient(to top, ${colors.cream}40, transparent)`,
            }}
            animate={{
              height: ['80px', '120px', '80px'],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 4,
              delay: i * 0.2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Elementos flutuantes - sementes/folhas */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`float-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0, 30, 0],
              x: [0, 20, -20, 10, 0],
              rotate: [0, 45, -45, 30, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 8 + i,
              delay: i * 0.3,
              repeat: Infinity,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.cream} strokeWidth="1" opacity="0.3">
              {i % 3 === 0 && <circle cx="12" cy="12" r="4" strokeDasharray="2 2" />}
              {i % 3 === 1 && <path d="M12 4L16 12L12 20L8 12L12 4Z" />}
              {i % 3 === 2 && <path d="M12 6C8 9 8 15 12 18C16 15 16 9 12 6Z" />}
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Conteúdo principal */}
      <div className="relative z-10 max-w-[800px] mx-auto text-center">
        {/* Elemento decorativo superior - broto */}
        <motion.div 
          className="flex justify-center mb-6"
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        >
          <div className="relative">
            {/* Círculo de energia */}
            <motion.div 
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: `${colors.cream}30` }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0, 0.3],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
              }}
            />
            
            {/* Ícone de broto */}
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke={colors.cream} strokeWidth="1.5">
              <path d="M24 10V38M24 10C18 16 18 26 24 32M24 10C30 16 30 26 24 32" strokeLinecap="round" />
              <path d="M18 30L24 36L30 30" strokeLinecap="round" />
            </svg>
          </div>
        </motion.div>

        {/* Título com animação de crescimento */}
        <motion.h2 
          className="font-cormorant text-4xl lg:text-5xl font-light mb-4"
          style={{ color: colors.cream }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Dê o primeiro passo
          <motion.span 
            className="block text-5xl lg:text-6xl mt-2"
            style={{ color: colors.cream }}
            animate={{ 
              textShadow: [
                `0 0 0px ${colors.cream}`,
                `0 0 20px ${colors.cream}`,
                `0 0 0px ${colors.cream}`,
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            pelo seu bem-estar
          </motion.span>
        </motion.h2>

        {/* Descrição com fade */}
        <motion.p 
          className="text-base lg:text-lg leading-relaxed mb-8 max-w-2xl mx-auto"
          style={{ color: `${colors.cream}90` }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          Nossa equipe está pronta para acolher você ou sua família. 
          Agende sua consulta e conheça um cuidado verdadeiramente integrado.
        </motion.p>

        {/* CTA com efeito de crescimento */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
        >
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-block"
          >
            {/* Elementos decorativos ao redor do botão */}
            <motion.div 
              className="absolute -inset-3 rounded-full"
              style={{ border: `1px solid ${colors.cream}30` }}
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
              }}
            />

            {/* Botão principal */}
            <motion.div
              className="relative overflow-hidden rounded-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Fundo do botão */}
              <div 
                className="px-10 py-4 relative"
                style={{ 
                  backgroundColor: colors.cream,
                  color: colors.teal,
                }}
              >
                {/* Elemento de crescimento no hover */}
                <motion.div 
                  className="absolute inset-0"
                  style={{ 
                    background: `linear-gradient(90deg, transparent, ${colors.sage}30, transparent)`,
                  }}
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />

                {/* Conteúdo do botão */}
                <span className="relative z-10 flex items-center gap-2 font-semibold">
                  <motion.svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 20 20" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    <path d="M3 10H17M17 10L13 6M17 10L13 14" strokeLinecap="round" strokeLinejoin="round"/>
                  </motion.svg>
                  Agendar pelo WhatsApp
                </span>
              </div>
            </motion.div>

            {/* Folhas decorativas ao redor do botão */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={`leaf-${i}`}
                className="absolute -z-10"
                style={{
                  left: i % 2 === 0 ? '-20px' : 'auto',
                  right: i % 2 === 1 ? '-20px' : 'auto',
                  top: i < 2 ? '-20px' : 'auto',
                  bottom: i >= 2 ? '-20px' : 'auto',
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
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.cream} strokeWidth="1" opacity="0.5">
                  <path d="M12 4L16 10L12 16L8 10L12 4Z" />
                </svg>
              </motion.div>
            ))}
          </a>
        </motion.div>

        {/* Elementos de solo/raízes na base */}
        <motion.div 
          className="flex justify-center gap-4 mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`root-${i}`}
              className="w-1 h-6"
              style={{ backgroundColor: `${colors.earth}60` }}
              animate={{
                height: ['20px', '30px', '20px'],
                y: [0, 2, 0],
              }}
              transition={{
                duration: 2.5,
                delay: i * 0.2,
                repeat: Infinity,
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Partículas de luz/pólen */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`light-${i}`}
            className="absolute w-1 h-1 rounded-full"
            style={{
              backgroundColor: colors.cream,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, -15, 0],
              scale: [0, 1, 0],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 3 + i,
              delay: i * 0.3,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Linhas de crescimento nas laterais */}
      <motion.div 
        className="absolute left-4 top-0 bottom-0 w-px"
        style={{ background: `linear-gradient(to bottom, transparent, ${colors.cream}30, transparent)` }}
        animate={{
          scaleY: [0.8, 1.2, 0.8],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />
      <motion.div 
        className="absolute right-4 top-0 bottom-0 w-px"
        style={{ background: `linear-gradient(to bottom, transparent, ${colors.cream}30, transparent)` }}
        animate={{
          scaleY: [0.8, 1.2, 0.8],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />
    </motion.section>
  );
}

// ─── Service Tag Pill ─────────────────────────────────────────────────────────
export function TagPill({ label }: { label: string }) {
  return (
    <span className="bg-off border border-border text-mid text-[0.78rem] px-3 py-1 rounded-[4px]">
      {label}
    </span>
  );
}
