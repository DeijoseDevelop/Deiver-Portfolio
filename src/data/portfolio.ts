export interface MediaAsset {
  /** Ruta de la imagen en /public/images/... (déjala vacía "" para mostrar el marco esqueleto) */
  src: string;
  alt: string;
  /** Guía visual en el esqueleto: dimensiones recomendadas y nombre de archivo */
  placeholderHint: string;
  /** Relación de aspecto CSS, ej. "3 / 4", "16 / 10", "1 / 1" */
  aspectRatio?: string;
}

export interface NavItem {
  label: string;
  to?: string;
  external?: boolean;
  children?: { label: string; to: string; external?: boolean }[];
}

export interface EditorialSplit {
  id: string;
  eyebrow: string;
  mediaPosition: 'left' | 'right';
  title: string;
  body: string;
  ctaLabel: string;
  ctaTo: string;
  ctaExternal?: boolean;
  media: MediaAsset;
}

export interface CapabilityCard {
  title: string;
  description: string;
  ctaLabel: string;
  ctaTo: string;
  external?: boolean;
}

export interface TechGroup {
  category: string;
  items: string[];
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  summary: string;
  role: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  featuredOnHome?: boolean;
  cover: MediaAsset;
  challenge: string;
  solution: string;
  highlights: string[];
  metrics?: ProjectMetric[];
  gallery: MediaAsset[];
}

export interface OpenSourceProduct {
  type: string;
  name: string;
  teaser: string;
  href?: string;
  external?: boolean;
  comingSoon?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
  code?: {
    label: string;
    content: string;
  };
  notice?: string;
}

