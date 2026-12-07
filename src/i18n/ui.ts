// src/i18n/ui.ts
//
// Every visible string, in both languages. Facts (years, roles, companies,
// industries) come from the CV in public/assets/ — keep them in sync with
// it and never add claims here that the CV or the project list doesn't
// support. Keys must exist in BOTH `es` and `en`.

export const languages = {
  es: "Español",
  en: "English",
};

export const supportedLangs = Object.keys(languages);

export const defaultLang = "es";

export const ui = {
  es: {
    /* ============================
        SEO (Layout.astro defaults)
    ============================ */
    site_title: "Ernesto Núñez Marrero — Desarrollador Full Stack Senior",
    site_description:
      "Portafolio de Ernesto Núñez Marrero, desarrollador Full Stack Senior con más de 8 años de experiencia en React, Next.js, Node.js, .NET y AWS, radicado en Santo Domingo, República Dominicana.",
    about_page_title: "Sobre mí — Ernesto Núñez Marrero",
    about_page_description:
      "Conoce a Ernesto Núñez Marrero: más de 8 años como desarrollador Full Stack en React, Next.js, Node.js y arquitecturas cloud-native en AWS. Experiencia, enfoque y trayectoria.",
    profile_photo_alt: "Ernesto Núñez Marrero, desarrollador Full Stack en Santo Domingo, República Dominicana",
    breadcrumb_home: "Inicio",
    breadcrumb_about: "Sobre mí",
    breadcrumb_projects: "Proyectos",

    /* ============================
        NAVIGATION / CHROME
    ============================ */
    nav_about: "Sobre mí",
    nav_skills: "Stack",
    nav_projects: "Proyectos",
    nav_contact: "Contacto",
    nav_menu: "Menú",
    nav_home_label: "Ernesto Núñez, inicio",
    nav_main_label: "Principal",
    pref_language: "Idioma",
    pref_theme: "Tema",
    theme_light: "Claro",
    theme_system: "Sistema",
    theme_dark: "Oscuro",
    skip_to_content: "Saltar al contenido",
    new_tab: "(se abre en una pestaña nueva)",

    footer_role: "Desarrollador Full Stack Senior en Santo Domingo, República Dominicana.",
    footer_rights: "Todos los derechos reservados.",
    footer_nav_label: "Pie de página",

    /* ============================
        HOME — HERO
    ============================ */
    hero_role: "Desarrollador Full Stack Senior",
    hero_lead:
      "Construyo productos web, móviles y en la nube de punta a punta: desde la interfaz en React hasta la API en Node.js, .NET o Python y la infraestructura en AWS. Más de 8 años entregando plataformas de pagos, salud, finanzas y sector público.",
    hero_cta_contact: "Escríbeme",
    about_downloadCV: "Descargar CV",
    about_readMore: "Más sobre mí",
    hero_linkedin: "LinkedIn",
    hero_facts_label: "Datos rápidos",
    hero_stack_label: "Stack principal",
    fact_status_label: "Disponibilidad",
    fact_status_value: "Freelance y tiempo completo",
    fact_experience_label: "Experiencia",
    fact_experience_value: "Más de 8 años, desde 2018",
    fact_current_label: "Actualmente",
    fact_current_value: "Full Stack Senior en Thryv",
    fact_location_label: "Ubicación",
    fact_location_value: "Santo Domingo, República Dominicana",
    fact_languages_label: "Idiomas",
    fact_languages_value: "Español (nativo), inglés (profesional)",

    /* ============================
        HOME — STACK
    ============================ */
    skills_title: "Con qué trabajo",
    skills_subtitle:
      "Organizado por capa del sistema. Lo resaltado es donde tengo más profundidad.",
    skills_category_frontend: "Frontend",
    skills_category_backend: "Backend y APIs",
    skills_category_devops: "Nube y DevOps",
    skills_category_mobile: "Móvil",
    skills_category_database: "Datos",

    /* ============================
        HOME — PROJECTS
    ============================ */
    projects_title: "Proyectos seleccionados",
    projects_subtitle:
      "Pagos, salud, finanzas, seguros y servicios públicos. Cada portada traza el stack del proyecto, capa por capa.",
    projects_showMore: "Mostrar más proyectos",
    projects_showLess: "Mostrar menos",
    project_cover_label: "Diagrama del stack",

    layer_interface: "Interfaz",
    layer_api: "API",
    layer_data: "Datos",
    layer_cloud: "Nube",
    layer_integrations: "Servicios",
    layer_testing: "Pruebas",

    project_1_title: "Módulos y Servicios Next.js para Thryv",
    project_1_description:
      "Desarrollo de módulos escalables y optimización de servicios usando Next.js, React, Node.js y microservicios. Implementación de interfaces y mejoras de rendimiento para la plataforma Thryv.",
    project_1_domain: "Pagos y SaaS",
    project_1_summary: "Módulos Next.js escalables y optimización de servicios sobre React, Node.js y microservicios.",

    project_2_title: "Migración de Flask a GraphQL",
    project_2_description:
      "Reestructuración completa de servicios, migrándolos de Flask a GraphQL. Mejoras significativas en rendimiento, reducción de latencia y creación de pruebas automatizadas para garantizar estabilidad.",
    project_2_domain: "Modernización de APIs",
    project_2_summary: "Migración de servicios Flask a GraphQL, con menor latencia y pruebas automatizadas.",

    project_3_title: "Extensión WordPress con Micro-Frontends",
    project_3_description:
      "Construcción de una extensión avanzada para WordPress con arquitectura micro-frontend, permitiendo gestionar campañas, logos, landing pages y automatizaciones.",
    project_3_domain: "Herramientas de marketing",
    project_3_summary: "Extensión de WordPress con micro-frontends para campañas, logos, landing pages y automatizaciones.",

    project_4_title: "Portal Administrativo para Gestión de Usuarios",
    project_4_description:
      "Desarrollo de un portal administrativo con React, Redux y .NET Core para gestionar reportes, perfiles, servicios integrados y módulos avanzados del sistema.",
    project_4_domain: "Administración interna",
    project_4_summary: "Portal en React, Redux y .NET Core para reportes, perfiles de usuario y servicios integrados.",

    project_5_title: "App Móvil de Reservaciones Premium",
    project_5_description:
      "Aplicación móvil para clientes premium de bancos dominicanos con soporte multilenguaje, pagos integrados y administración de reservaciones en aeropuertos.",
    project_5_domain: "Banca",
    project_5_summary: "App móvil para clientes de banca premium: reservaciones en aeropuertos, pagos y multilenguaje.",

    project_6_title: "Plataforma Web y Móvil de Peajes",
    project_6_description:
      "Sistema web y móvil para gestión de peajes en RD: perfiles, recargas, reportes, ERP integrado y apps nativas para iOS/Android.",
    project_6_domain: "Sector público",
    project_6_summary: "Gestión de peajes en RD: perfiles, recargas, reportes, ERP integrado y apps para iOS y Android.",

    project_7_title: "Migración de Backend a GraphQL (Django)",
    project_7_description:
      "Modernización de un backend hacia una API GraphQL sobre Django: diseño de esquema, resolución de queries/mutations y suite de pruebas con pytest para asegurar estabilidad y evolutividad.",
    project_7_domain: "Modernización de APIs",
    project_7_summary: "API GraphQL sobre Django: diseño de esquema, queries y mutations, y suite de pruebas con pytest.",

    project_8_title: "Sistema de Gestión de Consultorio Médico",
    project_8_description:
      "Aplicación para administrar pacientes, citas y facturación con autenticación segura (Cognito) y backend serverless en AWS. Integración de pagos con Stripe y sincronización de datos con DynamoDB y Lambda, con experiencia de escritorio mediante Electron.",
    project_8_domain: "Salud",
    project_8_summary: "Pacientes, citas y facturación sobre un backend serverless en AWS, con Stripe y app de escritorio.",

    project_9_title: "Gestión de Seguros Empresariales (EE. UU.)",
    project_9_description:
      "Plataforma para administrar pólizas, cotizaciones y renovaciones para empresas en Estados Unidos, con paneles operativos y flujos de aprobación. Frontend en React y backend en .NET/C#, integrando servicios en AWS para escalabilidad y seguridad.",
    project_9_domain: "Seguros",
    project_9_summary: "Pólizas, cotizaciones y renovaciones para empresas de EE. UU., con paneles y flujos de aprobación.",

    project_10_title: "Proyfin — Plataforma Personal de Finanzas",
    project_10_description:
      "Desarrollo full-stack de una app de finanzas personales con seguimiento de ingresos/gastos, categorización asistida por IA (OpenAI) y recordatorios de deudas. Automatización de resúmenes quincenales por correo y conciliación de pagos con flujos n8n, suscripciones con Stripe, PWA con notificaciones push y suite de pruebas (Jest + Playwright) sobre Neon Postgres.",
    project_10_domain: "Finanzas personales",
    project_10_summary: "Finanzas personales con categorización asistida por IA, automatizaciones n8n, Stripe y PWA.",

    project_11_title: "Alianca ERP — Plataforma Multi-Tenant para PYMEs",
    project_11_description:
      "Construcción del ERP multi-tenant de Alianca desde cero: autenticación real con AWS Cognito y URLs por tenant, módulos de Contactos, Ingresos y Contabilidad, y una capa de hooks compartidos (paginación, CRUD, ordenamiento) reutilizada en todos los módulos para acelerar el desarrollo. Implementación fiel al sistema de diseño en Figma, incluyendo soporte completo de modo claro/oscuro.",
    project_11_domain: "ERP para PYMEs",
    project_11_summary: "ERP multi-tenant desde cero: Cognito, módulos de Contactos, Ingresos y Contabilidad, y hooks compartidos.",

    project_12_title: "Alianca Reportes — Facturación y Reportes Fiscales DGII",
    project_12_description:
      "Plataforma de facturación electrónica y reportes fiscales (606/607) para República Dominicana. Motor de extracción de facturas con AWS Textract y aprendizaje incremental de plantillas, backend serverless (Cognito, DynamoDB, S3, EventBridge, SQS, Lambda), cobros recurrentes con Stripe y autenticación con Google OAuth.",
    project_12_domain: "Facturación fiscal",
    project_12_summary: "Facturación electrónica y reportes 606/607 de la DGII, con extracción de facturas vía AWS Textract.",

    project_13_title: "Plataforma de Rifas — Verificación Manual de Pagos",
    project_13_description:
      "Plataforma de rifas en producción para un concesionario dominicano: reserva de números con expiración automática, reporte de comprobantes de transferencia con revisión manual, programa de referidos con detección de ciclos anti-fraude, y panel admin con KPIs, notificaciones push y confirmaciones automáticas por correo. Infraestructura propia en VPS (Postgres con SSL forzado, MinIO con credenciales de acceso limitadas, fail2ban) y respaldos semanales automatizados con n8n.",
    project_13_domain: "Rifas en línea",
    project_13_summary: "Rifas para un concesionario: reserva de números con expiración, revisión manual de pagos y referidos.",

    /* ============================
        PROJECT DETAIL PAGE
    ============================ */
    project_detail_back: "Todos los proyectos",
    project_detail_stack_label: "Stack por capa",
    project_detail_domain_label: "Área",
    project_detail_prev: "Proyecto anterior",
    project_detail_next: "Siguiente proyecto",
    project_detail_cta_title: "¿Tienes algo parecido en mente?",
    project_detail_cta_button: "Hablemos",
    project_detail_not_found_title: "Proyecto no encontrado",
    project_detail_not_found_description: "El proyecto que buscas no existe o fue movido.",

    /* ============================
        ABOUT PAGE
    ============================ */
    about_page_hero_title: "Sobre mí",
    about_page_hero_subtitle:
      "Desarrollador Full Stack Senior con más de 8 años construyendo productos web, móviles y de escritorio. Trabajo con React, Next.js y TypeScript en el frontend, Node.js, Python y .NET en el backend, y AWS por debajo, con experiencia en plataformas de pago, migraciones a GraphQL y backends serverless.",
    about_page_based_in_label: "Radicado en",
    about_page_based_in_value: "Santo Domingo, República Dominicana",

    about_paragraph1:
      "Soy un desarrollador de software con más de 8 años de experiencia transformando ideas complejas en soluciones digitales elegantes, funcionales y orientadas al usuario, en plataformas web, móviles, de escritorio y de pagos. En el frontend trabajo con React, Next.js, React Native, TypeScript y JavaScript para crear interfaces modernas, escalables y de alto rendimiento. En el backend tengo experiencia profunda en Node.js y Python, experiencia práctica en .NET/C#, y diseño APIs GraphQL y REST sobre arquitecturas nativas de la nube en AWS: serverless, en contenedores, orientadas a eventos y de microservicios.",

    about_paragraph2:
      "Mi trabajo se fundamenta en buenas prácticas, patrones de diseño, APIs eficientes y estrategias de pruebas robustas que garantizan calidad y confiabilidad en cada proyecto. Me caracterizo por combinar autonomía técnica con una colaboración efectiva en equipos multidisciplinarios, siempre enfocado en construir productos que generen impacto real y resultados sostenibles.",

    about_page_experience_title: "Experiencia",
    about_page_present: "Actualidad",
    about_page_education_title: "Formación",
    about_page_education_value: "Ingeniería de Sistemas, Universidad Nacional Pedro Henríquez Ureña (UNPHU)",
    about_page_education_years: "2014 – 2020",

    exp_thryv_role: "Desarrollador Full Stack Senior",
    exp_thryv_summary:
      "Entrega de funcionalidades de punta a punta, integraciones de pagos y plataforma, y CI/CD trunk-based para un ecosistema de pagos de alto volumen.",
    exp_immunotec_role: "Desarrollador Frontend",
    exp_immunotec_summary:
      "Frontend de una plataforma de e-commerce y pagos: flujos 3DS, PayPal y Nexio, y servicios antifraude Kount y Worldpay.",
    exp_pulseara_role: "Desarrollador Full Stack",
    exp_pulseara_summary:
      "Producto de salud multiplataforma sobre un backend serverless y orientado a eventos en AWS: web, escritorio con Electron y móvil.",
    exp_epam_role: "Ingeniero Frontend Senior",
    exp_epam_summary:
      "Módulos reutilizables en React y TypeScript y endpoints en Node.js para aplicaciones empresariales.",
    exp_bairesdev_role: "Desarrollador Python",
    exp_bairesdev_summary:
      "Lideré la migración de Flask REST a GraphQL, con suites de pruebas unitarias, de integración y de contrato en pytest.",
    exp_endurance_role: "Ingeniero de Software Frontend",
    exp_endurance_summary:
      "Micro-frontends en React y TypeScript para productos de email, marca, landing pages y automatización.",
    exp_tiecode_role: "Desarrollador React",
    exp_tiecode_summary:
      "React, Redux y .NET Core: reportes, gestión de usuarios, Google Maps y exportación de datos.",
    exp_softimatic_role: "Desarrollador Móvil",
    exp_softimatic_summary:
      "App de reservaciones y pagos en React Native para clientes de banca premium.",
    exp_mopc_role: "Desarrollador Web y Móvil",
    exp_mopc_summary:
      "Plataforma nacional de servicios de peaje con Vue.js, React, .NET y SQL Server, en web y móvil.",

    about_page_journey_title: "Cómo llegué aquí",

    about_page_journey_1_title: "La base",
    about_page_journey_1_description:
      "Comencé mi camino con sistemas de bajo nivel y fundamentos sólidos, desarrollando una comprensión profunda de cómo el software interactúa con el hardware.",
    about_page_journey_1_tag_1: "C/C++ (fundamentos)",
    about_page_journey_1_tag_2: "Diseño de algoritmos",
    about_page_journey_1_tag_3: "Gestión de memoria",

    about_page_journey_2_title: "Especialización frontend",
    about_page_journey_2_description:
      "Me enamoré del lado visual de la web. Me enfoqué en React, motion design y en construir interfaces pulidas que escalan.",
    about_page_journey_2_tag_1: "React y Next.js",
    about_page_journey_2_tag_2: "Animación (GSAP)",
    about_page_journey_2_tag_3: "Arquitectura UI/UX",

    about_page_journey_3_title: "Full stack",
    about_page_journey_3_description:
      "Cerrando la brecha entre frontends elegantes y backends robustos. Hoy trabajo con sistemas distribuidos y aplicaciones nativas de la nube.",
    about_page_journey_3_tag_1: "Node.js",
    about_page_journey_3_tag_2: "PostgreSQL / Redis",
    about_page_journey_3_tag_3: "Arquitectura en AWS",

    about_page_philosophy_title: "Cómo trabajo",
    about_page_philosophy_description:
      "Creo que el software debe ser tan agradable de leer como de usar. Mi enfoque prioriza claridad, rendimiento y mantenibilidad a largo plazo.",

    about_page_method_1_title: "Rendimiento primero",
    // Measured with Lighthouse 12 on production (ernestonunez.dev/es/) after the
    // dark-theme/hero round, 3 runs per device, 2026-12-07: mobile performance
    // 99/95/100 (median 99), desktop 100; other categories 100. Re-measure
    // before changing these numbers.
    about_page_performance_claim:
      "Optimizo la ruta crítica de renderizado: en Lighthouse este sitio obtiene 100 en accesibilidad, buenas prácticas y SEO, y 99–100 en rendimiento (100 en escritorio).",

    about_page_method_2_title: "Diseño escalable",
    about_page_method_2_description:
      "Construyendo sistemas modulares que crecen con los requerimientos del negocio.",

    about_page_core_methodology_title: "Principios base",
    about_page_core_badge_1: "SOLID",
    about_page_core_badge_2: "DRY",
    about_page_core_badge_3: "Atomic design",

    about_page_interests_title: "Fuera del trabajo",
    about_page_interest_1: "Videojuegos retro",
    about_page_interest_2: "Código abierto",
    about_page_interest_3: "Diseño de sintetizadores",
    about_page_interest_4: "Fotografía analógica",
    about_page_interest_5: "Personalizar Unix",

    about_page_cta_title: "¿Tienes un proyecto o un puesto en mente?",
    about_page_cta_get_in_touch: "Escríbeme",
    about_page_cta_back_home: "Volver al inicio",

    /* ============================
        CONTACT
    ============================ */
    contact_title: "Trabajemos juntos",
    contact_description:
      "Estoy disponible para proyectos freelance y roles a tiempo completo. Cuéntame qué estás construyendo y dónde necesitas ayuda.",

    contact_emailLabel: "Email",
    contact_emailValue: "enm2071@gmail.com",

    contact_phoneLabel: "Teléfono",
    contact_phoneValue: "+1 829 335-0738",

    contact_locationLabel: "Ubicación",
    contact_locationValue: "Santo Domingo, República Dominicana",

    contact_linkedinLabel: "LinkedIn",
    contact_linkedinValue: "ernesto-nunez-marrero",

    contact_form_title: "Envíame un mensaje",

    contact_fname: "Nombre",
    contact_fname_placeholder: "Juan",

    contact_lname: "Apellido",
    contact_lname_placeholder: "Pérez",

    contact_form_email: "Email",
    contact_form_email_placeholder: "juan@ejemplo.com",

    contact_message: "Mensaje",
    contact_message_placeholder: "Cuéntame sobre tu proyecto…",

    contact_send: "Enviar mensaje",
    contact_sending: "Enviando…",
    contact_success: "¡Mensaje enviado! Te responderé pronto.",
    contact_error: "No se pudo enviar el mensaje. Intenta de nuevo o escríbeme directo por email.",
    contact_error_required: "Completa todos los campos antes de enviar.",
    contact_error_email: "Ingresa un email válido.",
  },

  en: {
    /* ============================
        SEO (Layout.astro defaults)
    ============================ */
    site_title: "Ernesto Núñez Marrero — Senior Full Stack Developer",
    site_description:
      "Portfolio of Ernesto Núñez Marrero, a Senior Full Stack developer with 8+ years of experience in React, Next.js, Node.js, .NET, and AWS, based in Santo Domingo, Dominican Republic.",
    about_page_title: "About me — Ernesto Núñez Marrero",
    about_page_description:
      "Meet Ernesto Núñez Marrero: a Full Stack developer with 8+ years of experience building with React, Next.js, Node.js, and AWS cloud-native architectures. Experience, approach, and background.",
    profile_photo_alt: "Ernesto Núñez Marrero, Full Stack developer in Santo Domingo, Dominican Republic",
    breadcrumb_home: "Home",
    breadcrumb_about: "About me",
    breadcrumb_projects: "Projects",

    /* ============================
        NAVIGATION / CHROME
    ============================ */
    nav_about: "About",
    nav_skills: "Stack",
    nav_projects: "Projects",
    nav_contact: "Contact",
    nav_menu: "Menu",
    nav_home_label: "Ernesto Núñez, home",
    nav_main_label: "Main",
    pref_language: "Language",
    pref_theme: "Theme",
    theme_light: "Light",
    theme_system: "System",
    theme_dark: "Dark",
    skip_to_content: "Skip to content",
    new_tab: "(opens in a new tab)",

    footer_role: "Senior Full Stack Developer in Santo Domingo, Dominican Republic.",
    footer_rights: "All rights reserved.",
    footer_nav_label: "Footer",

    /* ============================
        HOME — HERO
    ============================ */
    hero_role: "Senior Full Stack Developer",
    hero_lead:
      "I build web, mobile and cloud products end to end: from the React interface to the Node.js, .NET or Python API and the AWS infrastructure underneath. 8+ years shipping payments, healthcare, finance and public-sector platforms.",
    hero_cta_contact: "Get in touch",
    about_downloadCV: "Download CV",
    about_readMore: "More about me",
    hero_linkedin: "LinkedIn",
    hero_facts_label: "Quick facts",
    hero_stack_label: "Core stack",
    fact_status_label: "Availability",
    fact_status_value: "Freelance and full-time roles",
    fact_experience_label: "Experience",
    fact_experience_value: "8+ years, since 2018",
    fact_current_label: "Currently",
    fact_current_value: "Senior Full Stack Developer at Thryv",
    fact_location_label: "Based in",
    fact_location_value: "Santo Domingo, Dominican Republic",
    fact_languages_label: "Languages",
    fact_languages_value: "Spanish (native), English (professional)",

    /* ============================
        HOME — STACK
    ============================ */
    skills_title: "What I work with",
    skills_subtitle:
      "Organized by layer of the system. Highlighted tools are where I go deepest.",
    skills_category_frontend: "Frontend",
    skills_category_backend: "Backend and APIs",
    skills_category_devops: "Cloud and DevOps",
    skills_category_mobile: "Mobile",
    skills_category_database: "Data",

    /* ============================
        HOME — PROJECTS
    ============================ */
    projects_title: "Selected work",
    projects_subtitle:
      "Payments, healthcare, finance, insurance and public services. Each cover maps the project's stack, layer by layer.",
    projects_showMore: "Show more projects",
    projects_showLess: "Show less",
    project_cover_label: "Stack diagram",

    layer_interface: "Interface",
    layer_api: "API",
    layer_data: "Data",
    layer_cloud: "Cloud",
    layer_integrations: "Services",
    layer_testing: "Testing",

    project_1_title: "Next.js Modules and Service Integrations for Thryv",
    project_1_description:
      "Development of scalable Next.js modules and service optimizations using React, Node.js, and a microservices architecture. Enhanced UI performance and user experience across the platform.",
    project_1_domain: "Payments and SaaS",
    project_1_summary: "Scalable Next.js modules and service optimizations on React, Node.js and microservices.",

    project_2_title: "Flask to GraphQL Migration",
    project_2_description:
      "Complete service migration from Flask to GraphQL, achieving improved response times, optimized data retrieval, and fully automated testing coverage.",
    project_2_domain: "API modernization",
    project_2_summary: "Migrated Flask services to GraphQL, with faster responses and automated test coverage.",

    project_3_title: "WordPress Extension with Micro-Frontend Architecture",
    project_3_description:
      "Advanced WordPress extension supporting email campaigns, logo builders, landing pages, and automation—powered by a robust micro-frontend architecture.",
    project_3_domain: "Marketing tools",
    project_3_summary: "Micro-frontend WordPress extension for email campaigns, logo builders, landing pages and automation.",

    project_4_title: "Administrative Portal for User & Reporting Management",
    project_4_description:
      "Administrative portal built with React, Redux, and .NET Core for managing reports, user profiles, integrated services, and advanced modules.",
    project_4_domain: "Back office",
    project_4_summary: "React, Redux and .NET Core portal for reports, user profiles and integrated services.",

    project_5_title: "Premium Reservation Mobile App",
    project_5_description:
      "Mobile app for premium banking clients with multi-language support, secure payments, and reservation management for VIP airport lounges.",
    project_5_domain: "Banking",
    project_5_summary: "Mobile app for premium banking clients: VIP airport lounge reservations, payments, multiple languages.",

    project_6_title: "Web & Mobile Toll Management Platform",
    project_6_description:
      "Comprehensive toll system with user profiles, balance management, recharge features, reporting, ERP integration, and mobile apps for iOS/Android.",
    project_6_domain: "Public sector",
    project_6_summary: "Toll management with profiles, recharges, reporting, ERP integration and iOS/Android apps.",

    project_7_title: "Backend to GraphQL Migration (Django)",
    project_7_description:
      "Modernized a backend into a Django-based GraphQL API: schema design, query/mutation resolvers, and a pytest test suite to ensure stability and long-term maintainability.",
    project_7_domain: "API modernization",
    project_7_summary: "Django GraphQL API: schema design, query and mutation resolvers, and a pytest suite.",

    project_8_title: "Medical Clinic Management System",
    project_8_description:
      "Application to manage patients, appointments, and billing with secure authentication (Cognito) and an AWS serverless backend. Stripe payments integration and data synchronization with DynamoDB and Lambda, delivered as a desktop experience via Electron.",
    project_8_domain: "Healthcare",
    project_8_summary: "Patients, appointments and billing on a serverless AWS backend, with Stripe and an Electron desktop app.",

    project_9_title: "US Business Insurance Management",
    project_9_description:
      "Platform to manage policies, quotes, and renewals for US businesses, with operational dashboards and approval workflows. React frontend and .NET/C# backend, integrating AWS services for scalability and security.",
    project_9_domain: "Insurance",
    project_9_summary: "Policies, quotes and renewals for US businesses, with operational dashboards and approval workflows.",

    project_10_title: "Proyfin — Personal Finance Platform",
    project_10_description:
      "Full-stack development of a personal finance app with income/expense tracking, AI-assisted categorization (OpenAI), and debt reminders. Automated biweekly email summaries and payment reconciliation via n8n workflows, Stripe subscriptions, a PWA with push notifications, and a full test suite (Jest + Playwright) on Neon Postgres.",
    project_10_domain: "Personal finance",
    project_10_summary: "Personal finance app with AI-assisted categorization, n8n automations, Stripe subscriptions and a PWA.",

    project_11_title: "Alianca ERP — Multi-Tenant Platform for SMBs",
    project_11_description:
      "Built Alianca's multi-tenant ERP from the ground up: real authentication with AWS Cognito and per-tenant URL scoping, Contacts/Income/Accounting modules, and a shared hooks layer (pagination, CRUD, sorting) reused across every module to speed up development. Pixel-accurate implementation of the Figma design system, including full light/dark mode support.",
    project_11_domain: "SMB ERP",
    project_11_summary: "Multi-tenant ERP from scratch: Cognito auth, Contacts/Income/Accounting modules and shared hooks.",

    project_12_title: "Alianca Reportes — DGII Invoicing & Tax Reports",
    project_12_description:
      "Electronic invoicing and tax reporting platform (606/607) for the Dominican Republic. Invoice extraction engine built on AWS Textract with incremental template learning, a serverless backend (Cognito, DynamoDB, S3, EventBridge, SQS, Lambda), recurring billing with Stripe, and Google OAuth authentication.",
    project_12_domain: "Tax and invoicing",
    project_12_summary: "DGII e-invoicing and 606/607 tax reports, with invoice extraction built on AWS Textract.",

    project_13_title: "Raffle Platform — Manual Payment Verification",
    project_13_description:
      "Production raffle platform for a Dominican car dealership: ticket reservation with automatic expiration, bank-transfer proof reporting with manual review, a referral program with anti-fraud cycle detection, and an admin panel with KPIs, push notifications, and automatic email confirmations. Self-hosted infrastructure on a VPS (SSL-enforced Postgres, scoped MinIO credentials, fail2ban) with automated weekly backup reports via n8n.",
    project_13_domain: "Online raffles",
    project_13_summary: "Raffle platform for a car dealership: expiring ticket holds, manual payment review, anti-fraud referrals.",

    /* ============================
        PROJECT DETAIL PAGE
    ============================ */
    project_detail_back: "All projects",
    project_detail_stack_label: "Stack by layer",
    project_detail_domain_label: "Area",
    project_detail_prev: "Previous project",
    project_detail_next: "Next project",
    project_detail_cta_title: "Have something similar in mind?",
    project_detail_cta_button: "Let's talk",
    project_detail_not_found_title: "Project not found",
    project_detail_not_found_description: "The project you're looking for doesn't exist or was moved.",

    /* ============================
        ABOUT PAGE
    ============================ */
    about_page_hero_title: "About me",
    about_page_hero_subtitle:
      "Senior Full Stack developer with 8+ years building web, mobile and desktop products. I work with React, Next.js and TypeScript on the frontend, Node.js, Python and .NET on the backend, and AWS underneath, with a track record in payment platforms, GraphQL migrations and serverless backends.",
    about_page_based_in_label: "Based in",
    about_page_based_in_value: "Santo Domingo, Dominican Republic",

    about_paragraph1:
      "I am a software developer with over 8 years of experience transforming complex ideas into elegant, functional, and user-centered digital solutions across web, mobile, desktop, and payment platforms. On the frontend I work with React, Next.js, React Native, TypeScript, and JavaScript to build modern, scalable, high-performance interfaces. On the backend I have deep expertise in Node.js and Python, hands-on experience with .NET/C#, and I design GraphQL and REST APIs on AWS cloud-native architectures: serverless, containerized, event-driven, and microservice systems.",

    about_paragraph2:
      "My work is grounded in best practices, design patterns, efficient APIs, and robust testing strategies that guarantee reliability and high-quality results. I combine strong technical autonomy with effective collaboration across multidisciplinary teams, always focused on delivering impactful and sustainable solutions.",

    about_page_experience_title: "Experience",
    about_page_present: "Present",
    about_page_education_title: "Education",
    about_page_education_value: "B.S. in Systems Engineering, Universidad Nacional Pedro Henríquez Ureña (UNPHU)",
    about_page_education_years: "2014 – 2020",

    exp_thryv_role: "Senior Full Stack Developer",
    exp_thryv_summary:
      "End-to-end feature delivery, payment and platform integrations, and trunk-based CI/CD for a high-volume payments ecosystem.",
    exp_immunotec_role: "Frontend Developer",
    exp_immunotec_summary:
      "Frontend for an e-commerce and payments platform: 3DS, PayPal and Nexio flows plus Kount and Worldpay fraud services.",
    exp_pulseara_role: "Full Stack Developer",
    exp_pulseara_summary:
      "Multi-platform healthcare product on a serverless, event-driven AWS backend: web, Electron desktop and mobile.",
    exp_epam_role: "Senior Frontend Engineer",
    exp_epam_summary:
      "Reusable React and TypeScript modules and Node.js endpoints for enterprise applications.",
    exp_bairesdev_role: "Python Developer",
    exp_bairesdev_summary:
      "Led a Flask REST-to-GraphQL migration, with pytest unit, integration and contract test suites.",
    exp_endurance_role: "Frontend Software Engineer",
    exp_endurance_summary:
      "React and TypeScript micro-frontends for email, branding, landing-page and automation products.",
    exp_tiecode_role: "React Developer",
    exp_tiecode_summary:
      "React, Redux and .NET Core: reporting, user management, Google Maps and data exports.",
    exp_softimatic_role: "Mobile Developer",
    exp_softimatic_summary:
      "React Native reservation and payment app for premium banking customers.",
    exp_mopc_role: "Web and Mobile Developer",
    exp_mopc_summary:
      "Nationwide toll-services platform with Vue.js, React, .NET and SQL Server across web and mobile.",

    about_page_journey_title: "How I got here",

    about_page_journey_1_title: "The foundation",
    about_page_journey_1_description:
      "Started my coding path with low-level systems and strong fundamentals, building a deep understanding of how software interacts with hardware.",
    about_page_journey_1_tag_1: "C/C++ fundamentals",
    about_page_journey_1_tag_2: "Algorithm design",
    about_page_journey_1_tag_3: "Memory management",

    about_page_journey_2_title: "Frontend specialization",
    about_page_journey_2_description:
      "Fell in love with the visual side of the web. Focused on React, motion design, and building polished interfaces that scale.",
    about_page_journey_2_tag_1: "React and Next.js",
    about_page_journey_2_tag_2: "Animation (GSAP)",
    about_page_journey_2_tag_3: "UI/UX architecture",

    about_page_journey_3_title: "Full stack",
    about_page_journey_3_description:
      "Bridging the gap between beautiful frontends and robust backends. Currently building distributed systems and cloud-native apps.",
    about_page_journey_3_tag_1: "Node.js",
    about_page_journey_3_tag_2: "PostgreSQL / Redis",
    about_page_journey_3_tag_3: "AWS cloud architecture",

    about_page_philosophy_title: "How I work",
    about_page_philosophy_description:
      "I believe software should be as delightful to read as it is to use. My approach centers on clarity, performance, and long-term maintainability.",

    about_page_method_1_title: "Performance first",
    // Measured with Lighthouse 12 on production (ernestonunez.dev/es/) after the
    // dark-theme/hero round, 3 runs per device, 2026-12-07: mobile performance
    // 99/95/100 (median 99), desktop 100; other categories 100. Re-measure
    // before changing these numbers.
    about_page_performance_claim:
      "Optimizing the critical rendering path: in Lighthouse this site scores 100 for accessibility, best practices and SEO, and 99–100 for performance (100 on desktop).",

    about_page_method_2_title: "Scalable design",
    about_page_method_2_description:
      "Building modular systems that grow with business requirements.",

    about_page_core_methodology_title: "Core principles",
    about_page_core_badge_1: "SOLID",
    about_page_core_badge_2: "DRY",
    about_page_core_badge_3: "Atomic design",

    about_page_interests_title: "Outside work",
    about_page_interest_1: "Retro gaming",
    about_page_interest_2: "Open source",
    about_page_interest_3: "Synth design",
    about_page_interest_4: "Film photography",
    about_page_interest_5: "Unix ricing",

    about_page_cta_title: "Have a project or a role in mind?",
    about_page_cta_get_in_touch: "Get in touch",
    about_page_cta_back_home: "Back to home",

    /* ============================
        CONTACT
    ============================ */
    contact_title: "Let's work together",
    contact_description:
      "I'm available for freelance projects and full-time roles. Tell me what you're building and where you need help.",

    contact_emailLabel: "Email",
    contact_emailValue: "enm2071@gmail.com",

    contact_phoneLabel: "Phone",
    contact_phoneValue: "+1 829 335-0738",

    contact_locationLabel: "Location",
    contact_locationValue: "Santo Domingo, Dominican Republic",

    contact_linkedinLabel: "LinkedIn",
    contact_linkedinValue: "ernesto-nunez-marrero",

    contact_form_title: "Send me a message",

    contact_fname: "First name",
    contact_fname_placeholder: "John",

    contact_lname: "Last name",
    contact_lname_placeholder: "Doe",

    contact_form_email: "Email",
    contact_form_email_placeholder: "john@example.com",

    contact_message: "Message",
    contact_message_placeholder: "Tell me about your project…",

    contact_send: "Send message",
    contact_sending: "Sending…",
    contact_success: "Message sent! I'll get back to you soon.",
    contact_error: "Couldn't send the message. Try again or email me directly.",
    contact_error_required: "Fill in every field before sending.",
    contact_error_email: "Enter a valid email address.",
  },
} as const;

export type UIKey = keyof (typeof ui)[typeof defaultLang];
