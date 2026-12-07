# **Portafolio Personal – Ernesto Núñez Marrero**  
### 🚀 *Desarrollador Full Stack Senior | React • Next.js • Node.js • AWS*

Este repositorio contiene mi portafolio profesional construido con **Astro**, **TailwindCSS**, animaciones personalizadas, soporte para secciones dinámicas y una arquitectura limpia orientada al rendimiento y la escalabilidad.

El sitio presenta mis **habilidades**, **proyectos**, **experiencia**, **contacto** y una **introducción profesional** cuidadosamente diseñada.

---

## 🧠 **Tecnologías Utilizadas**

### **Frontend**
- Astro  
- CSS con tokens propios (`src/styles/global.css`)  
- JavaScript / TypeScript  
- Iconos SVG propios (`src/components/Icon.astro`)  
- Animación mínima en CSS, respeta `prefers-reduced-motion`; el contenido nunca depende de JS para verse  

### **Assets & Styling**
- Arquitectura basada en **components + sections**  
- Identidad de marca documentada en `docs/BRAND.md` (monograma EÑ, paleta navy/teal, Archivo autoalojada)  
- Portadas de proyectos generadas en código desde el stack (`src/components/ProjectCover.astro`)  

---

## 📂 **Estructura del Proyecto**

```bash
/  
├── public/
│   ├── assets/
│   │   ├── Ernesto_Nuñez_Marrero_-_Full_Stack_Senior_Developer.pdf
│   │   └── images...
│   └── favicon.svg
│
├── src/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   │   └── index.astro
│   ├── sections/
│   │   ├── Hero.astro
│   │   ├── Skills.astro
│   │   ├── Projects.astro
│   │   ├── About.astro
│   │   └── Contact.astro
│   └── styles/
│       └── globals.css
│
├── astro.config.mjs
├── tailwind.config.cjs
├── package.json
└── README.md
```
