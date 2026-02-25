// ─── Site-wide constants ────────────────────────────────────────────────────

export const SITE = {
  name: "Floresce",
  tagline: "Clínica de Medicina e Psicoterapia",
  phone: "(61) 98103-4773",
  whatsapp: "https://wa.me/5561981034773",
  email: "floresce.sac@gmail.com",
  instagram: "https://instagram.com/floresceclinica",
  tiktok: "https://tiktok.com/@floresceclinica",
  youtube: "https://youtube.com/@floresceclinica",
  handle: "@floresceclinica",
};

export const SERVICES = [
  {
    id: "neuropsicologia",
    icon: "🧠",
    num: "01",
    title: "Avaliação Neuropsicológica",
    badge: "Diagnóstico",
    short: "Mapeamento das funções cognitivas — memória, atenção, linguagem e funções executivas — para diagnóstico preciso e orientação terapêutica.",
    full: "A avaliação neuropsicológica é um processo diagnóstico que investiga o funcionamento cognitivo — memória, atenção, linguagem e funções executivas — relacionando-o ao comportamento e às emoções. Na Floresce, esse processo é conduzido com protocolos validados, laudos detalhados e uma abordagem humanizada.",
    tags: ["Crianças", "Adolescentes", "Adultos", "TDAH", "TEA", "Dificuldades de Aprendizagem", "Avaliação Cognitiva"],
  },
  {
    id: "psicoterapia",
    icon: "💬",
    num: "02",
    title: "Psicoterapia (TCC)",
    badge: "Terapia Individual",
    short: "Terapia Cognitivo-Comportamental baseada em evidências para desenvolvimento emocional, comportamental e qualidade de vida.",
    full: "A Terapia Cognitivo-Comportamental (TCC) é uma abordagem baseada em evidências que trabalha a relação entre pensamentos, emoções e comportamentos. Oferecemos atendimento individual para crianças, adolescentes e adultos, com foco no desenvolvimento de habilidades emocionais e comportamentais duradouras.",
    tags: ["Ansiedade", "Depressão", "Fobias", "TOC", "Autoestima", "Regulação Emocional"],
  },
  {
    id: "psiquiatria",
    icon: "🏥",
    num: "03",
    title: "Psiquiatria",
    badge: "Atendimento Médico",
    short: "Atendimento médico especializado para saúde mental, integrado às demais especialidades da clínica para um cuidado coordenado.",
    full: "Nossa equipe de psiquiatria oferece atendimento médico especializado para saúde mental com abordagem humanizada e baseada em evidências. O acompanhamento psiquiátrico na Floresce é integrado às demais especialidades, garantindo um cuidado completo e coordenado para cada paciente.",
    tags: ["Psiquiatria Infantil", "Adolescentes", "Adultos", "Transtornos do Humor", "Avaliação Diagnóstica"],
  },
  {
    id: "musicoterapia",
    icon: "🎵",
    num: "04",
    title: "Musicoterapia",
    badge: "Terapia Especializada",
    short: "Uso terapêutico da música como instrumento de comunicação, expressão emocional e desenvolvimento cognitivo.",
    full: "A musicoterapia utiliza a música e seus elementos como ferramentas terapêuticas para promover comunicação, expressão emocional, desenvolvimento cognitivo e bem-estar. É especialmente eficaz com crianças e adolescentes, complementando as demais abordagens da clínica.",
    tags: ["Crianças", "Adolescentes", "TEA", "Desenvolvimento", "Expressão Emocional"],
  },
  {
    id: "nutricao",
    icon: "🥗",
    num: "05",
    title: "Nutrição",
    badge: "Saúde Integrada",
    short: "Orientação nutricional integrada ao cuidado da saúde mental, com foco em desenvolvimento saudável e comportamento alimentar.",
    full: "Nosso serviço de nutrição é integrado ao cuidado da saúde mental, reconhecendo a relação entre alimentação, comportamento e bem-estar. Oferecemos orientação nutricional individualizada, com foco em desenvolvimento saudável e qualidade de vida para todas as idades.",
    tags: ["Saúde Mental", "Desenvolvimento Infantil", "Comportamento Alimentar", "Adultos"],
  },
  {
    id: "oficinas",
    icon: "🎨",
    num: "06",
    title: "Oficinas Terapêuticas",
    badge: "Grupos",
    short: "Grupos vivenciais que integram expressão artística, habilidades sociais e regulação emocional em ambiente estruturado.",
    full: "As oficinas terapêuticas são grupos vivenciais temáticos que integram expressão artística, movimento, criatividade e reflexão. São espaços lúdicos e seguros para aprendizados emocionais e sociais, conduzidos por profissionais da Floresce com abordagem interdisciplinar.",
    tags: ["Grupos", "Habilidades Sociais", "Expressão Criativa", "Regulação Emocional", "Crianças"],
  },
];

