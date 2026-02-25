"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SITE, SERVICES } from "@/lib/data";

// Paleta de cores
const colors = {
  navy: "#0B2B40",
  teal: "#2A7A6E",
  sage: "#B8925A",
  cream: "#F5E6D3",
  earth: "#8B5A2B"
};

// Ícones SVG para redes sociais (sem emojis)
const socialIcons = {
  instagram: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3" />
      <path d="M18 6L18.01 5.99" strokeLinecap="round" />
    </svg>
  ),
  tiktok: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 2H15C13 2 12 4 12 6V18C12 20 10 21 9 21" />
      <path d="M9 12H16" />
      <circle cx="9" cy="17" r="4" />
    </svg>
  ),
  youtube: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M10 10L15 12L10 14V10Z" />
    </svg>
  ),
};

// Ícones SVG para contato
const contactIcons = {
  whatsapp: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 21L5 16C4 14 3 12 3 10C3 6 7 3 12 3C17 3 21 6 21 10C21 14 17 17 12 17C10 17 9 17 8 16L3 21Z" />
      <circle cx="9" cy="10" r="1" fill="currentColor" />
      <circle cx="15" cy="10" r="1" fill="currentColor" />
    </svg>
  ),
  email: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7L12 13L21 7" />
    </svg>
  ),
  location: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2C8 2 4 5 4 9C4 13 12 22 12 22C12 22 20 13 20 9C20 5 16 2 12 2Z" />
      <circle cx="12" cy="9" r="2" fill="currentColor" fillOpacity="0.3" />
    </svg>
  ),
};

