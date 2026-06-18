

    /* ============================================
       TYPING ANIMATION
    ============================================ */
    const roles = {
      es: ['.NET Developer Jr.', 'Full Stack Engineer', 'Estudiante Ing. Sistemas'],
      en: ['.NET Developer Jr.', 'Full Stack Engineer', 'Systems Eng. Student']
    };
    let currentLang = 'es';
    let roleIndex = 0, charIndex = 0, deleting = false;

    function type() {
      const list = roles[currentLang];
      const current = list[roleIndex];
      const el = document.getElementById('typed-text');
      if (!el) return;
      if (!deleting) {
        el.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) { setTimeout(() => { deleting = true; type(); }, 2200); return; }
      } else {
        el.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % list.length; }
      }
      setTimeout(type, deleting ? 38 : 62);
    }
    type();

    /* ============================================
       LANGUAGE DROPDOWN
    ============================================ */
    const translations = {
      es: {
        nav_home:'Inicio', nav_about:'Sobre mí', nav_skills:'Habilidades', nav_projects:'Proyectos', nav_edu:'Educación', nav_contact:'Contacto', nav_contact_cta:'Contacto',
        hero_available:'Disponible para oportunidades',
        hero_desc:'Estudiante avanzado de Ingeniería en Sistemas con foco en el ecosistema Microsoft .NET. Construyo soluciones backend robustas y las conecto con interfaces web modernas. Orientado a resultados, aprendizaje continuo y trabajo en equipo.',
        hero_cta1:'Ver proyectos', hero_cta2:'Contactarme', scroll:'scroll',
        about_label:'// sobre mí', about_title:'Quién <span>soy</span>',
        about_p1:'Soy un desarrollador .NET Jr. con fuerte base en arquitectura en capas, patrones de diseño y APIs RESTful. Curso el 5to año de Ingeniería en Sistemas Informáticos en la UAI.',
        about_p2:'Mi approach es pragmático: entiendo el problema de negocio antes de escribir una línea de código. Combino backend sólido con frontend funcional para entregar soluciones completas.',
        v1:'Backend-first con .NET Core y arquitectura limpia', v2:'Metodologías ágiles (Scrum / Kanban)',
        v3:'Orientado al aprendizaje continuo y trabajo en equipo', v4:'Inglés básico — mejorando activamente',
        f1_title:'5to año en curso', f1_desc:'Ingeniería en Sistemas Informáticos — UAI, CABA',
        f2_title:'Stack principal', f2_desc:'.NET Core · C# · SQL Server · React · Git',
        f3_title:'Arquitectura', f3_desc:'Capas · Patrones de diseño · REST APIs · UML',
        f4_title:'Ubicación', f4_desc:'Ing. Budge, Buenos Aires, Argentina',
        skills_label:'// habilidades', skills_title:'Stack <span>Técnico</span>', skills_desc:'Tecnologías con las que construyo soluciones reales.',
        sk1:'Lenguajes', sk2:'Frameworks', sk3:'Bases de Datos', sk5:'Versiones & Tools', sk6:'Conocimientos',
        soft1:'Arq. en capas', soft2:'Patrones diseño',
        softskills_label:'// habilidades blandas',
        ss1_title:'Trabajo en equipo', ss1_desc:'Colaboración activa y comunicación efectiva',
        ss2_title:'Actitud resolutiva', ss2_desc:'Foco en soluciones, no en problemas',
        ss3_title:'Adaptabilidad', ss3_desc:'Me ajusto rápido a nuevos contextos y tecnologías',
        ss4_title:'Responsabilidad', ss4_desc:'Cumplimiento y organización en cada tarea',
        ss5_title:'Compromiso', ss5_desc:'Profesionalismo y dedicación en cada proyecto',
        ss6_title:'Aprendizaje continuo', ss6_desc:'Siempre buscando crecer y mejorar',
        proj_label:'// proyectos', proj_title:'Lo que <span>construyo</span>', proj_desc:'Proyectos que demuestran mi capacidad para resolver problemas reales.',
        feat_badge:'⭐ Proyecto destacado', wip:'En Desarrollo', seminary:'Seminario Final', academic:'Académico', year4:'4to año',
        appetit_desc:'Plataforma de gastronomía inteligente que centraliza los datos operativos de un restaurante y los analiza con IA para generar insights accionables: optimización de menú, predicción de demanda y reducción de desperdicio. Transforma datos crudos en decisiones de negocio concretas.',
        key_features:'Características clave',
        af1:'Análisis de datos operativos con IA integrada', af2:'Dashboard de insights y métricas en tiempo real',
        af3:'Predicción de demanda y optimización de menú', af4:'Gestión de stock y alertas de desperdicio',
        af5:'API RESTful con arquitectura en capas', view_code:'Ver código',
        hotel_title:'Sistema de Gestión Hotelera',
        hotel_desc:'Plataforma web completa para gestión de hotel: reservas, clientes, facturación y reportes. Frontend con HTML/CSS/JS+jQuery, backend en C# ASP.NET WebForms + ADO.NET, base de datos en SQL Server.',
        edu_label:'// educación', edu_title:'Formación <span>Académica</span>', edu_desc:'Mi camino de aprendizaje formal.',
        edu1_date:'Abril 2022 — Actualidad', edu1_title:'Ingeniería en Sistemas Informáticos',
        edu1_body:'Cursando 5to año. Formación sólida en algoritmia, bases de datos, arquitectura de software, ingeniería de requerimientos, patrones de diseño, metodologías ágiles y desarrollo web full stack.',
        contact_label:'// contacto', contact_title:'Hablemos <span>👋</span>',
        contact_p:'Estoy buscando mi primera oportunidad profesional como desarrollador .NET Jr. Si tenés un proyecto interesante, una posición abierta o querés charlar de tecnología, escribime.',
        footer_copy:'© 2026 <span>Axel Gutierrez</span> — Diseñado y desarrollado con 💜'
      },
      en: {
        nav_home:'Home', nav_about:'About', nav_skills:'Skills', nav_projects:'Projects', nav_edu:'Education', nav_contact:'Contact', nav_contact_cta:'Contact',
        hero_available:'Open to opportunities',
        hero_desc:'Advanced Systems Engineering student focused on the Microsoft .NET ecosystem. I build robust backend solutions and connect them with modern web interfaces. Results-driven, continuous learner, team player.',
        hero_cta1:'View projects', hero_cta2:'Get in touch', scroll:'scroll',
        about_label:'About me', about_title:'Who <span>I am</span>',
        about_p1:'I\'m a junior .NET developer with a solid foundation in layered architecture, design patterns, and RESTful APIs. Currently in my 5th year of Systems Engineering at UAI.',
        about_p2:'My approach is pragmatic: I understand the business problem before writing code. I combine solid backend with functional frontend to deliver complete solutions.',
        v1:'Backend-first with .NET Core and clean architecture', v2:'Agile methodologies (Scrum / Kanban)',
        v3:'Focused on continuous learning and teamwork', v4:'Basic English — actively improving',
        f1_title:'5th year in progress', f1_desc:'Systems Engineering — UAI, CABA',
        f2_title:'Main stack', f2_desc:'.NET Core · C# · SQL Server · React · Git',
        f3_title:'Architecture', f3_desc:'Layered · Design patterns · REST APIs · UML',
        f4_title:'Location', f4_desc:'Ing. Budge, Buenos Aires, Argentina',
        skills_label:'Skills', skills_title:'Tech <span>Stack</span>', skills_desc:'Technologies I use to build real solutions.',
        sk1:'Languages', sk2:'Frameworks', sk3:'Databases', sk5:'Version Control & Tools', sk6:'Knowledge',
        soft1:'Layered arch.', soft2:'Design patterns',
        softskills_label:'// Soft Skills',
        ss1_title:'Teamwork', ss1_desc:'Active collaboration and effective communication',
        ss2_title:'Problem-solver', ss2_desc:'Focused on solutions, not obstacles',
        ss3_title:'Adaptability', ss3_desc:'Quick adjustment to new contexts and technologies',
        ss4_title:'Responsibility', ss4_desc:'Reliable and organized in every task',
        ss5_title:'Commitment', ss5_desc:'Professionalism and dedication on every project',
        ss6_title:'Continuous learning', ss6_desc:'Always looking to grow and improve',
        proj_label:'Projects', proj_title:'What I <span>build</span>', proj_desc:'Projects that demonstrate my ability to solve real problems.',
        feat_badge:'⭐ Featured project', wip:'In Development', seminary:'Final Thesis', academic:'Academic', year4:'4th year',
        appetit_desc:'Intelligent gastronomy platform that centralizes a restaurant\'s operational data and analyzes it with AI to generate actionable insights: menu optimization, demand forecasting and waste reduction. Transforms raw data into concrete business decisions.',
        key_features:'Key features',
        af1:'AI-powered data analysis', af2:'Real-time insights dashboard',
        af3:'Demand forecasting and menu optimization', af4:'Stock management and waste alerts',
        af5:'RESTful API with layered architecture', view_code:'View code',
        hotel_title:'Hotel Management System',
        hotel_desc:'Full web platform for hotel management: reservations, guests, billing and reports. Frontend HTML/CSS/JS+jQuery, backend ASP.NET WebForms + ADO.NET, SQL Server database.',
        edu_label:'Education', edu_title:'Academic <span>Background</span>', edu_desc:'My formal learning journey.',
        edu1_date:'April 2022 — Present', edu1_title:'Systems Engineering',
        edu1_body:'Currently in 5th year. Strong foundation in algorithms, databases, software architecture, requirements engineering, design patterns, agile methodologies, and full stack web development.',
        contact_label:'Contact', contact_title:'Let\'s talk <span>👋</span>',
        contact_p:'I\'m looking for my first professional opportunity as a junior .NET developer. If you have an interesting project, an open position, or want to talk tech — reach out.',
        footer_copy:'© 2026 <span>Axel Gutierrez</span> — Designed & built with 💜'
      }
    };

    function applyTranslations() {
      const t = translations[currentLang];
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) el.innerHTML = t[key];
      });
      requestAnimationFrame(() => {
        const active = document.querySelector('.nav-pill-link.active');
        if (active && typeof moveIndicator === 'function') moveIndicator(active);
      });
    }

    /* ============================================
       MOBILE MENU
    ============================================ */
    document.getElementById('hamburger').addEventListener('click', () => {
      document.getElementById('mobile-menu').classList.toggle('open');
    });
    function closeMobile() { document.getElementById('mobile-menu').classList.remove('open'); }

    /* ============================================
       NAV PILL — sliding indicator + scroll-spy
    ============================================ */
    const navPill = document.getElementById('navPill');
    const navIndicator = document.getElementById('navIndicator');
    const navLinks = Array.from(document.querySelectorAll('.nav-pill-link'));
    const sections = navLinks.map(l => document.querySelector(l.getAttribute('href')));

    function moveIndicator(link) {
      if (!link) return;
      navIndicator.style.width = link.offsetWidth + 'px';
      navIndicator.style.transform = `translateX(${link.offsetLeft - 6}px)`;
    }

    function setActive(link) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      moveIndicator(link);
    }

    // Flag to suppress scroll-spy during programmatic navigation
    let isScrollingTo = false;
    let scrollEndTimer = null;

    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        // Set the clicked link as active immediately and lock spy
        setActive(link);
        isScrollingTo = true;
        clearTimeout(scrollEndTimer);
        // Unlock spy after scroll animation finishes (~800ms)
        scrollEndTimer = setTimeout(() => { isScrollingTo = false; }, 900);
      });
    });

    // Scroll-spy: highlight nav link for the section currently in view
    const spyObserver = new IntersectionObserver((entries) => {
      if (isScrollingTo) return; // skip while nav click scroll is in progress
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = sections.indexOf(entry.target);
          if (idx !== -1) setActive(navLinks[idx]);
        }
      });
    }, { threshold: 0.15, rootMargin: '-60px 0px -50% 0px' });

    sections.forEach(sec => { if (sec) spyObserver.observe(sec); });

    // Initialize indicator position once layout is ready (fonts loaded)
    window.addEventListener('load', () => moveIndicator(document.querySelector('.nav-pill-link.active')));
    window.addEventListener('resize', () => moveIndicator(document.querySelector('.nav-pill-link.active')));
    // Fallback immediate call
    setTimeout(() => moveIndicator(document.querySelector('.nav-pill-link.active')), 100);

    /* ============================================
       SCROLL REVEAL
    ============================================ */
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.skill-card, .soft-card, .project-card, .timeline-item, .fact-item, .contact-item').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