export const CLINICS = [
  {
    id: "asa-norte",
    tag: "Asa Norte",
    tagColor: "teal",
    emoji: "🏙️",
    bgClass: "bg-gradient-to-br from-[#1a3a50] to-[#0f2535]",
    title: "Unidade Asa Norte",
    address: "Ed. Rossi Esplanada Business, 15º andar\nAsa Norte – Brasília, DF",
    details: [
      { icon: "📍", text: "Próximo ao Brasília Shopping" },
      { icon: "🅿️", text: "Estacionamento gratuito nas vias laterais" },
      { icon: "🔵", text: "Zona Azul (rotativo) em frente ao edifício" },
    ],
    mapsUrl: "https://maps.google.com",
  },
  {
    id: "park-sul",
    tag: "Park Sul",
    tagColor: "teal",
    emoji: "🌳",
    bgClass: "bg-gradient-to-br from-[#1e3d30] to-[#122820]",
    title: "Unidade Park Sul",
    address: "Ed. The Union – SMAS\nPark Sul – Brasília, DF",
    details: [
      { icon: "🅿️", text: "Estacionamento externo gratuito no local" },
      { icon: "🔵", text: "Opção de rotativo nas imediações" },
      { icon: "☕", text: "Café e opções de almoço no térreo" },
    ],
    mapsUrl: "https://maps.google.com",
  },
  {
    id: "planaltina",
    tag: "Em breve",
    tagColor: "gold",
    emoji: "🌿",
    bgClass: "bg-gradient-to-br from-[#2a2a3a] to-[#1a1a28]",
    title: "Unidade Planaltina",
    address: "Planaltina – Distrito Federal",
    details: [
      { icon: "📅", text: "Informações em breve" },
      { icon: "📲", text: "Aguarde novidades nas redes sociais" },
    ],
    mapsUrl: null,
  },
];

export const TEAM = [
  {
    name: "Letícia de Lara",
    role: "Médica Psiquiatra",
    crp: "CRM · Especialista em Psiquiatria da Infância, Adolescência e Adulto",
    emoji: "👩‍⚕️",
    bg: "bg-gradient-to-br from-[#1a3040] to-[#243444]",
    bio: "Letícia é médica psiquiatra com especial atuação em saúde mental infanto-juvenil e adulta. Com formação sólida, acredita que o tratamento eficaz nasce da intersecção entre rigor científico e olhar humano. Sua experiência em psiquiatria clínica e seu comprometimento com a medicina baseada em evidências são pilares da Floresce.",
  },
  {
    name: "Nayara Calixto",
    role: "Psicóloga Clínica",
    crp: "CRP · Especialista em Terapia Cognitivo-Comportamental",
    emoji: "👩‍💼",
    bg: "bg-gradient-to-br from-[#1e3040] to-[#2a3a4a]",
    bio: "Nayara é psicóloga clínica com formação em Terapia Cognitivo-Comportamental (TCC), dedicada ao atendimento de crianças, adolescentes e adultos. Sua prática é orientada pela ciência e pela escuta atenta, sempre em busca de um cuidado que respeite a singularidade de cada pessoa e sua história.",
  },
];

export const PROCESS_STEPS = [
  { num: "01", title: "Primeiro Contato", text: "Entre em contato pelo WhatsApp ou e-mail. Nossa equipe irá acolher sua demanda e orientar sobre o melhor caminho." },
  { num: "02", title: "Consulta Inicial", text: "Realizamos uma escuta cuidadosa, compreendendo sua história, queixas e necessidades para traçar o melhor plano." },
  { num: "03", title: "Plano Integrado", text: "Nossa equipe elabora um plano terapêutico personalizado, integrando as especialidades necessárias ao seu caso." },
  { num: "04", title: "Acompanhamento", text: "Monitoramento contínuo do seu progresso, com ajustes no plano de cuidado conforme sua evolução." },
];

export const NAV_LINKS = [
  { label: "Início", href: "/" },
  { label: "Sobre Nós", href: "/sobre" },
  { label: "Nossas Clínicas", href: "/clinicas" },
  { label: "Serviços", href: "/servicos", hasDropdown: true },
  { label: "Educação Continuada", href: "/educacao" },
];