export default function Footer() {
  return (
    <motion.footer 
      className="relative overflow-hidden"
      style={{ backgroundColor: colors.navy }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Camada de solo/terra */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-full h-32" 
             style={{ background: `linear-gradient(to top, ${colors.earth}40, transparent)` }} />
      </div>

      {/* Elementos decorativos - raízes e hastes */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`root-${i}`}
            className="absolute bottom-0"
            style={{
              left: `${5 + i * 12}%`,
              width: '1px',
              height: '60px',
              background: `linear-gradient(to top, ${colors.sage}40, transparent)`,
            }}
            animate={{
              height: ['40px', '70px', '40px'],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 4,
              delay: i * 0.2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Elementos flutuantes - folhas e sementes */}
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
              y: [0, -20, 0, 20, 0],
              x: [0, 15, -15, 10, 0],
              rotate: [0, 45, -45, 30, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 10 + i,
              delay: i * 0.3,
              repeat: Infinity,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={colors.sage} strokeWidth="1" opacity="0.3">
              {i % 3 === 0 && <circle cx="8" cy="8" r="3" strokeDasharray="2 2" />}
              {i % 3 === 1 && <path d="M8 2L12 6L8 10L4 6L8 2Z" />}
              {i % 3 === 2 && <path d="M8 3C5 5 5 9 8 11C11 9 11 5 8 3Z" />}
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Linha de crescimento superior */}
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

      <div className="relative z-10 max-w-[1240px] mx-auto pt-16 pb-8 px-10">
        {/* Grid principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.6fr] gap-14 pb-12 border-b relative"
             style={{ borderColor: `${colors.cream}10` }}>
          
          {/* BRAND - COM LOGO FLORESCE2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              {/* Logo FLORESCE2 com moldura orgânica */}
              <motion.div 
                className="relative w-12 h-12"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Círculo de energia */}
                <motion.div 
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: `${colors.teal}30` }}
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0, 0.3],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                  }}
                />

                {/* Moldura orgânica */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 48 48">
                  <motion.path
                    d="M24,8 Q32,4 40,12 Q44,20 36,28 Q32,36 24,36 Q16,36 12,28 Q4,20 8,12 Q12,4 24,8"
                    fill="none"
                    stroke={colors.sage}
                    strokeWidth="1.5"
                    strokeOpacity="0.5"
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
                <div className="absolute inset-2 rounded-full overflow-hidden">
                  <Image
                    src="/images/FLORESCE2.png"
                    alt="Floresce"
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>
              
              <motion.span 
                className="font-cormorant text-xl font-semibold"
                style={{ color: colors.cream }}
                animate={{ 
                  y: [0, -1, 0],
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                }}
              >
                Floresce
              </motion.span>
            </div>

            <p className="text-sm leading-relaxed mb-5" style={{ color: `${colors.cream}70` }}>
              Clínica de medicina e psicoterapia integradas para crianças, adolescentes e adultos. 
              Onde ciência e cuidado caminham juntos.
            </p>

            {/* Redes sociais com efeitos */}
            <div className="flex gap-3">
              {[
                { href: SITE.instagram, icon: socialIcons.instagram, label: "Instagram" },
                { href: SITE.tiktok, icon: socialIcons.tiktok, label: "TikTok" },
                { href: SITE.youtube, icon: socialIcons.youtube, label: "YouTube" },
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ scale: 1.1 }}
                >
                  {/* Círculo de fundo */}
                  <motion.div 
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: `${colors.sage}20` }}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.2, 0, 0.2],
                    }}
                    transition={{
                      duration: 2.5,
                      delay: index * 0.2,
                      repeat: Infinity,
                    }}
                  />
                  
                  <div className="relative w-10 h-10 rounded-full flex items-center justify-center"
                       style={{ backgroundColor: `${colors.cream}10`, color: colors.cream }}>
                    {social.icon}
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Elemento decorativo - haste */}
            <motion.div 
              className="w-px h-0 mt-4"
              style={{ background: `linear-gradient(to top, ${colors.sage}, transparent)` }}
              animate={{
                height: ['0px', '40px', '0px'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />
          </motion.div>

          {/* SERVICES */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-xs font-bold tracking-[2px] uppercase mb-4" style={{ color: `${colors.cream}50` }}>
              Serviços
            </h4>
            <div className="space-y-2">
              {SERVICES.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <Link 
                    href={`/servicos#${service.id}`}
                    className="group relative inline-flex items-center gap-2 text-sm transition-colors"
                    style={{ color: `${colors.cream}70` }}
                  >
                    {/* Folha decorativa no hover */}
                    <motion.span 
                      className="absolute -left-4 opacity-0 group-hover:opacity-100"
                      animate={{ rotate: [0, 45, -45, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke={colors.sage} strokeWidth="1.2">
                        <path d="M6 2L9 5L6 8L3 5L6 2Z" />
                      </svg>
                    </motion.span>
                    <span className="group-hover:text-white transition-colors">{service.title}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* NAVEGAÇÃO */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xs font-bold tracking-[2px] uppercase mb-4" style={{ color: `${colors.cream}50` }}>
              Navegação
            </h4>
            <div className="space-y-2">
              {[
                { href: "/", label: "Início" },
                { href: "/sobre", label: "Sobre Nós" },
                { href: "/clinicas", label: "Nossas Clínicas" },
                { href: "/servicos", label: "Serviços" },
                { href: "/educacao", label: "Educação Continuada" },
              ].map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                >
                  <Link 
                    href={link.href}
                    className="group relative inline-flex items-center gap-2 text-sm transition-colors"
                    style={{ color: `${colors.cream}70` }}
                  >
                    <motion.span 
                      className="absolute -left-4 opacity-0 group-hover:opacity-100"
                      animate={{ rotate: [0, 45, -45, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke={colors.teal} strokeWidth="1.2">
                        <circle cx="6" cy="6" r="2" strokeDasharray="2 2" />
                      </svg>
                    </motion.span>
                    <span className="group-hover:text-white transition-colors">{link.label}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CONTATO */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-xs font-bold tracking-[2px] uppercase mb-4" style={{ color: `${colors.cream}50` }}>
              Contato
            </h4>
            <div className="space-y-4">
              {/* WhatsApp */}
              <motion.div 
                className="flex items-start gap-3 text-sm group"
                style={{ color: `${colors.cream}70` }}
                whileHover={{ x: 5 }}
              >
                <motion.span
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ color: colors.sage }}
                >
                  {contactIcons.whatsapp}
                </motion.span>
                <a 
                  href={SITE.whatsapp} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {SITE.phone} · WhatsApp
                </a>
              </motion.div>

              {/* Email */}
              <motion.div 
                className="flex items-start gap-3 text-sm group"
                style={{ color: `${colors.cream}70` }}
                whileHover={{ x: 5 }}
              >
                <motion.span
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ color: colors.sage }}
                >
                  {contactIcons.email}
                </motion.span>
                <a 
                  href={`mailto:${SITE.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE.email}
                </a>
              </motion.div>

              {/* Localização */}
              <motion.div 
                className="flex items-start gap-3 text-sm"
                style={{ color: `${colors.cream}70` }}
                whileHover={{ x: 5 }}
              >
                <motion.span
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ color: colors.sage }}
                >
                  {contactIcons.location}
                </motion.span>
                <span>
                  Brasília – DF<br />
                  <span className="text-xs" style={{ color: `${colors.cream}50` }}>
                    Asa Norte · Park Sul · Planaltina
                  </span>
                </span>
              </motion.div>
            </div>

            {/* Elemento decorativo - haste crescendo */}
            <motion.div 
              className="w-px h-0 mt-4"
              style={{ background: `linear-gradient(to top, ${colors.sage}, transparent)` }}
              animate={{
                height: ['0px', '40px', '0px'],
              }}
              transition={{
                duration: 3,
                delay: 0.5,
                repeat: Infinity,
              }}
            />
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div 
          className="flex justify-between items-center flex-wrap gap-3 text-xs mt-7"
          style={{ color: `${colors.cream}30` }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <span>© {new Date().getFullYear()} Clínica Floresce. Todos os direitos reservados.</span>
          
          {/* Selo com efeito */}
          <motion.div 
            className="flex items-center gap-2"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor">
              <circle cx="6" cy="6" r="2" strokeDasharray="2 2" />
            </svg>
            <span>CRM · CRP · Brasília, DF</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor">
              <circle cx="6" cy="6" r="2" strokeDasharray="2 2" />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* Linha de crescimento inferior */}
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

      {/* Partículas de encerramento */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`end-particle-${i}`}
            className="absolute w-1 h-1 rounded-full"
            style={{
              backgroundColor: colors.sage,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, -10, 0],
              scale: [0, 1, 0],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 4 + i,
              delay: i * 0.2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>
    </motion.footer>
  );
}