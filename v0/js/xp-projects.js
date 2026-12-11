/**
 * WINDOWS XP "MIS PROYECTOS" — LUNA EXPLORER CONTROLLER
 * 100% Original Vector & JS Implementation (Zero Copyright Invalidation)
 * Author: Ana Isabel Navarro Jiménez
 */

(function () {
  'use strict';

  // ============ ICONOS VECTORIALES ORIGINALES ESTILO XP LUNA ============
  const ICONS = {
    // Carpeta principal de proyectos
    folderProjects: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp_fld_tab" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8c646"/>
          <stop offset="100%" stop-color="#cf8214"/>
        </linearGradient>
        <linearGradient id="xp_fld_front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffea88"/>
          <stop offset="8%" stop-color="#ffd554"/>
          <stop offset="55%" stop-color="#f6a91c"/>
          <stop offset="100%" stop-color="#cb7507"/>
        </linearGradient>
        <linearGradient id="xp_fld_badge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2c78e8"/>
          <stop offset="100%" stop-color="#0b46b0"/>
        </linearGradient>
      </defs>
      <ellipse cx="24" cy="42" rx="20" ry="3" fill="#000" opacity="0.22"/>
      <path d="M4 11C4 9.3 5.3 8 7 8H18L22.5 13.5H41C42.7 13.5 44 14.8 44 16.5V36C44 37.7 42.7 39 41 39H7C5.3 39 4 37.7 4 36V11Z" fill="url(#xp_fld_tab)" stroke="#a05e04" stroke-width="0.9"/>
      <g transform="rotate(-2 20 22)">
        <rect x="9" y="11" width="28" height="23" rx="1" fill="#f8fafc" stroke="#8daecf" stroke-width="0.8"/>
        <line x1="13" y1="16" x2="22" y2="16" stroke="#2563eb" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="24" y1="16" x2="32" y2="16" stroke="#16a34a" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="13" y1="20" x2="30" y2="20" stroke="#90b2d4" stroke-width="1" stroke-linecap="round"/>
        <line x1="13" y1="23" x2="26" y2="23" stroke="#90b2d4" stroke-width="1" stroke-linecap="round"/>
      </g>
      <path d="M3 19C3 17.5 4.3 16.3 5.8 16.3H42.2C43.7 16.3 45 17.5 45 19L42.8 38.2C42.6 39.8 41.2 41 39.6 41H5.4C3.8 41 2.4 39.8 2.2 38.2L3 19Z" fill="url(#xp_fld_front)" stroke="#8e4a00" stroke-width="0.9"/>
      <path d="M5.5 17.8H42.5" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" opacity="0.85"/>
      <circle cx="34" cy="31" r="9" fill="url(#xp_fld_badge)" stroke="#ffffff" stroke-width="1.2"/>
      <path d="M34 24.5V37.5M27.5 31H40.5M29.5 26.5L38.5 35.5M29.5 35.5L38.5 26.5" stroke="#9ac6ff" stroke-width="1.3" stroke-linecap="round"/>
      <circle cx="34" cy="31" r="4.5" fill="url(#xp_fld_badge)" stroke="#ffffff" stroke-width="0.8"/>
      <circle cx="34" cy="31" r="2.2" fill="#ffffff"/>
    </svg>`,

    // Radiant - Sanofi HealthTech & IA
    radiant: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rad_bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#00a8ff"/>
          <stop offset="50%" stop-color="#0054e3"/>
          <stop offset="100%" stop-color="#08236d"/>
        </linearGradient>
        <linearGradient id="rad_cross" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#e0f2fe"/>
        </linearGradient>
      </defs>
      <!-- Base circular con bisel XP -->
      <circle cx="24" cy="24" r="20" fill="url(#rad_bg)" stroke="#80c6ff" stroke-width="1.5"/>
      <!-- Anillo exterior de red neuronal / pulso -->
      <circle cx="24" cy="24" r="16" stroke="#38bdf8" stroke-dasharray="2 3" stroke-width="1"/>
      <!-- Cruz médica estilizada -->
      <path d="M21 12H27V21H36V27H27V36H21V27H12V21H21V12Z" fill="url(#rad_cross)" stroke="#0284c7" stroke-width="0.75"/>
      <!-- Nodos de IA / Conexiones -->
      <circle cx="24" cy="24" r="3.5" fill="#0284c7"/>
      <circle cx="24" cy="24" r="1.5" fill="#fff"/>
      <circle cx="15" cy="15" r="2" fill="#38bdf8"/>
      <circle cx="33" cy="15" r="2" fill="#38bdf8"/>
      <circle cx="33" cy="33" r="2" fill="#38bdf8"/>
      <circle cx="15" cy="33" r="2" fill="#38bdf8"/>
      <line x1="15" y1="15" x2="21" y2="21" stroke="#38bdf8" stroke-width="0.8"/>
      <line x1="33" y1="15" x2="27" y2="21" stroke="#38bdf8" stroke-width="0.8"/>
      <line x1="33" y1="33" x2="27" y2="27" stroke="#38bdf8" stroke-width="0.8"/>
      <line x1="15" y1="33" x2="21" y2="27" stroke="#38bdf8" stroke-width="0.8"/>
    </svg>`,

    // Catfeina - Plataforma SaaS Coworking & Adopciones
    catfeina: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cat_cup" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffedd5"/>
          <stop offset="50%" stop-color="#fed7aa"/>
          <stop offset="100%" stop-color="#f97316"/>
        </linearGradient>
        <linearGradient id="cat_saucer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fb923c"/>
          <stop offset="100%" stop-color="#9a3412"/>
        </linearGradient>
      </defs>
      <!-- Platillo -->
      <ellipse cx="24" cy="39" rx="17" ry="4" fill="url(#cat_saucer)" stroke="#7c2d12" stroke-width="0.75"/>
      <ellipse cx="24" cy="38" rx="14" ry="2.5" fill="#ffedd5"/>
      <!-- Taza -->
      <path d="M11 18H37V30C37 34.42 33.42 38 29 38H19C14.58 38 11 34.42 11 30V18Z" fill="url(#cat_cup)" stroke="#ea580c" stroke-width="0.8"/>
      <!-- Asa -->
      <path d="M37 20C41 20 44 22 44 26C44 30 41 32 37 32" stroke="#ea580c" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Patita de gato / silueta dentro de la taza -->
      <circle cx="24" cy="27" r="3" fill="#7c2d12"/>
      <circle cx="20" cy="23" r="1.5" fill="#7c2d12"/>
      <circle cx="24" cy="21.5" r="1.5" fill="#7c2d12"/>
      <circle cx="28" cy="23" r="1.5" fill="#7c2d12"/>
      <!-- Vapor con orejitas de gato -->
      <path d="M19 14C19 11 20 9 22 7C22.5 8 23.5 8 24 7C24.5 8 25.5 8 26 7C28 9 29 11 29 14" stroke="#c2410c" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
    </svg>`,

    // EncuentraDos Pixel - Juego 3D & Java 21 LTS
    encuentrados: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="enc_card_top" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#4ade80"/>
          <stop offset="100%" stop-color="#16a34a"/>
        </linearGradient>
        <linearGradient id="enc_card_bot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#818cf8"/>
          <stop offset="100%" stop-color="#4338ca"/>
        </linearGradient>
      </defs>
      <!-- Carta 1 (Detrás, perspectiva 3D) -->
      <rect x="7" y="10" width="22" height="28" rx="2" transform="rotate(-10 7 10)" fill="url(#enc_card_bot)" stroke="#312e81" stroke-width="1"/>
      <rect x="11" y="13" width="14" height="18" rx="1" transform="rotate(-10 7 10)" fill="#1e1b4b"/>
      <circle cx="18" cy="23" r="4" fill="#a5b4fc"/>
      <!-- Carta 2 (Delante, emparejada) -->
      <rect x="20" y="12" width="22" height="28" rx="2" transform="rotate(8 20 12)" fill="url(#enc_card_top)" stroke="#14532d" stroke-width="1.2"/>
      <rect x="24" y="15" width="14" height="18" rx="1" transform="rotate(8 20 12)" fill="#052e16"/>
      <!-- Símbolo pixel matching -->
      <rect x="27" y="21" width="8" height="8" rx="1" transform="rotate(8 20 12)" fill="#bbf7d0"/>
      <!-- Brillo destello 3D -->
      <path d="M37 6L39 10L43 12L39 14L37 18L35 14L31 12L35 10L37 6Z" fill="#fef08a"/>
    </svg>`,

    // Windows XP Portfolio — Sistema Operativo Web & WebGL 3D
    xpos: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp_mon_case" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="25%" stop-color="#e8ecf3"/>
          <stop offset="70%" stop-color="#c5d0e0"/>
          <stop offset="100%" stop-color="#93a3b8"/>
        </linearGradient>
        <linearGradient id="xp_mon_screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2a88e6"/>
          <stop offset="55%" stop-color="#1968d0"/>
          <stop offset="85%" stop-color="#0a46aa"/>
          <stop offset="100%" stop-color="#052f78"/>
        </linearGradient>
        <linearGradient id="xp_mon_hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#55c022"/>
          <stop offset="45%" stop-color="#3b9612"/>
          <stop offset="100%" stop-color="#206606"/>
        </linearGradient>
        <linearGradient id="xp_mon_hill2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#80db36"/>
          <stop offset="100%" stop-color="#46a312"/>
        </linearGradient>
        <radialGradient id="xp_mon_glow" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <!-- Sombra proyector -->
      <ellipse cx="24" cy="43" rx="18" ry="3" fill="#000" opacity="0.25"/>
      <!-- Carcasa del monitor CRT/LCD retro XP -->
      <rect x="5" y="6" width="38" height="29" rx="3.5" fill="url(#xp_mon_case)" stroke="#52657e" stroke-width="1.1"/>
      <rect x="7" y="8" width="34" height="25" rx="2" fill="#1c2b3d" stroke="#334155" stroke-width="0.8"/>
      <!-- Pantalla con Bliss Wallpaper -->
      <rect x="8.5" y="9.5" width="31" height="22" rx="1.5" fill="url(#xp_mon_screen)"/>
      <!-- Nubes Bliss -->
      <ellipse cx="16" cy="14" rx="5" ry="1.8" fill="#ffffff" opacity="0.45"/>
      <ellipse cx="26" cy="13" rx="7" ry="2.2" fill="#ffffff" opacity="0.4"/>
      <!-- Colinas Bliss -->
      <path d="M8.5 24C13 22 17 25 22 23C27 21 34 23 39.5 21.5V31.5H8.5V24Z" fill="url(#xp_mon_hill)"/>
      <path d="M14 26C19 23.5 26 26.5 32 24C36 22.5 38 23 39.5 23.5V31.5H14V26Z" fill="url(#xp_mon_hill2)" opacity="0.85"/>
      <!-- Barra de tareas XP Luna en miniatura -->
      <rect x="8.5" y="29" width="31" height="2.5" fill="#245edb"/>
      <rect x="8.5" y="29" width="6" height="2.5" rx="0.5" fill="#388e3c"/>
      <!-- Reflejo diagonal pantalla de cristal -->
      <polygon points="9,10 24,10 12,25 9,25" fill="url(#xp_mon_glow)"/>
      <!-- Logo XP 4 colores en esquina superior de pantalla -->
      <g transform="translate(27, 11) scale(0.45)">
        <path d="M1 1H8V8H1Z" fill="#e63946"/>
        <path d="M10 1H17V8H10Z" fill="#3b82f6"/>
        <path d="M1 10H8V17H1Z" fill="#16a34a"/>
        <path d="M10 10H17V17H10Z" fill="#eab308"/>
      </g>
      <!-- Botón de encendido / LED del monitor -->
      <circle cx="24" cy="33" r="1.2" fill="#22c55e" stroke="#15803d" stroke-width="0.5"/>
      <line x1="18" y1="33" x2="21" y2="33" stroke="#94a3b8" stroke-width="0.8"/>
      <line x1="27" y1="33" x2="30" y2="33" stroke="#94a3b8" stroke-width="0.8"/>
      <!-- Soporte y peana -->
      <path d="M20 35H28L29.5 39H18.5L20 35Z" fill="url(#xp_mon_case)" stroke="#52657e" stroke-width="0.8"/>
      <ellipse cx="24" cy="40" rx="10" ry="2.5" fill="url(#xp_mon_case)" stroke="#52657e" stroke-width="0.9"/>
    </svg>`,

    // Toolbar Icons
    back: `<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" fill="url(#t_back_grad)" stroke="#276934" stroke-width="1"/><path d="M12 6L7 10L12 14" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><defs><linearGradient id="t_back_grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#69cb7a"/><stop offset="100%" stop-color="#2d8d3f"/></linearGradient></defs></svg>`,
    forward: `<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" fill="#9dbb9f" stroke="#68846a" stroke-width="1"/><path d="M8 6L13 10L8 14" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    up: `<svg viewBox="0 0 20 20" fill="none"><path d="M3 14H17V6H11L9 4H3V14Z" fill="#ffcb47" stroke="#b0790d" stroke-width="0.8"/><path d="M10 13V8M7 10L10 7L13 10" stroke="#16a34a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    search: `<svg viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.5" stroke="#1e40af" stroke-width="1.5"/><line x1="10.5" y1="10.5" x2="14" y2="14" stroke="#b91c1c" stroke-width="2" stroke-linecap="round"/><circle cx="5.5" cy="5.5" r="1" fill="#93c5fd"/></svg>`,
    folders: `<svg viewBox="0 0 20 20" fill="none"><path d="M2 5C2 4.2 2.7 3.5 3.5 3.5H7.5L9.2 5.5H16.5C17.3 5.5 18 6.2 18 7V15C18 15.8 17.3 16.5 16.5 16.5H3.5C2.7 16.5 2 15.8 2 15V5Z" fill="#eab308" stroke="#a16207" stroke-width="0.8"/><rect x="5" y="7" width="11" height="7" rx="0.5" fill="#ffffff" stroke="#93c5fd" stroke-width="0.6"/><path d="M1.5 9C1.5 8.2 2.1 7.5 3 7.5H17C17.9 7.5 18.5 8.2 18.5 9L17.2 15.3C17 16 16.3 16.5 15.5 16.5H4.5C3.7 16.5 3 16 2.8 15.3L1.5 9Z" fill="#facc15" stroke="#854d0e" stroke-width="0.8"/></svg>`,
    views: `<svg viewBox="0 0 20 20" fill="none"><rect x="3" y="3" width="5" height="5" fill="#3b82f6" stroke="#1d4ed8" stroke-width="0.8"/><rect x="12" y="3" width="5" height="5" fill="#3b82f6" stroke="#1d4ed8" stroke-width="0.8"/><rect x="3" y="12" width="5" height="5" fill="#3b82f6" stroke="#1d4ed8" stroke-width="0.8"/><rect x="12" y="12" width="5" height="5" fill="#3b82f6" stroke="#1d4ed8" stroke-width="0.8"/></svg>`,
    pc: `<svg viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="9" rx="1" fill="#e2e8f0" stroke="#475569" stroke-width="1"/><rect x="4" y="4" width="8" height="5" fill="#0284c7"/><path d="M6 14H10M8 11V14" stroke="#475569" stroke-width="1.2" stroke-linecap="round"/></svg>`
  };

  // ============ CATÁLOGO DE DATOS DE PROYECTOS ============
  const PROJECTS = [
    {
      id: 'radiant',
      name: 'Radiant',
      fullName: 'RADIANT — Soporte Clínico Pediátrico con IA',
      category: 'healthtech',
      categoryLabel: 'Sanofi · HealthTech & IA Generativa',
      iconKey: 'radiant',
      stack: ['Python', 'FastAPI', 'AWS SageMaker', 'FHIR / HL7', 'MLflow', 'Transformers'],
      mainStackText: 'Python · FastAPI · AWS SageMaker · FHIR',
      kpiVal: '94.8% F1-Score',
      kpiDesc: '< 250ms inferencia · 100% HL7/FHIR',
      status: 'Piloto Corporativo Activo',
      size: '18.4 MB',
      date: 'Septiembre 2024',
      shortDesc: 'Sistema de soporte clínico para derivación temprana de dermatitis atópica pediátrica analizando historiales con NLP y estándar FHIR.',
      longDesc: 'Construcción de una arquitectura end-to-end de 4 fases (Recopilación → Análisis NLP → Alertas → Validación) con explicabilidad clínica para pediatras y cierre del ciclo de reentrenamiento continuo con gobernanza médica estricta.',
      externalLink: '/v0/work/healthtech',
      demoType: 'nlp',
      attributes: 'Sólo lectura, Archivo de sistema indexado'
    },
    {
      id: 'catfeina',
      name: 'Catfeina',
      fullName: 'Catfeina — Plataforma Web SaaS en Producción',
      category: 'fullstack',
      categoryLabel: 'Producción Real · catfeina.de',
      iconKey: 'catfeina',
      stack: ['JavaScript ES6+', 'Node.js', 'Express', 'MySQL ACID', 'Tailwind CSS', 'JWT RBAC'],
      mainStackText: 'Node.js · Express · MySQL ACID · Tailwind',
      kpiVal: 'catfeina.de Activo',
      kpiDesc: 'Control atómico 10 plazas · RBAC 3 niveles',
      status: 'En Producción Activa',
      size: '14.2 MB',
      date: 'Enero 2024',
      shortDesc: 'Plataforma web integral para gestión de reservas con aforo en tiempo real, catálogo de adopciones felinas responsables y panel admin.',
      longDesc: 'Diseño e implementación de arquitectura completa: base de datos relacional MySQL con transacciones ACID, backend Node/Express con control de concurrencia y frontend responsivo de alto rendimiento desplegado en producción real.',
      externalLink: '/v0/work/catfeina',
      demoType: 'booking',
      attributes: 'Sólo lectura, Desplegado en producción'
    },
    {
      id: 'encuentrados',
      name: 'EncuentraDos Pixel',
      fullName: 'EncuentraDos Pixel — Motor 3D & Java 21 LTS',
      category: 'systems',
      categoryLabel: 'Ingeniería de Software & Web 3D',
      iconKey: 'encuentrados',
      stack: ['Java 21 LTS', 'JavaFX', 'Maven Modular', 'JavaScript ES6+', 'CSS Grid 3D', 'Web Audio'],
      mainStackText: 'Java 21 · JavaFX · JS Vanilla 3D (60 FPS)',
      kpiVal: '60 FPS Estables',
      kpiDesc: 'Doble motor gemelo (Desktop + Web 3D)',
      status: 'Demo Jugable en Vivo',
      size: '10.2 MB',
      date: 'Mayo 2024',
      shortDesc: 'Juego de memoria y motor interactivo 3D sin dependencias externas, con arquitectura modular JavaFX y port web a 60 FPS.',
      longDesc: 'Ejercicio integral de refactorización: erradicación de deuda técnica en Java 21 con ciclo de compilación Maven y motor gemelo en JavaScript ES6+ que renderiza cartas tridimensionales con físicas y controles de sonido independientes.',
      externalLink: '/v0/work/encuentrados',
      demoLink: '/v0/demo/encuentrados/index.html',
      demoType: 'game',
      attributes: 'Ejecutable interactivo, Port multiplataforma'
    },
    {
      id: 'xpos',
      name: 'Windows XP Portfolio',
      fullName: 'Windows XP Portfolio — Sistema Operativo Web & WebGL 3D',
      category: 'systems',
      categoryLabel: 'Ingeniería WebGL 3D & Vanilla JS · 0 Copyright',
      iconKey: 'xpos',
      stack: ['WebGL 3D (Blinn-Phong)', 'Vanilla JS ES6+', 'Web Audio API', 'CSS3 Luna Engine', 'SVG Procedural', 'GLSL Shaders'],
      mainStackText: 'WebGL 3D · Web Audio · Vanilla JS · Shaders Blinn-Phong',
      kpiVal: '0 kB Copyright / 60 FPS',
      kpiDesc: '100% Procedural · Síntesis de sonido nativa',
      status: 'Entorno Activo en Producción',
      size: '2.8 MB',
      date: '2024 - 2026',
      shortDesc: 'Recreación fidedigna de Windows XP Luna con aceleración WebGL 3D (salvapantallas 3D Pipes), síntesis de audio procedural y gestor reactivo de ventanas sin librerías externas.',
      longDesc: 'Desarrollo de un sistema operativo web completo de alto rendimiento sin librerías externas ni assets binarios protegidos por copyright. Implementación de motor WebGL 3D para renderizado procedural de tuberías con detección de colisiones en voxel grid discreto, sombreado Blinn-Phong por píxel, sintetizador polifónico Web Audio para efectos y música, sistema de ventanas flotantes con apilamiento z-index virtual y temas visuales Luna XP pixel-perfect.',
      externalLink: '/',
      demoType: 'xpos',
      attributes: 'Entorno interactivo, Motor WebGL 3D en vivo'
    }
  ];

  // ============ ESTADO DEL EXPLORADOR ============
  let currentViewMode = 'tiles'; // 'tiles' | 'icons' | 'details'
  let currentFilter = 'all';     // 'all' | 'healthtech' | 'fullstack' | 'systems'
  let currentSearch = '';
  let selectedProjectId = 'radiant'; // Proyecto preseleccionado
  let sortColumn = 'name';
  let sortAsc = true;

  // ============ INICIALIZACIÓN ============
  window.initProjectsExplorer = function () {
    renderExplorerHeaderIcons();
    renderProjectsExplorer();
    initWindowResizing();
    bindGlobalEvents();
  };

  // Pinta los iconos SVG en los botones de toolbar y titlebar
  function renderExplorerHeaderIcons() {
    const titlebarIco = document.querySelector('#win-works .titlebar .tb-ico');
    if (titlebarIco) titlebarIco.innerHTML = ICONS.folderProjects;

    const backBtnIco = document.getElementById('xp-tbtn-back-ico');
    if (backBtnIco) backBtnIco.innerHTML = ICONS.back;

    const fwdBtnIco = document.getElementById('xp-tbtn-fwd-ico');
    if (fwdBtnIco) fwdBtnIco.innerHTML = ICONS.forward;

    const upBtnIco = document.getElementById('xp-tbtn-up-ico');
    if (upBtnIco) upBtnIco.innerHTML = ICONS.up;

    const searchIco = document.getElementById('xp-tbtn-search-ico');
    if (searchIco) searchIco.innerHTML = ICONS.search;

    const foldersIco = document.getElementById('xp-tbtn-folders-ico');
    if (foldersIco) foldersIco.innerHTML = ICONS.folders;

    const viewsIco = document.getElementById('xp-tbtn-views-ico');
    if (viewsIco) viewsIco.innerHTML = ICONS.views;

    const addrIco = document.getElementById('xp-addr-folder-ico');
    if (addrIco) addrIco.innerHTML = ICONS.folderProjects;

    const sbPcIco = document.getElementById('xp-sb-pc-ico');
    if (sbPcIco) sbPcIco.innerHTML = ICONS.pc;

    // Iconos en las barras de título de las ventanas de proyecto
    const radTitleIco = document.querySelector('#win-radiant .titlebar .tb-ico');
    if (radTitleIco) radTitleIco.innerHTML = ICONS.radiant;

    const catTitleIco = document.querySelector('#win-catfeina .titlebar .tb-ico');
    if (catTitleIco) catTitleIco.innerHTML = ICONS.catfeina;

    const encTitleIco = document.querySelector('#win-encuentrados .titlebar .tb-ico');
    if (encTitleIco) encTitleIco.innerHTML = ICONS.encuentrados;

    const xposTitleIco = document.querySelector('#win-xpos .titlebar .tb-ico');
    if (xposTitleIco) xposTitleIco.innerHTML = ICONS.xpos;
  }

  // ============ RENDERIZADO DEL EXPLORADOR ============
  window.renderProjectsExplorer = function () {
    const container = document.getElementById('xp-projects-fileview');
    if (!container) return;

    // Filtrar proyectos
    let list = PROJECTS.filter(p => {
      if (currentFilter !== 'all' && p.category !== currentFilter) return false;
      if (currentSearch) {
        const q = currentSearch.toLowerCase();
        const inName = p.name.toLowerCase().includes(q);
        const inDesc = p.shortDesc.toLowerCase().includes(q);
        const inStack = p.stack.some(s => s.toLowerCase().includes(q));
        const inCat = p.categoryLabel.toLowerCase().includes(q);
        if (!inName && !inDesc && !inStack && !inCat) return false;
      }
      return true;
    });

    // Ordenar si estamos en detalles
    list.sort((a, b) => {
      let valA = a[sortColumn] || '';
      let valB = b[sortColumn] || '';
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });

    // Establecer clase de vista
    container.className = `xp-fileview view-${currentViewMode}`;
    container.innerHTML = '';

    if (list.length === 0) {
      container.innerHTML = `
        <div style="padding: 30px; text-align: center; color: #666; font-size: 12px; grid-column: 1 / -1;">
          <div style="font-size: 24px; margin-bottom: 8px;">🔍</div>
          <strong>No se encontraron proyectos con el criterio actual.</strong>
          <p style="margin-top: 6px; font-size: 11px;">Prueba a buscar otro stack o restablece el filtro.</p>
          <button onclick="clearProjectSearch()" style="margin-top: 10px; padding: 3px 10px; font-family: inherit; font-size: 11px; cursor: pointer;">Mostrar todos</button>
        </div>
      `;
      updateStatusBar(0);
      return;
    }

    // Asegurar que si el seleccionado actual no está en la lista filtrada, seleccionamos el primero
    if (!list.some(p => p.id === selectedProjectId)) {
      selectedProjectId = list[0].id;
    }

    // Renderizar según vista
    if (currentViewMode === 'tiles') {
      renderTilesView(container, list);
    } else if (currentViewMode === 'icons') {
      renderIconsView(container, list);
    } else if (currentViewMode === 'details') {
      renderDetailsView(container, list);
    }

    // Actualizar sidebar y statusbar
    updateSidebarDetails();
    updateStatusBar(list.length);
  };

  // Render: Modo Mosaicos (Tiles)
  function renderTilesView(container, list) {
    list.forEach(p => {
      const tile = document.createElement('div');
      tile.className = `xp-tile ${p.id === selectedProjectId ? 'selected' : ''}`;
      tile.dataset.id = p.id;
      tile.title = `${p.fullName} (Doble clic para abrir)`;

      tile.innerHTML = `
        <div class="xp-tile-icon">${ICONS[p.iconKey]}</div>
        <div class="xp-tile-info">
          <div class="xp-tile-title">${p.name}</div>
          <div class="xp-tile-cat">${p.categoryLabel}</div>
          <div class="xp-tile-meta">${p.kpiVal} · ${p.stack[0]}</div>
        </div>
      `;

      tile.addEventListener('click', (e) => {
        e.stopPropagation();
        selectProject(p.id);
      });

      tile.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        openProject(p.id);
      });

      tile.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        selectProject(p.id);
        showProjectCtxMenu(e.clientX, e.clientY);
      });

      container.appendChild(tile);
    });
  }

  // Render: Modo Iconos Grandes
  function renderIconsView(container, list) {
    list.forEach(p => {
      const item = document.createElement('div');
      item.className = `xp-icon-item ${p.id === selectedProjectId ? 'selected' : ''}`;
      item.dataset.id = p.id;
      item.title = `${p.fullName} (Doble clic para abrir)`;

      item.innerHTML = `
        <div class="xp-ii-ico">${ICONS[p.iconKey]}</div>
        <div class="xp-ii-title">${p.name}</div>
        <div class="xp-ii-sub">${p.kpiVal}</div>
      `;

      item.addEventListener('click', (e) => {
        e.stopPropagation();
        selectProject(p.id);
      });

      item.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        openProject(p.id);
      });

      item.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        selectProject(p.id);
        showProjectCtxMenu(e.clientX, e.clientY);
      });

      container.appendChild(item);
    });
  }

  // Render: Modo Detalles (Tabla con cabeceras ordenables)
  function renderDetailsView(container, list) {
    const wrap = document.createElement('div');
    wrap.className = 'xp-details-table-wrap';
    wrap.style.width = '100%';
    wrap.style.overflowX = 'auto';
    wrap.style.height = '100%';

    const table = document.createElement('table');
    table.className = 'xp-details-table';

    const sortIndicator = (col) => sortColumn === col ? (sortAsc ? ' ▲' : ' ▼') : '';

    table.innerHTML = `
      <thead>
        <tr>
          <th onclick="sortProjects('name')">Nombre${sortIndicator('name')}</th>
          <th onclick="sortProjects('categoryLabel')">Área / Cliente${sortIndicator('categoryLabel')}</th>
          <th onclick="sortProjects('mainStackText')">Stack Principal${sortIndicator('mainStackText')}</th>
          <th onclick="sortProjects('kpiVal')">Métrica Destacada${sortIndicator('kpiVal')}</th>
          <th onclick="sortProjects('status')">Estado${sortIndicator('status')}</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;

    const tbody = table.querySelector('tbody');

    list.forEach(p => {
      const tr = document.createElement('tr');
      tr.className = p.id === selectedProjectId ? 'selected' : '';
      tr.dataset.id = p.id;

      tr.innerHTML = `
        <td>
          <div class="xp-table-name-cell">
            <div class="xp-table-ico">${ICONS[p.iconKey]}</div>
            <span>${p.name}</span>
          </div>
        </td>
        <td>${p.categoryLabel}</td>
        <td>${p.mainStackText}</td>
        <td><strong>${p.kpiVal}</strong></td>
        <td><span style="color:#0e7025;font-weight:600;">● ${p.status}</span></td>
      `;

      tr.addEventListener('click', (e) => {
        e.stopPropagation();
        selectProject(p.id);
      });

      tr.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        openProject(p.id);
      });

      tr.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        selectProject(p.id);
        showProjectCtxMenu(e.clientX, e.clientY);
      });

      tbody.appendChild(tr);
    });

    wrap.appendChild(table);
    container.appendChild(wrap);
  }

  // Ordenar columnas
  window.sortProjects = function (col) {
    if (sortColumn === col) {
      sortAsc = !sortAsc;
    } else {
      sortColumn = col;
      sortAsc = true;
    }
    renderProjectsExplorer();
  };

  // ============ SELECCIÓN DE PROYECTO ============
  window.selectProject = function (id) {
    selectedProjectId = id;

    // Actualizar clases activas en la vista actual
    document.querySelectorAll('#xp-projects-fileview .xp-tile, #xp-projects-fileview .xp-icon-item, #xp-projects-fileview tbody tr').forEach(el => {
      el.classList.toggle('selected', el.dataset.id === id);
    });

    updateSidebarDetails();
    updateStatusBar(PROJECTS.length);
  };

  // Actualizar tarjeta "Detalles" en el sidebar izquierdo
  function updateSidebarDetails() {
    const container = document.getElementById('xp-sidebar-details');
    if (!container) return;

    const p = PROJECTS.find(item => item.id === selectedProjectId) || PROJECTS[0];
    if (!p) return;

    const chipsHtml = p.stack.map(s => `<span class="xp-detail-chip">${s}</span>`).join('');

    container.innerHTML = `
      <div class="xp-detail-preview">
        <div class="xp-detail-top">
          <div class="xp-detail-icon">${ICONS[p.iconKey]}</div>
          <div>
            <div class="xp-detail-name">${p.name}</div>
            <div class="xp-detail-cat">${p.categoryLabel}</div>
          </div>
        </div>
        <div class="xp-detail-desc">${p.shortDesc}</div>
        <div class="xp-detail-kpi-box">
          <div class="xp-kpi-val">${p.kpiVal}</div>
          <div class="xp-kpi-lbl">${p.kpiDesc}</div>
        </div>
        <div class="xp-detail-chips">${chipsHtml}</div>
        <button class="xp-detail-action-btn" onclick="openSelectedProject()">
          Abrir caso de estudio
        </button>
      </div>
    `;
  }

  // Actualizar barra de estado
  function updateStatusBar(visibleCount) {
    const p = PROJECTS.find(item => item.id === selectedProjectId);
    const countEl = document.getElementById('xp-sb-count');
    const sizeEl = document.getElementById('xp-sb-size');

    if (countEl) {
      countEl.textContent = `${visibleCount} objetos ${p ? '(1 seleccionado)' : ''}`;
    }
    if (sizeEl) {
      sizeEl.textContent = p ? `Tamaño en disco: ${p.size} · ${p.status}` : '42.8 MB en disco';
    }
  }

  // ============ CAMBIAR MODO DE VISTA ============
  window.switchProjectView = function (mode) {
    currentViewMode = mode;

    // Actualizar marcas en el menú Ver
    ['tiles', 'icons', 'details'].forEach(m => {
      const mi = document.getElementById(`menu-view-${m}`);
      if (mi) {
        const chk = mi.querySelector('.xp-chk');
        if (chk) chk.innerHTML = m === mode ? '&#10003;' : '';
      }
    });

    // Actualizar dropdown de vistas
    document.querySelectorAll('.xp-views-menu .xp-vitem').forEach(el => {
      el.classList.toggle('active', el.onclick && el.onclick.toString().includes(mode));
    });

    // Cerrar menú de vistas
    const vm = document.getElementById('xp-views-menu');
    if (vm) vm.classList.remove('open');

    renderProjectsExplorer();
  };

  // Toggle dropdown de vistas
  window.toggleViewsDropdown = function (e) {
    e.stopPropagation();
    const vm = document.getElementById('xp-views-menu');
    if (vm) vm.classList.toggle('open');
  };

  // ============ FILTRADO Y BÚSQUEDA ============
  window.filterProjects = function (cat) {
    currentFilter = cat;
    document.querySelectorAll('.xp-filter-item').forEach(el => {
      el.classList.toggle('active', el.dataset.filter === cat);
    });
    renderProjectsExplorer();
  };

  window.handleProjectSearch = function (q) {
    currentSearch = q.trim();
    const clearBtn = document.querySelector('.xp-search-clear');
    if (clearBtn) clearBtn.style.display = currentSearch ? 'block' : 'none';
    renderProjectsExplorer();
  };

  window.clearProjectSearch = function () {
    const input = document.getElementById('project-search-input');
    if (input) input.value = '';
    currentSearch = '';
    const clearBtn = document.querySelector('.xp-search-clear');
    if (clearBtn) clearBtn.style.display = 'none';
    renderProjectsExplorer();
  };

  // Toggle sidebar
  window.toggleProjectsSidebar = function () {
    const sb = document.getElementById('xp-projects-sidebar');
    if (sb) sb.classList.toggle('collapsed');
  };

  // Toggle acordeón de tarjetas en sidebar
  window.toggleTaskCard = function (headerEl) {
    const card = headerEl.closest('.xp-taskcard');
    if (card) card.classList.toggle('closed');
  };

  // ============ ACCIONES PRINCIPALES ============
  window.openSelectedProject = function () {
    if (selectedProjectId) {
      openProject(selectedProjectId);
    }
  };

  window.runSelectedProjectDemo = function () {
    const p = PROJECTS.find(item => item.id === selectedProjectId);
    if (!p) return;

    if (p.id === 'encuentrados') {
      // Abre la ventana de EncuentraDos y selecciona la pestaña de la demo jugable
      openProject('encuentrados');
      showProjectViewerTab('win-encuentrados', 'demo');
    } else if (p.id === 'radiant') {
      openProject('radiant');
      showProjectViewerTab('win-radiant', 'demo');
    } else if (p.id === 'catfeina') {
      openProject('catfeina');
      showProjectViewerTab('win-catfeina', 'demo');
    } else if (p.id === 'xpos') {
      openProject('xpos');
      showProjectViewerTab('win-xpos', 'demo');
    }
  };

  window.copySelectedProjectLink = function () {
    const p = PROJECTS.find(item => item.id === selectedProjectId);
    if (!p) return;
    const url = window.location.origin + p.externalLink;
    navigator.clipboard.writeText(url).then(() => {
      if (typeof window.showToast === 'function') {
        window.showToast(`Enlace de ${p.name} copiado al portapapeles`);
      }
    }).catch(() => {
      if (typeof window.showToast === 'function') {
        window.showToast(`Ruta: ${p.externalLink}`);
      }
    });
  };

  // ============ MENÚ CONTEXTUAL XP ============
  function showProjectCtxMenu(x, y) {
    const menu = document.getElementById('xp-project-ctxmenu');
    if (!menu) return;

    // Posicionar el menú dentro de la pantalla
    const maxX = window.innerWidth - 190;
    const maxY = window.innerHeight - 150;
    menu.style.left = Math.min(x, maxX) + 'px';
    menu.style.top = Math.min(y, maxY) + 'px';
    menu.style.display = 'block';
  }

  function hideProjectCtxMenu() {
    const menu = document.getElementById('xp-project-ctxmenu');
    if (menu) menu.style.display = 'none';
  }

  // ============ DIÁLOGO DE PROPIEDADES XP ============
  window.openSelectedProjectProps = function () {
    openProjectProps(selectedProjectId);
  };

  window.openProjectProps = function (id) {
    const p = PROJECTS.find(item => item.id === id) || PROJECTS[0];
    if (!p) return;

    hideProjectCtxMenu();

    const modal = document.getElementById('modal-project-props');
    const title = document.getElementById('props-title');
    const ico = document.getElementById('props-hero-ico');
    const inputName = document.getElementById('props-input-name');

    if (title) title.textContent = `Propiedades de ${p.name}`;
    if (ico) ico.innerHTML = ICONS[p.iconKey];
    if (inputName) inputName.value = `${p.name}.app`;

    // Rellenar pestaña General
    const tabGen = document.getElementById('props-tab-general');
    if (tabGen) {
      tabGen.innerHTML = `
        <div class="xp-props-header-row">
          <div class="xp-props-hero-ico">${ICONS[p.iconKey]}</div>
          <input type="text" class="xp-props-input-fake" value="${p.name}" readonly>
        </div>
        <dl class="xp-props-grid">
          <dt>Tipo de archivo:</dt>
          <dd>Aplicación de Software Fullstack & IA</dd>
          <dt>Descripción:</dt>
          <dd>${p.shortDesc}</dd>
          <dt>Ubicación:</dt>
          <dd>C:\\Mis Proyectos\\${p.name}</dd>
          <dt>Tamaño:</dt>
          <dd>${p.size} (código fuente, modelos y assets)</dd>
          <dt>Lanzamiento:</dt>
          <dd>${p.date}</dd>
          <dt>Estado:</dt>
          <dd><strong style="color:#0054e3;">${p.status}</strong></dd>
        </dl>
        <div class="xp-props-sep"></div>
        <div style="display:flex;gap:16px;margin-top:6px;">
          <label style="display:flex;align-items:center;gap:4px;cursor:pointer;">
            <input type="checkbox" checked disabled> Sólo lectura
          </label>
          <label style="display:flex;align-items:center;gap:4px;cursor:pointer;">
            <input type="checkbox" disabled> Oculto
          </label>
          <label style="display:flex;align-items:center;gap:4px;cursor:pointer;">
            <input type="checkbox" checked disabled> Verificado para producción
          </label>
        </div>
      `;
    }

    // Rellenar pestaña Tecnología
    const tabTech = document.getElementById('props-tab-tech');
    if (tabTech) {
      const chips = p.stack.map(s => `<span class="xp-detail-chip" style="font-size:11px;padding:3px 6px;">${s}</span>`).join('');
      tabTech.innerHTML = `
        <div style="font-weight:bold;margin-bottom:8px;color:#0a246a;">Arquitectura y Tecnologías Empleadas</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:12px;">${chips}</div>
        <dl class="xp-props-grid">
          <dt>Stack Principal:</dt>
          <dd>${p.mainStackText}</dd>
          <dt>Categoría:</dt>
          <dd>${p.categoryLabel}</dd>
          <dt>Distribución:</dt>
          <dd>${p.externalLink}</dd>
          <dt>Calidad:</dt>
          <dd>Tests automatizados, CI/CD, tipado y validación</dd>
        </dl>
      `;
    }

    // Rellenar pestaña Impacto
    const tabImpact = document.getElementById('props-tab-impact');
    if (tabImpact) {
      tabImpact.innerHTML = `
        <div style="font-weight:bold;margin-bottom:8px;color:#0a246a;">Métricas y Retorno de Negocio</div>
        <div class="xp-detail-kpi-box" style="margin-bottom:12px;padding:8px;">
          <div style="font-size:18px;font-weight:bold;color:#0054e3;">${p.kpiVal}</div>
          <div style="font-size:11px;color:#444;">${p.kpiDesc}</div>
        </div>
        <p style="line-height:1.4;margin-bottom:8px;">${p.longDesc}</p>
        <button class="xp-dialog-btn default" style="margin-top:8px;" onclick="closeProjectProps();openProject('${p.id}')">
          Abrir Ficha Completa
        </button>
      `;
    }

    // Resetear a pestaña General
    switchPropsTab('general');

    if (modal) modal.classList.add('open');
  };

  window.closeProjectProps = function () {
    const modal = document.getElementById('modal-project-props');
    if (modal) modal.classList.remove('open');
  };

  window.switchPropsTab = function (tabName) {
    document.querySelectorAll('#modal-project-props .xp-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.tab === tabName);
    });
    document.querySelectorAll('#modal-project-props .xp-tab-content').forEach(c => {
      c.classList.toggle('active', c.id === `props-tab-${tabName}`);
    });
  };

  // ============ CONTROLADOR DE PESTAÑAS EN VENTANA DE DETALLE (VISOR XP) ============
  window.showProjectViewerTab = function (winId, tabName) {
    const win = document.getElementById(winId);
    if (!win) return;

    win.querySelectorAll('.proj-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    win.querySelectorAll('.proj-tab-page').forEach(page => {
      page.classList.toggle('active', page.dataset.page === tabName);
    });
  };

  // ============ SIMULADORES INTERACTIVOS INCRUSTADOS ============
  // 1. Simulador NLP Pediátrico para Radiant
  window.runRadiantSim = function () {
    const input = document.getElementById('radiant-sim-input');
    const resultBox = document.getElementById('radiant-sim-result');
    if (!input || !resultBox) return;

    const text = input.value.trim();
    if (!text) {
      resultBox.innerHTML = '<span style="color:#b91c1c;">Por favor, introduce o selecciona un texto clínico para analizar.</span>';
      return;
    }

    resultBox.innerHTML = '<div style="color:#0054e3;">⏳ Analizando notas clínicas con modelo NLP y codificación FHIR...</div>';

    setTimeout(() => {
      const lower = text.toLowerCase();
      const hasEczema = lower.includes('eczema') || lower.includes('dermatitis') || lower.includes('prurito');
      const hasSevere = lower.includes('resistencia') || lower.includes('sever') || lower.includes('grave') || lower.includes('corticoide');

      if (hasEczema && hasSevere) {
        resultBox.innerHTML = `
          <div style="border-left:4px solid #b91c1c;padding-left:8px;background:#fef2f2;padding:6px;border-radius:2px;">
            <div style="font-weight:bold;color:#991b1b;">⚠️ ALERTA CLÍNICA: ALTO RIESGO DE DERMATITIS ATÓPICA MODERADA-SEVERA</div>
            <div style="font-size:11px;margin-top:4px;color:#1e1a15;">
              • <strong>Puntuación de Riesgo:</strong> 0.948 (Umbral de derivación superado)<br>
              • <strong>Entidades Detectadas:</strong> Prurito recurrente, Falla a corticoides tópicos leves, Patrón flexural.<br>
              • <strong>Recomendación FHIR:</strong> Generar orden de derivación automática a Dermatología Pediátrica para evaluación de terapia biológica.
            </div>
          </div>
        `;
      } else if (hasEczema) {
        resultBox.innerHTML = `
          <div style="border-left:4px solid #f59e0b;padding-left:8px;background:#fffbeb;padding:6px;border-radius:2px;">
            <div style="font-weight:bold;color:#b45309;">ℹ️ RIESGO LEVE / EN SEGUIMIENTO</div>
            <div style="font-size:11px;margin-top:4px;color:#1e1a15;">
              • <strong>Puntuación de Riesgo:</strong> 0.420 (Tratamiento estándar de 1ª línea adecuado)<br>
              • <strong>Recomendación:</strong> Continuar pauta de emolientes e hidratación. Reevaluar en 4 semanas.
            </div>
          </div>
        `;
      } else {
        resultBox.innerHTML = `
          <div style="border-left:4px solid #10b981;padding-left:8px;background:#ecfdf5;padding:6px;border-radius:2px;">
            <div style="font-weight:bold;color:#047857;">✓ SIN CRITERIOS DE DERMATITIS ATÓPICA</div>
            <div style="font-size:11px;margin-top:4px;color:#1e1a15;">
              No se detectan señales clínicas consistentes en el texto libre analizado.
            </div>
          </div>
        `;
      }
    }, 450);
  };

  window.setRadiantSample = function (type) {
    const input = document.getElementById('radiant-sim-input');
    if (!input) return;
    if (type === 'severe') {
      input.value = "Lactante 14 meses. Presenta placas eccematosas eritematosas y excoriadas en flexuras antecubitales y huecos poplíteos. Prurito intenso que interrumpe el sueño. Sin mejoría tras 3 ciclos de hidrocortisona tópica.";
    } else {
      input.value = "Paciente 3 años. Consulta por piel seca y prurito ocasional tras el baño en mejillas. Sin lesiones exudativas ni alteración del descanso.";
    }
    window.runRadiantSim();
  };

  // 2. Simulador de Reservas para Catfeina
  window.runCatfeinaSim = function () {
    const slotSelect = document.getElementById('cat-sim-slot');
    const plazasInput = document.getElementById('cat-sim-plazas');
    const resultBox = document.getElementById('cat-sim-result');
    if (!slotSelect || !plazasInput || !resultBox) return;

    const slot = slotSelect.value;
    const plazas = parseInt(plazasInput.value, 10) || 1;

    resultBox.innerHTML = '<div style="color:#b45309;">⏳ Verificando bloqueo atómico en MySQL InnoDB...</div>';

    setTimeout(() => {
      resultBox.innerHTML = `
        <div style="border-left:4px solid #16a34a;padding-left:8px;background:#f0fdf4;padding:6px;border-radius:2px;">
          <div style="font-weight:bold;color:#15803d;">✓ RESERVA CONFIRMADA (Transacción ACID Exitosa)</div>
          <div style="font-size:11px;margin-top:4px;color:#1e1a15;">
            • <strong>Turno:</strong> ${slot} · <strong>Plazas Reservadas:</strong> ${plazas}<br>
            • <strong>Aforo Restante en Sala:</strong> ${Math.max(0, 10 - plazas)} / 10 plazas<br>
            • <strong>Compañía Felina Asignada:</strong> Kali & Michi (Zona Coworking Silenciosa)
          </div>
        </div>
      `;
    }, 350);
  };

  // ============ ICONOS VECTORIALES PARA BOTONES DE TÍTULO XP ============
  const CAPTION_SVGS = {
    min: `<svg width="8" height="2" viewBox="0 0 8 2" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;"><rect width="8" height="2" fill="white"/></svg>`,
    max: `<svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;"><path fill-rule="evenodd" clip-rule="evenodd" d="M0 0H9V9H0V0ZM1.2 2.2V7.8H7.8V2.2H1.2Z" fill="white"/></svg>`,
    restore: `<svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;"><path d="M2.5 0H9V6.5H6.5V9H0V2.5H2.5V0ZM3.7 2.5H7.8V1.2H3.7V2.5ZM1.2 3.7V7.8H5.3V3.7H1.2ZM6.5 5.3V2.5H3.7V3.7H5.3V5.3H6.5Z" fill="white"/></svg>`,
    close: `<svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;"><path d="M1.2 0L4.5 3.3L7.8 0L9 1.2L5.7 4.5L9 7.8L7.8 9L4.5 5.7L1.2 9L0 7.8L3.3 4.5L0 1.2L1.2 0Z" fill="white"/></svg>`
  };

  window.upgradeTitlebarButtons = function () {
    const wins = document.querySelectorAll('.window, .modal-window, .win-project, .msn-chat, .msn');
    wins.forEach(win => {
      window.updateWindowCaptionButtons(win);
    });
  };

  window.updateWindowCaptionButtons = function (win) {
    if (!win) return;
    const isMax = win.classList.contains('maximized');
    const tb = win.querySelector('.titlebar, .msn-title, .chat-title');
    if (!tb) return;

    const btns = tb.querySelectorAll('.btn');
    btns.forEach(btn => {
      const isClose = btn.classList.contains('close');
      const title = (btn.getAttribute('title') || '').toLowerCase();
      const onclickAttr = (btn.getAttribute('onclick') || '').toLowerCase();

      if (isClose || title.includes('cerrar') || onclickAttr.includes('close')) {
        btn.innerHTML = CAPTION_SVGS.close;
        btn.classList.add('close');
        btn.title = 'Cerrar';
      } else if (title.includes('max') || title.includes('restaurar') || onclickAttr.includes('maximize')) {
        btn.innerHTML = isMax ? CAPTION_SVGS.restore : CAPTION_SVGS.max;
        btn.title = isMax ? 'Restaurar' : 'Maximizar';
      } else if (title.includes('min') || onclickAttr.includes('minimize')) {
        btn.innerHTML = CAPTION_SVGS.min;
        btn.title = 'Minimizar';
      }
    });
  };

  // ============ SISTEMA DE REDIMENSIONAMIENTO MULTIDIRECCIONAL XP (POINTER EVENTS) ============
  window.initWindowResizing = function () {
    const resizableWindows = document.querySelectorAll('.window, .modal-window, .win-project, .msn-chat, .msn');
    resizableWindows.forEach(win => {
      makeWindowResizable(win);
    });
    window.upgradeTitlebarButtons();
  };

  function makeWindowResizable(win) {
    if (!win || win.dataset.resizableInit) return;
    win.dataset.resizableInit = 'true';

    // 8 agarraderas invisibles sobre los bordes y esquinas
    const directions = ['top', 'bottom', 'left', 'right', 'tl', 'tr', 'bl', 'br'];
    directions.forEach(dir => {
      const handle = document.createElement('div');
      handle.className = `xp-resizer xp-r-${dir}`;
      handle.dataset.dir = dir;
      handle.style.touchAction = 'none';
      win.appendChild(handle);

      handle.addEventListener('pointerdown', (e) => startResize(e, win, dir));
    });

    // Indicador visual de agarre diagonal XP en la esquina inferior derecha
    const grip = document.createElement('div');
    grip.className = 'xp-resize-grip';
    grip.title = 'Arrastrar para cambiar tamaño';
    grip.style.touchAction = 'none';
    win.appendChild(grip);

    // El grip también inicia directamente el redimensionamiento 'br'
    grip.addEventListener('pointerdown', (e) => startResize(e, win, 'br'));
  }

  function startResize(e, win, dir) {
    if (e.button !== undefined && e.button !== 0) return;

    e.preventDefault();
    e.stopPropagation();

    const name = win.dataset.name;
    if (name && typeof window.bringToFront === 'function') window.bringToFront(name);

    // Si estaba maximizada, restaurar primero
    if (win.classList.contains('maximized')) {
      win.classList.remove('maximized');
      window.updateWindowCaptionButtons(win);
    }

    win.classList.add('xp-user-resized');
    document.body.classList.add('xp-resizing');

    const targetEl = e.currentTarget;
    if (targetEl && targetEl.setPointerCapture) {
      try { targetEl.setPointerCapture(e.pointerId); } catch(err) {}
    }

    const startX = e.clientX;
    const startY = e.clientY;
    const rect = win.getBoundingClientRect();
    const startW = rect.width;
    const startH = rect.height;
    const startL = rect.left;
    const startT = rect.top;

    const minW = parseInt(win.dataset.minWidth, 10) || 320;
    const minH = parseInt(win.dataset.minHeight, 10) || 180;
    const maxViewportW = window.innerWidth - 8;
    const maxViewportH = window.innerHeight - 34;

    function onPointerMove(ev) {
      ev.preventDefault();
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;

      let newW = startW;
      let newH = startH;
      let newL = startL;
      let newT = startT;

      // Ancho / Horizontal
      if (dir === 'right' || dir === 'tr' || dir === 'br') {
        newW = Math.max(minW, Math.min(maxViewportW - startL, startW + dx));
      } else if (dir === 'left' || dir === 'tl' || dir === 'bl') {
        const potentialW = startW - dx;
        if (potentialW >= minW && (startL + dx) >= 0) {
          newW = potentialW;
          newL = startL + dx;
        } else if (potentialW < minW) {
          newW = minW;
          newL = startL + (startW - minW);
        }
      }

      // Alto / Vertical
      if (dir === 'bottom' || dir === 'bl' || dir === 'br') {
        newH = Math.max(minH, Math.min(maxViewportH - startT, startH + dy));
      } else if (dir === 'top' || dir === 'tl' || dir === 'tr') {
        const potentialH = startH - dy;
        if (potentialH >= minH && (startT + dy) >= 0) {
          newH = potentialH;
          newT = startT + dy;
        } else if (potentialH < minH) {
          newH = minH;
          newT = startT + (startH - minH);
        }
      }

      win.style.setProperty('width', Math.round(newW) + 'px', 'important');
      win.style.setProperty('height', Math.round(newH) + 'px', 'important');
      win.style.setProperty('left', Math.round(newL) + 'px', 'important');
      win.style.setProperty('top', Math.round(newT) + 'px', 'important');
      win.style.right = 'auto';
      win.style.bottom = 'auto';
      win.style.transform = 'none';
    }

    function onPointerUp(ev) {
      if (targetEl && targetEl.releasePointerCapture) {
        try { targetEl.releasePointerCapture(ev.pointerId); } catch(err) {}
      }
      document.body.classList.remove('xp-resizing');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    }

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  }

  // ============ EVENTOS GLOBALES ============
  function bindGlobalEvents() {
    // Ocultar menú contextual al hacer clic en cualquier parte
    document.addEventListener('click', () => {
      hideProjectCtxMenu();
      const vm = document.getElementById('xp-views-menu');
      if (vm) vm.classList.remove('open');
    });

    // Teclado en el explorador (Flechas para navegar, Enter para abrir)
    window.addEventListener('keydown', (e) => {
      const winWorks = document.getElementById('win-works');
      if (!winWorks || winWorks.style.display !== 'flex') return;

      if (e.key === 'Enter') {
        openSelectedProject();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        const idx = PROJECTS.findIndex(p => p.id === selectedProjectId);
        if (idx < PROJECTS.length - 1) {
          selectProject(PROJECTS[idx + 1].id);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        const idx = PROJECTS.findIndex(p => p.id === selectedProjectId);
        if (idx > 0) {
          selectProject(PROJECTS[idx - 1].id);
        }
      }
    });
  }

  // Inicializar al cargar el DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.initProjectsExplorer);
  } else {
    window.initProjectsExplorer();
  }

})();