export interface ArticleItem {
  slug: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  sections: ArticleSection[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  focus?: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
}

export interface UsesCategory {
  category: string;
  items: { name: string; detail: string; url?: string }[];
}

export interface ContactOption {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  defaultSubject: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'web';
  label: string;
  url: string;
}

export const portfolio = {
  brand: {
    name: 'Deiver Vasquez',
    fullName: 'Deiver Vasquez',
    monogram: 'DV',
    role: 'Full Stack Engineer & Systems Architect',
    email: 'deiver.vasquezm@gmail.com',
    phone: '+57 304 670 1922',
    location: 'Cartagena, Colombia',
    resumeUrl: '/CV_Deiver_Vasquez_Full_Stack_Developer.pdf',
    copyright: '© 2026 Deiver Vasquez. Todos los derechos reservados.',
    tagline: 'Full Stack Engineer & Creator of',
    orgName: 'Elur',
    orgUrl: 'https://elur.dev',
  },

  nav: [
    { label: 'Open Source', to: '/open-source' },
    {
      label: 'Servicios',
      children: [
        { label: 'Ingeniería & Arquitectura', to: '/services' },
        { label: 'Consultoría Técnica', to: '/services#faq' },
      ],
    },
    { label: 'Proyectos', to: '/work' },
    { label: 'Sobre mí', to: '/about' },
    {
      label: 'Más',
      children: [
        { label: 'Notas técnicas (Blog)', to: '/blog' },
        { label: 'Currículum (The Details)', to: '/resume' },
        { label: 'Setup & Herramientas', to: '/uses' },
        { label: 'GitHub', to: 'https://github.com/DeijoseDevelop', external: true },
      ],
    },
    { label: 'Contacto', to: '/contact' },
  ] as NavItem[],

  headerAction: {
    label: 'Hablemos',
    to: '/contact',
  },

  hero: {
    lineOne: 'Full Stack Engineer',
    lineTwo: '& Systems Architect.',
    primaryCta: {
      label: 'Trabajemos juntos',
      to: '/contact',
    },
    secondaryCta: {
      label: 'Explorar proyectos',
      to: '/work',
    },
    /** Opcional: video en loop (MP4/WebM en /public/videos/) o imagen atmosférica oscura detrás del Hero */
    backdropVideo: '',
    backdropImage: '/images/hero-coffee.webp',
  },

  editorialSplits: [
    {
      id: 'architecture',
      eyebrow: 'Enfoque principal',
      mediaPosition: 'left',
      title: 'Diseño y construyo software pensado para escalar.',
      body: 'Me enfoco en resolver problemas complejos de arquitectura con soluciones claras y mantenibles. Desde plataformas web multi-región hasta servicios distribuidos en backend, trabajo cuidando tanto la estructura interna del sistema como la experiencia final de quien lo usa.',
      ctaLabel: 'Cómo trabajo →',
      ctaTo: '/services',
      media: {
        src: '/images/portrait-main.webp',
        alt: 'Retrato editorial de Deiver Vasquez',
        placeholderHint: 'portrait-main.webp · 1500 × 2000 (3:4)',
        aspectRatio: '3 / 4',
      },
    },
    {
      id: 'opensource',
      eyebrow: 'Open Source · elur.dev',
      mediaPosition: 'right',
      title: 'Mi otra pasión es crear herramientas para desarrolladores.',
      body: 'Buena parte de mi criterio como ingeniero nace construyendo tecnología propia. Soy el creador de Elur, un framework reactivo en TypeScript orientado a simplicidad y rendimiento, junto a un ecosistema de librerías y un runtime multiplataforma de código abierto.',
      ctaLabel: 'Explorar Open Source →',
      ctaTo: '/open-source',
      media: {
        src: '/images/workspace-editorial.webp',
        alt: 'Espacio de trabajo nocturno con café y código',
        placeholderHint: 'workspace-editorial.jpg · 1500 × 2000 (3:4)',
        aspectRatio: '3 / 4',
      },
    },
  ] as EditorialSplit[],

  capabilitiesSection: {
    eyebrow: 'Capacidades',
    title: 'Ingeniería de extremo a extremo.',
    items: [
      {
        title: 'Arquitectura Frontend',
        description:
          'Aplicaciones web de gran escala, microfrontends y bases de código modulares pensadas para evolucionar con equipos multidisciplinarios.',
        ctaLabel: 'Ver proyectos',
        ctaTo: '/work',
      },
      {
        title: 'Backend & Servicios',
        description:
          'Diseño de APIs, microservicios y procesamiento asíncrono priorizando estabilidad, baja latencia y claridad en el modelo de datos.',
        ctaLabel: 'Ver currículum',
        ctaTo: '/resume',
      },
      {
        title: 'Frameworks & Tooling',
        description:
          'Construcción de runtimes reactivos, librerías internas, plugins de compilación y herramientas que elevan la productividad de ingeniería.',
        ctaLabel: 'Ver Open Source',
        ctaTo: '/open-source',
      },
      {
        title: 'Multiplataforma',
        description:
          'Productos que conviven entre web, móvil y escritorio con arquitecturas compartidas y soporte real para escenarios offline-first.',
        ctaLabel: 'Ver Elur Universal',
        ctaTo: '/work/elur-universal',
      },
      {
        title: 'IA & Tiempo Real',
        description:
          'Sistemas conversacionales de baja latencia, inferencia local, comunicación bidireccional y protocolos para agentes inteligentes.',
        ctaLabel: 'Ver caso',
        ctaTo: '/work/multimodal-local-ai-engine',
      },
      {
        title: 'Consultoría Técnica',
        description:
          'Acompañamiento en decisiones críticas de arquitectura, rendimiento, automatización de entregas y modernización de plataformas.',
        ctaLabel: 'Ver proceso',
        ctaTo: '/services',
      },
    ] as CapabilityCard[],
  },

  stackSection: {
    eyebrow: 'Stack habitual',
    headline: 'Tecnologías que elijo según el problema, no por moda.',
    groups: [
      {
        category: 'Lenguajes',
        items: ['TypeScript', 'Go', 'Python', 'Java', 'Dart', 'C++'],
      },
      {
        category: 'Web & Multiplataforma',
        items: ['React', 'Next.js', 'Elur', 'Flutter', 'React Native', 'Tauri'],
      },
      {
        category: 'Backend & APIs',
        items: ['Django', 'Gin / Fiber', 'Node.js', 'NestJS', 'Spring Boot', 'GraphQL'],
      },
      {
        category: 'Datos & Mensajería',
        items: ['PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'RabbitMQ'],
      },
      {
        category: 'Infraestructura & Calidad',
        items: ['Docker', 'AWS / GCP / Azure', 'GitHub Actions', 'Jest / Cypress'],
      },
      {
        category: 'Arquitectura',
        items: ['Microfrontends', 'Microservicios', 'Offline-First', 'Server-Driven UI', 'MCP'],
      },
    ] as TechGroup[],
  },

  projectsSection: {
    eyebrow: 'Trabajo seleccionado',
    headline: 'Algunos de los sistemas, productos y proyectos open source que he construido.',
  },

  projects: [
    {
      slug: 'elur-framework',
      title: 'Elur',
      category: 'Open Source · Web Framework',
      year: '2026',
      client: 'Open Source',
      summary:
        'Framework reactivo en TypeScript construido sobre señales finas y plantillas etiquetadas: sin Virtual DOM, sin paso de compilación obligatorio y cero dependencias de runtime. ~21 KB comprimidos con un motor reactivo push-pull versionado que elimina glitches por diseño.',
      role: 'Creador y mantenedor',
      stack: ['TypeScript', 'Signals', 'Vite', 'SSR / SSG', 'Tooling'],
      liveUrl: 'https://elur.dev',
      repoUrl: 'https://github.com/elurjs',
      featuredOnHome: true,
      cover: {
        src: '/images/elur-framework.webp',
        alt: 'Elur Framework',
        placeholderHint: 'elur-framework.jpg · 1600 × 1060 (3:2)',
        aspectRatio: '3 / 2',
      },
      challenge:
        'Los frameworks dominantes resuelven la actualización de interfaces con reconciliación de árboles completos y capas de abstracción que el desarrollador termina depurando. El reto era demostrar que un modelo de reactividad granular — donde cada binding conoce exactamente la señal que lo alimenta — puede ofrecer una experiencia de desarrollo completa (router, formularios, stores, SSR) sin Virtual DOM, sin dependencias y sin sacrificar ergonomía. Además, la primera versión del grafo reactivo tenía un defecto estructural medido en benchmarks propios: las dependencias en diamante re-evaluaban de forma exponencial (~2^K ejecuciones por escritura) y las cadenas profundas chocaban con un límite artificial de profundidad.',
      solution:
        'Elur 4 reescribió el motor reactivo desde cero con una arquitectura push-pull versionada: cada productor lleva una versión y existe una época global; las escrituras solo invalidan (push) y los cómputos se refrescan de forma perezosa al leerse (pull), con corte temprano cuando ninguna fuente cambió de verdad. El resultado verificado: un diamante evalúa exactamente una vez por escritura, el early cutoff es exacto (cero ejecuciones si el valor no cambia) y cadenas de 200 computeds anidados funcionan sin límite artificial. Encima del núcleo, defineComponent aporta props vivas y ciclo de vida con ownership determinista (createRoot/onCleanup), y el compilador opcional de build-time baja las plantillas html`` a código DOM imperativo — escrituras directas señal→DOM sin efectos genéricos — para renders entre 25 y 44 % más rápidos.',
      highlights: [
        'Motor reactivo push-pull versionado sin glitches: las dependencias en diamante propagan valores consistentes y los efectos nunca observan estado rasgado.',
        '1.13× de media geométrica en js-framework-benchmark — en el mismo nivel de SolidJS y por delante de Svelte (1.17×) y Vue.',
        '~63 KB minificado / ~21 KB gzip, cero dependencias, TypeScript-first con subpath imports para tree-shaking granular.',
        '831 tests con 90.7 % de cobertura, más suite de benchmarks interna que documenta cada iteración del grafo reactivo con cifras y reproducción.',
        'Ecosistema completo: Elur Kit (routing por archivos, SSG/SSR/ISR, streaming, islands, server actions, colecciones de contenido), query (CQRS con cola offline), auth, i18n, ionic, devtools, extensión VSCode, language server y plugin de Vite con HMR que preserva estado.',
      ],
      metrics: [
        { value: '1.13×', label: 'js-framework-benchmark' },
        { value: '~21 KB', label: 'gzip · cero dependencias' },
        { value: '831', label: 'tests · 90.7 % cobertura' },
        { value: '25–44 %', label: 'renders más rápidos vía compilador' },
      ],
      gallery: [
        {
          src: '/images/elur-overview.webp',
          alt: 'Vista general del ecosistema Elur',
          placeholderHint: 'elur-overview.jpg · 1920 × 1080 (16:9)',
          aspectRatio: '16 / 9',
        },
      ],
    },
    {
      slug: 'elur-universal',
      title: 'Elur Universal',
      category: 'Open Source · Cross-Platform Runtime',
      year: '2026',
      client: 'Open Source',
      summary:
        'Una especificación de UI multiplataforma con hosts de referencia y un kit de conformidad: un único árbol declarativo (el IR), un solo reconciler y un protocolo de mutaciones que los hosts materializan en vistas reales del sistema operativo — sin WebView en móvil ni canvas en web.',
      role: 'Arquitecto y creador',
      stack: ['TypeScript', 'Kotlin', 'C++', 'GTK4', 'WinUI 3', 'MCP'],
      repoUrl: 'https://github.com/elurjs/elur-universal',
      featuredOnHome: true,
      cover: {
        src: '/images/elur-universal.webp',
        alt: 'Elur Universal',
        placeholderHint: 'elur-universal.jpg · 1200 × 1500 (4:5)',
        aspectRatio: '4 / 5',
      },
      challenge:
        'Las soluciones multiplataforma existentes fuerzan un compromiso: o envuelves una WebView y heredas sus costes de memoria y rendimiento, o pintas en canvas y pierdes accesibilidad, texto e integración nativa con el sistema. El reto era responder una pregunta más ambiciosa: ¿puede una misma base de código producir vistas reales del sistema operativo en Android, DOM semántico con SSR en web y ventanas nativas en escritorio — con paridad geométrica medible entre plataformas y sin que el desarrollador escriba una sola línea condicional por plataforma?',
      solution:
        'La arquitectura se organiza como especificación antes que como implementación: un IR declarativo inmutable, un reconciler único, una Display List binaria como protocolo de mutaciones versionado (ABI v11) y hosts de referencia por plataforma que aplican esas operaciones sin tomar decisiones de estructura. Cada contrato está versionado y exige ADR para cambiar. El principio rector es «100 % nativo cuando quieras, un mismo código cuando puedas»: scroll, gestos, animaciones y edición de texto se ejecutan en el host a partir de descriptores — JavaScript decide, no conduce frame a frame. Hermes produce el bytecode de producción móvil (HBC 99), QuickJS-ng sirve desarrollo y desktop, y V8 la web. Encima, una capa de Server-Driven UI con envelopes firmados Ed25519 y adaptador A2UI/MCP permite a agentes actualizar interfaces vivas de forma verificable.',
      highlights: [
        'Paridad geométrica verificada: 168/168 nodos idénticos entre web y Android en la app de referencia (Mareas), con matriz multi-eje de viewports, modo oscuro, RTL y escala de fuente — 0 divergencias.',
        'El TCK (Technology Compatibility Kit) define qué significa «ser Elur» en niveles T1–T4: 35/35 en sesión y 18/18 en módulos verificados en dispositivo físico Android, 40/40 en host Linux.',
        '90.7 % de líneas compartidas entre plataformas en la app de referencia, con 0 líneas de Kotlin escritas por el desarrollador.',
        'PetRutine, la primera app construida por un tercero usando solo los paquetes públicos de npm, corre en web, Android y Windows nativo con la misma base de código.',
        'Virtualización nativa medida: máximo 21 vistas vivas para listas de 1000 elementos con 0.02 % de jank; transporte binario 16–50× más rápido de parsear que JSON y ~46 % más compacto.',
        '134 archivos de tests unitarios / 1.268 tests, más gates de paridad en QuickJS-ng real, typecheck y builds nativos de Linux y Android en CI.',
      ],
      metrics: [
        { value: '168/168', label: 'paridad de nodos web ↔ Android' },
        { value: '90.7 %', label: 'código compartido medido' },
        { value: '1,268', label: 'tests en gates de CI' },
        { value: '0.02 %', label: 'jank en listas de 1000 elementos' },
      ],
      gallery: [
        {
          src: '/images/elur-universal-arch.webp',
          alt: 'Arquitectura de Elur Universal',
          placeholderHint: 'elur-universal-arch.jpg · 1920 × 1080 (16:9)',
          aspectRatio: '16 / 9',
        },
      ],
    },
    {
      slug: 'kora-hub',
      title: 'Kora Hub',
      category: 'Open Source · Local-First Software',
      year: '2025',
      client: 'Open Source',
      summary:
        'Workspace self-hosted que unifica gestión documental y de proyectos: los documentos se escriben en Markdown, las tareas viven dentro de esos documentos y todas las vistas — kanban, tabla, calendario — se generan automáticamente de ese contenido. Un solo binario Go con el frontend embebido.',
      role: 'Creador y desarrollador full-stack',
      stack: ['Go', 'SQLite', 'Elur', 'Capacitor', 'Docker'],
      repoUrl: 'https://github.com/DeijoseDevelop/Kora-Hub',
      featuredOnHome: false,
      cover: {
        src: '/images/kora-hub.webp',
        alt: 'Kora Hub',
        placeholderHint: 'kora-hub.jpg · 1600 × 1060 (3:2)',
        aspectRatio: '3 / 2',
      },
      challenge:
        'El mercado de herramientas de conocimiento está fragmentado en dos mundos que no se hablan: los gestores documentales (Notion, Obsidian) y los gestores de proyectos (Plane, Linear, Jira). El usuario termina con la documentación en un lugar, las tareas en otro y los archivos en un tercero — y las alternativas self-hosted «completas» exigen 5 servicios y 2–4 GB de RAM. El insight diferenciador de Kora Hub: las tareas son datos extraídos de los documentos, no filas de una base de datos ajena. La documentación y la ejecución nacen juntas y nunca se divorcian.',
      solution:
        'Seis principios no negociables gobiernan la arquitectura: los archivos Markdown en disco son la verdad canónica (SQLite es solo un índice reconstruible), offline-first desde el nacimiento, un solo artefacto desplegable, API-first, presupuesto máximo de 100 MB de RAM y un solo codebase de cliente. El backend es un binario Go único con el frontend Elur embebido via embed.FS — desplegable con un contenedor Docker de ~36 MB sobre scratch. El motor de tareas embebidas parsea el Markdown con round-trip garantizado al byte: marcar una tarea reescribe `- [ ]` a `- [x]` conservando exactamente sus metadatos (`#fecha @proyecto !prioridad ~asignado`). La sincronización es por delta con cursores, idempotency-keys y resolución last-writer-wins que preserva la versión perdedora en historial.',
      highlights: [
        'Las tareas viven dentro de los documentos Markdown: kanban, tabla y calendario son lentes sobre la misma fuente de verdad, nunca copias desincronizadas.',
        'Parser de tareas con round-trip verificado al byte y suite de tests; el PATCH desde el kanban reescribe la línea canónica conservando todos los metadatos.',
        'Búsqueda full-text con SQLite FTS5, índice incremental por content_hash y extractor de backlinks [[wikilinks]].',
        'Cola offline en el cliente con idempotency-keys: push/pull automático al reconectar, mirror local en IndexedDB y replay de comandos.',
        'Quick Add en lenguaje natural con fechas relativas que anexa la línea canónica a Inbox.md, y paleta de comandos universal (Ctrl+K).',
        'sqlc generando código type-safe desde SQL — cero ORM; JWT stateless con refresh rotativo; Docker scratch de ~36 MB con CI en GitHub Actions y GoReleaser.',
      ],
      metrics: [
        { value: '~36 MB', label: 'imagen Docker completa' },
        { value: '< 100 MB', label: 'presupuesto de RAM por instancia' },
        { value: '1', label: 'binario · cero dependencias externas' },
        { value: '100 %', label: 'round-trip del parser al byte' },
      ],
      gallery: [],
    },
    {
      slug: 'multimodal-local-ai-engine',
      title: 'Motor Conversacional de IA',
      category: 'Systems & AI · Tiempo Real',
      year: '2024',
      client: 'Proyecto Privado',
      summary:
        'Arquitectura de conversación multimodal por voz y texto ejecutando inferencia local con baja latencia y alta concurrencia.',
      role: 'Arquitecto backend y de sistemas',
      stack: ['Go', 'C++ (CGO)', 'llama.cpp', 'WebSockets', 'Microservicios'],
      featuredOnHome: false,
      cover: {
        src: '/images/ai-engine.webp',
        alt: 'Motor Conversacional de IA',
        placeholderHint: 'ai-engine.jpg · 1600 × 1060 (3:2)',
        aspectRatio: '3 / 2',
      },
      challenge:
        'Construir una experiencia conversacional fluida por voz sin depender de la latencia ni de los costos recurrentes de APIs externas en la nube. El objetivo exigía inferencia local real: audio entrando y saliendo en tiempo real, orquestación concurrente de múltiples sesiones y generación de tokens con la velocidad suficiente para que la conversación no se sintiera robótica.',
      solution:
        'Servicios concurrentes en Go integrados directamente con C++ mediante CGO para ejecutar llama.cpp en proceso — sin hop de red entre el orquestador y el modelo — junto a pipelines de streaming de audio y comunicación full-duplex sobre WebSockets. La arquitectura de microservicios separa ingestión de audio, inferencia y síntesis, permitiendo escalar cada cuello de botella de forma independiente.',
      highlights: [
        'Procesamiento concurrente de audio y texto en tiempo real sobre WebSockets.',
        'Integración directa Go ↔ C++ (CGO) para ejecutar inferencia local sin latencia de red inter-proceso.',
        'Reducción sustancial de latencia frente a flujos completamente remotos, con costos de inferencia independientes del volumen de uso.',
      ],
      gallery: [],
    },
    {
      slug: 'siigo-ecommerce-microfrontends',
      title: 'E-Commerce Multi-Región',
      category: 'Arquitectura Web · Microfrontends',
      year: '2025',
      client: 'Siigo',
      summary:
        'Evolución arquitectónica de una plataforma comercial multi-país basada en microfrontends, componentes compartidos y flujos de compra de alta disponibilidad.',
      role: 'Full Stack Engineer',
      stack: ['Next.js', 'React', 'TypeScript', 'GraphQL', 'CI/CD', 'Azure'],
      featuredOnHome: false,
      cover: {
        src: '/images/ecommerce-platform.webp',
        alt: 'Plataforma E-Commerce Multi-Región',
        placeholderHint: 'ecommerce-platform.jpg · 1600 × 1060 (3:2)',
        aspectRatio: '3 / 2',
      },
      challenge:
        'Mantener consistencia técnica, velocidad de entrega y calidad de experiencia a través de múltiples mercados regionales con reglas de negocio propias. Cada país exige validaciones, integraciones de pago y catálogos distintos, pero la plataforma no puede permitirse divergencia de código por región ni despliegues que interrumpan el flujo comercial.',
      solution:
        'Arquitectura de microfrontends con librería compartida de componentes y contratos, instrumentación centralizada de analítica, optimización continua de rendimiento y despliegues coordinados sin interrupciones. Los límites entre aplicaciones siguen dominios de negocio, de modo que cada equipo puede evolucionar su superficie sin acoplar al resto de la plataforma.',
      highlights: [
        'Base compartida que acelera la entrega entre múltiples aplicaciones y mantiene coherencia visual y de comportamiento.',
        'Pipelines automatizados de calidad y rendimiento integrados al flujo de despliegue continuo en Azure.',
        'Flujos de compra, validación e integraciones externas operando de forma estable en varios países simultáneamente.',
      ],
      metrics: [
        { value: '5', label: 'países en producción' },
        { value: '50K+', label: 'requests diarios' },
        { value: '99.9 %', label: 'uptime de la plataforma' },
      ],
      gallery: [],
    },
    {
      slug: 'iron-bikers-app',
      title: "Iron Biker's",
      category: 'Producto Móvil · Tiempo Real',
      year: '2024',
      client: "Iron Biker's Club",
      summary:
        'Plataforma integral para clubes de motociclismo: tracking GPS en tiempo real durante las rodadas, alertas de emergencia SOS con ficha médica, gestión de eventos y miembros, y una arquitectura multi-tenant con app móvil, panel web y backend distribuido.',
      role: 'Desarrollador móvil y backend',
      stack: ['Elur', 'Capacitor', 'NestJS', 'Go', 'PostgreSQL', 'Redis'],
      featuredOnHome: false,
      cover: {
        src: '/images/iron-bikers.webp',
        alt: "Aplicación Iron Biker's",
        placeholderHint: 'iron-bikers.jpg · 1600 × 1060 (3:2)',
        aspectRatio: '3 / 2',
      },
      challenge:
        'Una comunidad de motociclistas necesitaba algo que ninguna app genérica resuelve: coordinar rodadas en carretera con posiciones en vivo de todos los riders y responder en segundos ante una emergencia. El sistema tenía que funcionar con conectividad intermitente en ruta, escalar a múltiples clubes independientes sobre la misma infraestructura y mantener el costo operativo bajo control desde el primer día.',
      solution:
        'Plataforma multi-tenant donde cada club opera aislado por club_id con Row-Level Security en PostgreSQL. La arquitectura separa deliberadamente responsabilidades por capa: la API en NestJS (Fastify) es la fuente de verdad sobre PostgreSQL 16 + PostGIS; un tracker dedicado en Go con Fiber y WebSockets maneja las posiciones en tiempo real — y nunca toca la base de datos: ambos servicios se comunican exclusivamente por Redis pub/sub. Las posiciones viven en Redis con TTL de 30–90 segundos y se difunden cada 2 segundos; las alertas SOS viajan por pub/sub disparando notificaciones push FCM inmediatas con la ficha médica ICE del rider. La app móvil — construida con Elur y Capacitor — es offline-first con SQLite local y cola de sincronización.',
      highlights: [
        'Tracking GPS en vivo con arquitectura Redis-only entre API y tracker: posiciones con TTL de 30–90 s, broadcast cada 2 s y cero consultas del tracker a PostgreSQL.',
        'Sistema de emergencias SOS con ficha médica ICE: pub/sub en Redis → push FCM inmediato a miembros y contactos de confianza.',
        'Multi-tenancy real por club con header X-Club-ID, guardas y Row-Level Security en PostgreSQL + PostGIS para datos geoespaciales.',
        'App móvil offline-first construida con Elur + Capacitor 8: SQLite local, Secure Storage y cola de sincronización para zonas sin cobertura.',
        'Panel de administración web, landing pública y sitios legales como componentes separados; login protegido con Cloudflare Turnstile.',
        'Publicada y operando en Google Play con suscripciones y facturación electrónica integradas.',
      ],
      metrics: [
        { value: '2 s', label: 'ciclo de broadcast de posiciones' },
        { value: '30–90 s', label: 'TTL de posiciones en Redis' },
        { value: '6', label: 'componentes de la plataforma' },
        { value: '0', label: 'consultas del tracker a PostgreSQL' },
      ],
      gallery: [],
    },
  ] as ProjectItem[],

  openSourcePage: {
    heroTitle: 'Open Source.',
    heroCtaLabel: 'Ver GitHub',
    heroCtaTo: 'https://github.com/DeijoseDevelop',
    missionEyebrow: 'Filosofía de código abierto',
    missionStatement:
      'Construyo herramientas abiertas para resolver problemas reales de arquitectura, reactividad y productividad sin complejidad accidental.',
    products: [
      {
        type: 'Reactive Framework',
        name: 'Elur',
        teaser: 'Explorar elur.dev →',
        href: 'https://elur.dev',
        external: true,
      },
      {
        type: 'Meta-Framework & Ecosystem',
        name: 'Elur Kit',
        teaser: 'Ver organización →',
        href: 'https://github.com/elurjs',
        external: true,
      },
      {
        type: 'Cross-Platform Runtime',
        name: 'Elur Universal',
        teaser: 'Ver repositorio →',
        href: 'https://github.com/elurjs/elur-universal',
        external: true,
      },
      {
        type: 'CQRS & Offline Data',
        name: '@elurjs/query',
        teaser: 'Ver ecosistema →',
        href: 'https://github.com/elurjs',
        external: true,
      },
      {
        type: 'Local-First Workspace',
        name: 'Kora Hub',
        teaser: 'Ver repositorio →',
        href: 'https://github.com/DeijoseDevelop/Kora-Hub',
        external: true,
      },
      {
        type: 'Server-Driven UI · A2UI & MCP',
        name: 'Elur SDUI',
        teaser: 'Ver arquitectura →',
        href: 'https://github.com/elurjs/elur-universal',
        external: true,
      },
    ] as OpenSourceProduct[],
    quote: {
      eyebrow: 'Principio de ingeniería',
      text: '“La buena arquitectura no consiste en sumar capas porque sí, sino en quitar todo lo que sobra hasta que el sistema sea obvio, rápido y fácil de evolucionar.”',
      source: '— Deiver Vasquez · Nota sobre software craft',
    },
  },

  servicesPage: {
    heroTitle: 'Ingeniería & Arquitectura.',
    eyebrow: 'Cómo colaboro',
    statement:
      'Trabajo junto a equipos de producto y fundadores para diseñar, construir y estabilizar sistemas web, backend y multiplataforma sin fricción.',
    processTitle: 'Mi proceso.',
    processIntro:
      'Antes de escribir la primera línea de código entiendo el contexto real del negocio, las restricciones del sistema actual y dónde está el mayor apalancamiento técnico.',
    steps: [
      {
        step: 'Paso 01',
        title: 'Contexto & Diagnóstico',
        description:
          'Conversamos sobre objetivos, cuellos de botella actuales, arquitectura existente y prioridades reales para definir el alcance correcto.',
      },
      {
        step: 'Paso 02',
        title: 'Diseño de Arquitectura',
        description:
          'Propongo una estructura clara: límites entre servicios o microfrontends, modelo de datos, estrategia de estado, rendimiento y plan de despliegue.',
      },
      {
        step: 'Paso 03',
        title: 'Construcción Iterativa',
        description:
          'Desarrollo incremental con entregas frecuentes, código limpio en TypeScript/Go/Python, pruebas automatizadas y comunicación directa sin burocracia.',
      },
      {
        step: 'Paso 04',
        title: 'Despliegue & Transferencia',
        description:
          'Salida a producción con pipelines CI/CD, observabilidad y documentación clara para que el equipo pueda mantener y escalar el sistema con autonomía.',
      },
    ] as ProcessStep[],
    faqEyebrow: 'Preguntas frecuentes',
    faqTitle: 'Detalles antes de empezar.',
    faqs: [
      {
        question: '¿Qué tipo de proyectos o colaboraciones aceptas?',
        answer:
          'Arquitectura frontend moderna, aplicaciones full-stack, sistemas backend/APIs, migraciones de plataformas legacy, consultoría de rendimiento y desarrollo de librerías o tooling interno.',
      },
      {
        question: '¿Trabajas integrado con equipos existentes o de forma independiente?',
        answer:
          'Ambas modalidades. Puedo liderar la arquitectura e implementación de un producto de punta a punta o sumarme a tu equipo de ingeniería para destrabar decisiones clave y acelerar entregas.',
      },
      {
        question: '¿Cómo suele estructurarse una consultoría técnica?',
        answer:
          'Comenzamos con una sesión de diagnóstico para revisar código, arquitectura o métricas de rendimiento, y a partir de ahí definimos un plan accionable por fases o acompañamiento continuo.',
      },
      {
        question: '¿En qué zona horaria trabajas?',
        answer:
          'Trabajo desde Colombia (GMT-5), con disponibilidad natural para colaborar de forma remota con equipos en Latinoamérica, Estados Unidos y Europa.',
      },
    ] as FaqItem[],
    closingEyebrow: '¿Tienes un reto técnico?',
    closingTitle: 'Conversemos sobre tu proyecto.',
    closingBody:
      'Cuéntame qué estás construyendo o qué parte de tu arquitectura quieres llevar al siguiente nivel.',
  },

  writingSection: {
    eyebrow: 'Notas & Escritura',
    headline: 'Ideas sobre arquitectura, reactividad y oficio de ingeniería.',
  },

  articles: [
    {
      slug: 'reactividad-fina-sin-virtual-dom',
      category: 'Arquitectura Frontend',
      title: 'Reactividad fina sin Virtual DOM',
      date: '2026',
      readTime: '6 min',
      excerpt:
        'Principios detrás del diseño de señales granulares y cómo simplificar el modelo mental de actualización de interfaces.',
      sections: [
        {
          paragraphs: [
            'Durante años asumimos que volver a ejecutar árboles completos de componentes y compararlos en memoria era el costo inevitable de construir interfaces declarativas. El Virtual DOM fue una solución brillante para su época, pero introduce trabajo proporcional al tamaño del árbol y no al tamaño del cambio real.',
            'Cuando el grafo de dependencias se modela de forma explícita mediante señales finas, cada actualización sabe exactamente qué texto, atributo o cálculo derivado depende de ese estado. El componente se ejecuta una sola vez para declarar la estructura; después, únicamente las piezas afectadas se actualizan en el DOM.',
          ],
          code: {
            label: 'Elur · Señales y estado derivado',
            content: `import { signal, computed, effect, html } from '@elurjs/core';\n\nconst count = signal(0);\nconst doubled = computed(() => count.value * 2);\n\neffect(() => {\n  console.log('Valor derivado:', doubled.value);\n});\n\nconst Counter = () => html\`\n  <button @click=\${() => count.value++}>\n    Total: \${() => doubled.value}\n  </button>\n\`;`,
          },
        },
        {
          heading: 'Menos abstracciones, más previsibilidad',
          paragraphs: [
            'En la práctica, lo más valioso de este enfoque no es solo el rendimiento bruto, sino la claridad mental. No hacen falta reglas implícitas sobre qué se memoriza, cuándo se recrea una referencia o por qué un efecto corrió dos veces.',
            'Mantener un núcleo sin dependencias externas ni compilación obligatoria también permite razonar sobre el código exactamente tal como se escribe, haciendo que la arquitectura envejezca mejor y sea más fácil de enseñar y mantener en equipo.',
          ],
          notice:
            'El mismo principio de reactividad granular es la base sobre la que construí Elur y su ecosistema de librerías en elur.dev.',
        },
      ],
    },
    {
      slug: 'server-driven-ui-entornos-nativos',
      category: 'Multiplataforma & Sistemas',
      title: 'Una semántica, muchos hosts: Server-Driven UI en entornos nativos',
      date: '2026',
      readTime: '7 min',
      excerpt:
        'Cómo separar el árbol declarativo de la plataforma nativa para ejecutar el mismo código en móvil, escritorio y web sin sacrificar respuesta ni seguridad.',
      sections: [
        {
          paragraphs: [
            'Gran parte del software multiplataforma cae en uno de dos extremos: o envuelve un navegador dentro de una WebView perdiendo respuesta y accesibilidad nativa, o dibuja toda la interfaz sobre un lienzo propio reimplementando texto, teclado y gestos desde cero.',
            'En Elur Universal partí de otra tesis: «100 % nativo cuando quieras, un mismo código cuando puedas». La aplicación produce una representación intermedia declarativa e inmutable (IR) y un flujo de mutaciones (Display List), mientras cada host materializa esa semántica con vistas reales del sistema operativo — Android, GTK4 en Linux, WinUI 3 en Windows y DOM semántico en la web.',
          ],
          code: {
            label: 'Principio · Soberanía del host en latencia',
            content: `// JS decide el estado y declara la intención;\n// el host nativo conduce gestos, foco y animaciones.\n{\n  "sdui": 1,\n  "surface": "main",\n  "signature": "ed25519:...",\n  "intent": { "type": "nav", "to": "/detail" }\n}`,
          },
        },
        {
          heading: 'Todo es dato: interfaces en vivo, firmas y agentes',
          paragraphs: [
            'Cuando el IR, las transiciones, la navegación y los eventos son completamente serializables y versionados, abrir la puerta a Server-Driven UI se vuelve una consecuencia natural de la arquitectura, no un parche tardío.',
            'Al firmar los envelopes criptográficamente con Ed25519, negociar capacidades explícitas con el host y exponer un puente estándar (como A2UI y MCP), tanto un servidor como un agente pueden actualizar superficies nativas en vivo con contratos verificables y sin comprometer el rendimiento del hilo de interfaz.',
          ],
        },
      ],
    },
    {
      slug: 'arquitectura-local-first-e-inferencia-en-borde',
      category: 'Backend & IA Local',
      title: 'Arquitectura local-first e inferencia en el borde',
      date: '2025',
      readTime: '6 min',
      excerpt:
        'Decisiones técnicas al combinar Go, almacenamiento local y modelos en dispositivo para reducir latencia y dependencia externa.',
      sections: [
        {
          paragraphs: [
            'La diferencia entre una herramienta que se siente instantánea y una que se siente pesada rara vez está en la interfaz: suele estar en cuántos saltos de red ocurren antes de responder a una acción del usuario.',
            'En proyectos local-first como Kora Hub, tratar el almacenamiento local (archivos Markdown indexados con SQLite FTS5) como fuente de verdad convierte las búsquedas, filtros y cambios de vista en operaciones de milisegundos, incluso sin conexión a internet.',
          ],
          code: {
            label: 'Go · Búsqueda local instantánea con SQLite FTS5',
            content: `SELECT d.id, d.title, snippet(docs_fts, 1, '[', ']', '…', 18)\nFROM docs_fts\nJOIN documents d ON d.rowid = docs_fts.rowid\nWHERE docs_fts MATCH ?\nORDER BY rank\nLIMIT 20;`,
          },
        },
        {
          heading: 'Acercar la inferencia de IA al usuario',
          paragraphs: [
            'La misma intuición aplica a sistemas conversacionales en tiempo real. Cuando cada turno de voz depende de múltiples APIs externas en cascada, la latencia acumulada rompe la naturalidad de la conversación.',
            'Ejecutar modelos locales integrando servicios concurrentes en Go con librerías nativas en C++ y streaming sobre WebSockets permite mantener control sobre la latencia, la privacidad de los datos y el comportamiento bajo concurrencia real.',
          ],
        },
      ],
    },
  ] as ArticleItem[],

  experience: [
    {
      period: '2025 — Presente',
      role: 'Full Stack Engineer',
      company: 'Siigo',
      location: 'Remoto',
      summary:
        'Arquitectura de microfrontends multi-país, librería de componentes compartida, optimización de rendimiento y flujos críticos de e-commerce.',
      focus: [
        'Evolución de arquitectura microfrontend y estándares compartidos entre equipos y mercados regionales.',
        'Automatización de auditorías de rendimiento, analítica del funnel y despliegues sin tiempo de inactividad.',
        'Integración de servicios externos, flujos de compra y mejoras continuas de SEO y accesibilidad.',
      ],
    },
    {
      period: '2024 — 2025',
      role: 'Tech Lead · Full Stack',
      company: 'LSV-TECH',
      location: 'Colombia',
      summary:
        'Dirección técnica de sistemas de migración cross-platform, microservicios de alto volumen y productos móviles offline-first.',
      focus: [
        'Definición de arquitectura en Go, Python y Flutter para plataformas de sincronización y procesamiento de datos.',
        'Diseño de librerías internas de integración ERP, optimización de bases de datos y caché distribuido.',
        'Estándares de pruebas automatizadas y pipelines CI/CD containerizados.',
      ],
    },
    {
      period: '2022 — 2024',
      role: 'Full Stack Developer',
      company: 'LSV-TECH',
      location: 'Colombia',
      summary:
        'Desarrollo de plataformas web, APIs escalables, herramientas de migración tabular y dashboards analíticos.',
      focus: [
        'Construcción de servicios backend y APIs REST en Python y Django junto a clientes web en React.',
        'Optimización de consultas, procesamiento asíncrono y tiempos de carga en productos de negocio.',
      ],
    },
    {
      period: '2020 — Presente',
      role: 'Independent Engineer & Consultant',
      company: 'Freelance',
      location: 'Remoto',
      summary:
        'Arquitectura a medida para productos web y móviles, sistemas de IA local en tiempo real y microservicios transaccionales.',
      focus: [
        'Sistemas conversacionales multimodales en Go y C++, además de microservicios e integraciones de pago en Java y Node.js.',
        'Refactorización de sistemas legacy hacia arquitecturas más estables y mantenibles.',
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      period: '2023 — Presente',
      degree: 'Ingeniería de Sistemas',
      institution: 'Fundación Universitaria Colombo Internacional — Unicolombo',
      location: 'Cartagena, Colombia',
    },
  ] as EducationItem[],

  resumePage: {
    heroTitle: 'The Details.',
    downloadLabel: 'Descargar CV',
    technologiesTitle: 'Tecnologías.',
    dayToDay: [
      'TypeScript / JavaScript',
      'React / Next.js / Elur',
      'Go (Gin, Fiber)',
      'Python (Django, Flask)',
      'Node.js / NestJS',
      'PostgreSQL / MongoDB / Redis',
      'Docker / CI/CD / GitHub Actions',
      'REST / GraphQL / WebSockets',
    ],
    experienceWith: [
      'Java / Spring Boot',
      'Flutter / React Native / Ionic',
      'Tauri / Capacitor / GTK4 / WinUI 3',
      'C++ (CGO) / llama.cpp',
      'Angular / C# / SQL Server',
      'RabbitMQ / Celery / SQLite FTS5',
      'AWS / Google Cloud / Azure',
      'Jest / Cypress / Storybook',
    ],
  },

  usesPage: {
    heroTitle: 'Setup & Herramientas.',
    eyebrow: 'Mi entorno de trabajo',
    intro:
      'Las herramientas, utilidades y entorno que uso a diario para programar, diseñar arquitectura y mantener proyectos open source.',
    categories: [
      {
        category: 'Editor & Terminal',
        items: [
          {
            name: 'Devin',
            detail: 'Entorno principal de desarrollo para ingeniería, arquitectura y flujos asistidos por agentes.',
          },
          {
            name: 'Bash',
            detail: 'Shell diaria sobre Linux Mint para Git, Docker, scripts de automatización y pruebas locales.',
          },
          {
            name: 'Tipografía del sistema',
            detail: 'Monospace nativa del entorno para código, junto a Cormorant Garamond y Poppins en este portafolio.',
          },
        ],
      },
      {
        category: 'Desarrollo & Arquitectura',
        items: [
          {
            name: 'TypeScript · Go · Python',
            detail: 'Combinación principal para arquitectura web, tooling, microservicios y sistemas en tiempo real.',
          },
          {
            name: 'Linux Mint & Docker',
            detail: 'Entorno de desarrollo limpio, estable y reproducible para trabajar cerca de producción.',
          },
          {
            name: 'Kora Hub & Markdown',
            detail: 'Documentación técnica, notas de arquitectura y seguimiento de tareas en formato local-first.',
          },
        ],
      },
      {
        category: 'Hardware & Escritorio',
        items: [
          {
            name: 'Laptop HP · Linux Mint',
            detail: 'Equipo principal para desarrollo full-stack, compilación local y mantenimiento open source.',
          },
          {
            name: 'Monitor externo & teclado estándar',
            detail: 'Configuración práctica y sin distracciones: lo justo para trabajar cómodo por horas.',
          },
          {
            name: 'Audífonos over-ear (bincha) & café',
            detail: 'Audífonos de diadema que cubren todo el oído para concentración profunda, siempre acompañados de buen café.',
          },
        ],
      },
    ] as UsesCategory[],
  },

  workPage: {
    heroTitle: 'Sistemas & Código.',
    eyebrow: 'Portafolio de ingeniería',
    introStatement:
      'Una selección curada de arquitecturas, productos y proyectos open source que representan cómo pienso y construyo software.',
    introMedia: {
      src: '/images/work-hero.webp',
      alt: 'Proyecto técnico destacado',
      placeholderHint: 'work-hero.jpg · 1400 × 1600 (7:8)',
      aspectRatio: '7 / 8',
    },
  },

  aboutPage: {
    heroTitle: 'Sobre mí.',
    heroMedia: {
      src: '/images/about-banner.webp',
      alt: 'Banner editorial de Deiver Vasquez',
      placeholderHint: 'about-banner.jpg · 2000 × 900 (21:9)',
      aspectRatio: '21 / 9',
    },
    storyTitle: 'Ingeniería con criterio de arquitectura y producto.',
    storyParagraphs: [
      'Soy Deiver Vasquez, ingeniero de software full-stack en Cartagena, Colombia. Me interesa construir sistemas bien estructurados: plataformas que aguanten el crecimiento real del negocio sin perder claridad técnica ni velocidad de respuesta.',
      'He trabajado liderando arquitectura y desarrollo tanto en productos empresariales multi-región como en proyectos propios de open source, combinando frontend moderno, servicios backend distribuidos y herramientas orientadas a otros desarrolladores.',
    ],
    factsTitle: 'Más allá del código.',
    factsBody:
      'Disfruto el buen café tanto como una arquitectura bien pensada: suele ser el punto de partida de casi todo lo que diseño o escribo. También me apasiona enseñar y compartir lo que aprendo, ya sea acompañando a otros desarrolladores en su crecimiento, explicando decisiones técnicas complejas de forma simple o aportando a la comunidad open source.',
    factsMedia: {
      src: '/images/about-personal.webp',
      alt: 'Foto personal de Deiver Vasquez',
      placeholderHint: 'about-personal.jpg · 1200 × 1500 (4:5)',
      aspectRatio: '4 / 5',
    },
    experienceTitle: 'Trayectoria.',
    educationTitle: 'Formación.',
  },

  contactPage: {
    heroTitle: 'Hablemos.',
    heroMedia: {
      src: '/images/contact-banner.webp',
      alt: 'Banner de contacto',
      placeholderHint: 'contact-banner.jpg · 2000 × 900 (21:9)',
      aspectRatio: '21 / 9',
    },
    options: [
      {
        id: 'architecture',
        title: 'Arquitectura & Producto',
        description:
          'Si buscas un ingeniero full-stack para diseñar, escalar o liderar una plataforma web, móvil o de servicios.',
        ctaLabel: 'Iniciar conversación',
        defaultSubject: 'Proyecto de ingeniería / arquitectura',
      },
      {
        id: 'consulting',
        title: 'Consultoría Técnica',
        description:
          'Revisión de arquitectura, optimización de rendimiento, migraciones o acompañamiento para equipos de desarrollo.',
        ctaLabel: 'Solicitar asesoría',
        defaultSubject: 'Consultoría técnica',
      },
      {
        id: 'opensource',
        title: 'Open Source o Hola',
        description:
          'Preguntas sobre Elur, colaboraciones en código abierto, charlas o simplemente conectar.',
        ctaLabel: 'Escribir mensaje',
        defaultSubject: 'Open Source / Contacto general',
      },
    ] as ContactOption[],
    formIntroEyebrow: 'Contacto directo',
    formIntroTitle: 'Construyamos algo sólido.',
  },

  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/DeijoseDevelop' },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/deiver-vasquez-145314b5',
    },
    { id: 'web', label: 'Elur', url: 'https://elur.dev' },
  ] as SocialLink[],

  footerLegal: [
    { label: 'Open Source', to: '/open-source' },
    { label: 'Servicios', to: '/services' },
    { label: 'Proyectos', to: '/work' },
    { label: 'Blog', to: '/blog' },
    { label: 'CV', to: '/resume' },
  ],
};
