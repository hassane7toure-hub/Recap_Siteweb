(function (global) {
  "use strict";

  const CONTACT_EMAIL = "hassane7toure@gmail.com";

  const translations = {
    fr: {
      meta: {
        title: "Alhassane TOURE | Ingénieur logiciel & Architecte logiciel",
        description:
          "Alhassane TOURE — Ingénieur logiciel & Architecte logiciel. Conception, développement et déploiement de solutions digitales modernes, performantes et sécurisées.",
      },
      skip: "Aller au contenu",
      logoAria: "Accueil — Alhassane TOURE",
      navToggle: "Ouvrir le menu",
      navAria: "Navigation principale",
      langSwitch: "Changer la langue du site",
      nav: {
        about: "À propos",
        expertise: "Expertise",
        skills: "Compétences",
        portfolio: "Portfolio",
        services: "Services",
        business: "Entreprises",
        cv: "CV",
        card: "Carte",
        blog: "Blog",
        contact: "Contact",
      },
      hero: {
        kicker: "Plateforme professionnelle",
        role: "Ingénieur logiciel & Architecte logiciel",
        lead: "Je conçois et développe des solutions digitales modernes, performantes et sécurisées pour transformer les besoins métiers en produits numériques efficaces.",
        ctaPortfolio: "Voir mon portfolio",
        ctaContact: "Me contacter",
        ctaCard: "Télécharger ma carte de visite",
        scroll: "Découvrir",
        scrollAria: "Découvrir la suite",
      },
      signal: {
        tag: "Positionnement",
        title: "Transformer vos idées en solutions digitales",
        statsAria: "Chiffres clés",
        statProjects: "Projets réalisés",
        statYears: "Années d'expérience",
        statTech: "Technologies maîtrisées",
        statSectors: "Secteurs accompagnés",
      },
      about: {
        tag: "À propos",
        title: "Ingénieur logiciel & Architecte logiciel",
        lead: "Spécialisé dans la conception et le développement d'applications web, mobile, desktop et de solutions déployées et intégrées.",
        web: "Web",
        mobile: "Mobile",
        desktop: "Desktop",
        cloud: "Solutions déployées",
        p1: "Je suis <strong>ingénieur logiciel et architecte logiciel</strong>. Je conçois, développe et déploie des solutions numériques adaptées aux besoins des entreprises — avec une attention particulière à la performance, à la sécurité et à l'expérience utilisateur.",
        p2: "Mon parcours m'a permis d'accompagner des projets de transformation digitale exigeants, notamment dans le secteur bancaire, en reliant <em>besoins métiers</em>, <em>architecture</em> et <em>exécution technique</em>.",
      },
      expertise: {
        tag: "Expertise",
        title: "Quatre axes pour des produits durables",
        lead: "De l'architecture à la mise en production, une approche complète orientée métier et performance.",
        archTitle: "Architecture",
        arch1: "Conception d'architectures applicatives",
        arch2: "Architecture logicielle",
        arch3: "Conception de solutions évolutives",
        arch4: "Intégration de systèmes",
        devTitle: "Développement",
        dev1: "Applications web",
        dev2: "Applications mobiles",
        dev3: "Applications desktop",
        dev4: "API et services backend",
        designTitle: "Design",
        design1: "UI/UX Design",
        design2: "Interfaces modernes",
        design3: "Expérience utilisateur",
        design4: "Responsive design",
        dataTitle: "Infrastructure & Data",
        data1: "Administration de bases de données",
        data2: "Déploiement d'applications",
      },
      skills: {
        tag: "Compétences techniques",
        title: "Un stack maîtrisé de bout en bout",
        db: "Bases de données",
        responsive: "Responsive Design",
        ui: "Design d'interfaces",
        archDeploy: "Architecture & Déploiement",
        softArch: "Architecture logicielle",
        api: "Conception d'API",
        deploy: "Déploiement d'applications",
        dba: "Administration de bases de données",
      },
      portfolio: {
        tag: "Portfolio",
        title: "Réalisations & impact",
        lead: "Des solutions conçues pour digitaliser les processus, fiabiliser les systèmes et accélérer les métiers.",
        fAll: "Tous",
        fArch: "Architecture",
        fBiz: "Business Solutions",
        role: "Mon rôle",
        view: "Voir le projet",
        p1Cat: "Application bancaire / Workflow crédit",
        p1Title: "CREDIFLOW",
        p1Text:
          "Solution de gestion et de digitalisation du processus de crédit permettant d'automatiser les workflows, les contrôles, les circuits de validation et le suivi des dossiers.",
        p1r1: "Analyse fonctionnelle",
        p1r2: "Architecture",
        p1r3: "Coordination",
        p1r4: "Déploiement",
        p1r5: "Accompagnement des utilisateurs",
        p2Cat: "Reporting & analytique",
        p2Title: "Reporting OAS bancaire",
        p2Text:
          "Mise en place d'outils de reporting analytique pour les marchés Retail, Professionnel et Corporate, avec tableaux de bord orientés décision.",
        p2r1: "Expression des besoins",
        p2r2: "Paramétrage & intégration",
        p2r3: "Formation utilisateurs",
        p3Cat: "Conformité & contrôles",
        p3Title: "Contrôle LAB/FT",
        p3Text:
          "Système de contrôle des mouvements créditeurs pour renforcer la conformité réglementaire et la lutte anti-blanchiment.",
        p3r1: "Analyse métier",
        p3r2: "Paramétrage",
        p3r3: "Mise en production",
        p4Cat: "Application métier",
        p4Title: "Portail client & suivi dossiers",
        p4Text:
          "Interface web responsive pour le suivi des demandes, la consultation des statuts et l'échange documentaire avec les équipes métier.",
        p4r1: "UI/UX",
        p4r2: "Développement frontend",
        p4r3: "Intégration API",
        p5Cat: "Application mobile",
        p5Title: "App de validation terrain",
        p5Text:
          "Application mobile destinée aux équipes opérationnelles pour valider des étapes de workflow et remonter des informations en temps réel.",
        p5r1: "Conception UX",
        p5r2: "Architecture API",
        p5r3: "Déploiement",
        p6Cat: "Desktop / SI",
        p6Title: "Outil interne de gestion documentaire",
        p6Text:
          "Solution desktop/web hybride pour centraliser les documents métier, sécuriser les accès et fluidifier les circuits de validation.",
        p6r1: "Architecture",
        p6r2: "Développement",
        p6r3: "Administration data",
      },
      services: {
        tag: "Services",
        title: "Ce que je peux construire pour vous",
        lead: "Une offre claire pour passer de l'idée au produit déployé.",
        s1Title: "Développement Web",
        s1Text: "Conception de sites et applications web modernes, rapides, sécurisées et responsives.",
        s2Title: "Développement Mobile",
        s2Text: "Création d'applications mobiles adaptées aux besoins des entreprises et particuliers.",
        s3Title: "Développement Desktop",
        s3Text: "Développement d'applications desktop adaptées aux processus spécifiques des organisations.",
        s4Title: "Architecture Logicielle",
        s4Text: "Conception d'architectures robustes, évolutives et adaptées aux contraintes métiers.",
        s5Title: "UI/UX Design",
        s5Text: "Conception d'interfaces intuitives, ergonomiques et orientées expérience utilisateur.",
        s6Title: "Bases de données",
        s6Text: "Conception, optimisation et administration de bases MySQL et PostgreSQL.",
        s7Title: "Déploiement",
        s7Text: "Mise en production et déploiement des applications, avec suivi et accompagnement des équipes.",
      },
      business: {
        tag: "Solutions entreprises",
        title: "Digitaliser, automatiser et optimiser les processus métiers",
        lead: "Des applications métier conçues pour fiabiliser vos opérations et accélérer la décision.",
        i1: "Gestion commerciale",
        i2: "Gestion de stock",
        i3: "Gestion comptable",
        i4: "Gestion administrative",
        i5: "Gestion documentaire",
        i6: "Applications métier",
        i7: "Tableaux de bord",
        i8: "Portails clients",
        i9: "Solutions de reporting",
        i10: "Systèmes de gestion intégrés",
        cta: "Discuter d'un besoin métier",
      },
      card: {
        tag: "Carte de visite digitale",
        title: "Ma carte de visite professionnelle",
        lead: "Partagez, téléchargez ou ajoutez mes coordonnées en un clic.",
        role: "Ingénieur logiciel & Architecte logiciel",
        tagline: "Conception • Développement • Architecture • UI/UX • Déploiement",
        web: "Site web",
        location: "Conakry, Guinée",
        expertise: "Expertise",
        technologies: "Technologies",
        services: "Services",
        svc1: "Architecture logicielle",
        svc2: "Développement d'applications",
        svc3: "Déploiement & Administration",
        flip: "Retourner la carte",
        add: "Ajouter à mes contacts",
        download: "Télécharger ma carte",
        share: "Partager ma carte",
        print: "Imprimer ma carte",
        qrTitle: "Scanner ma carte",
      },
      cv: {
        tag: "Curriculum vitae",
        title: "Mon parcours professionnel",
        profileTitle: "Profil professionnel",
        profileText:
          "Ingénieur logiciel et architecte logiciel, je conçois, développe et déploie des solutions numériques adaptées aux besoins des entreprises — du web au mobile, en passant par le desktop et l'intégration de systèmes.",
        expTitle: "Expériences",
        present: "Présent",
        e1Role: "Gestionnaire d'Application (Support SIOP)",
        e2Role: "Gestionnaire de Projet",
        e3Role: "Caissier",
        e4Role: "Formateur en informatique",
        e4Org: "Lycée de Lambanyi",
        e5Role: "Assistant Comptable",
        projectsTitle: "Projets",
        proj2: "Reporting OAS & tableaux de bord",
        proj3: "Contrôles conformité LAB/FT",
        skillsTitle: "Compétences",
        sk1: "Architecture & conception de solutions",
        sk2: "Développement web / mobile / desktop",
        sk3: "Data, déploiement & conduite du changement",
        eduTitle: "Formations & certifications",
        degree: "Ingénieur d'Application",
        school: "Université Kofi Annan de Guinée",
        techTitle: "Technologies",
        download: "Télécharger mon CV PDF",
        certs: [
          { label: "Gestion de projets", detail: "MS Project" },
          { label: "Formation des formateurs", detail: "IGESS" },
          { label: "Gestion des RH", detail: "IPM" },
          { label: "Comptabilité", detail: "Afric Audit" },
          { label: "Anglais", detail: "CELPS" },
        ],
      },
      blog: {
        tag: "Blog / Expertise",
        title: "Pensées techniques & bonnes pratiques",
        lead: "Des éclairages pour concevoir, digitaliser et sécuriser vos produits numériques.",
        a1: "Comment concevoir une architecture logicielle robuste ?",
        a1t: "Principes de découpage, évolutivité et intégration de systèmes.",
        a2: "React vs autres frameworks frontend",
        a2t: "Quand choisir React et comment structurer une UI moderne.",
        a3: "Comment choisir une base de données ?",
        a3t: "MySQL, PostgreSQL et critères de décision selon le métier.",
        a4: "Les bonnes pratiques d'une application web moderne",
        a4t: "Performance, accessibilité, sécurité et expérience utilisateur.",
        a5: "Comment digitaliser un processus métier ?",
        a5t: "De l'analyse fonctionnelle au workflow automatisé.",
        a6: "Workflow : pourquoi automatiser les processus ?",
        a6t: "Gains de temps, traçabilité et réduction des erreurs.",
        a7: "UI/UX : les erreurs à éviter",
        a7t: "Clarté, hiérarchie visuelle et parcours utilisateur.",
        a8: "Sécuriser une application web",
        a8t: "Authentification, données sensibles et bonnes pratiques de déploiement.",
      },
      contact: {
        tag: "Contact",
        title: "Parlons de votre projet",
        lead: "Décrivez votre besoin — je vous répondrai pour démarrer la discussion.",
        name: "Nom",
        email: "Email",
        phone: "Téléphone",
        company: "Entreprise",
        projectType: "Type de projet",
        typePlaceholder: "Sélectionner…",
        typeWeb: "Développement Web",
        typeMobile: "Développement Mobile",
        typeDesktop: "Développement Desktop",
        typeArch: "Architecture logicielle",
        typeBiz: "Solution métier",
        typeOther: "Autre",
        budget: "Budget indicatif",
        budgetPlaceholder: "À définir",
        description: "Description du besoin",
        placeholder: "Décrivez votre besoin ou votre projet…",
        submit: "Démarrer une discussion",
        note: "Ce formulaire ouvre votre client mail avec le message prérempli (aucune donnée n'est envoyée à un serveur).",
        role: "Ingénieur logiciel & Architecte logiciel",
        emailLabel: "Email",
        phoneLabel: "Téléphone",
        locationLabel: "Localisation",
        location: "Conakry, Guinée",
      },
      form: {
        error: "Veuillez remplir tous les champs correctement.",
        success: "Votre client mail va s'ouvrir avec le message prérempli.",
        subjectPrefix: "Contact portfolio — ",
        bodyName: "Nom : ",
        bodyEmail: "E-mail : ",
        bodyPhone: "Téléphone : ",
        bodyCompany: "Entreprise : ",
        bodyType: "Type de projet : ",
        bodyBudget: "Budget : ",
      },
      footer: {
        tagline: "Ingénieur logiciel & Architecte logiciel",
        rights: "Tous droits réservés.",
        backTop: "Retour en haut",
      },
    },
    en: {
      meta: {
        title: "Alhassane TOURE | Software Engineer & Software Architect",
        description:
          "Alhassane TOURE — Software Engineer & Software Architect. Designing, building, and deploying modern, high-performing, and secure digital solutions.",
      },
      skip: "Skip to content",
      logoAria: "Home — Alhassane TOURE",
      navToggle: "Open menu",
      navAria: "Main navigation",
      langSwitch: "Change site language",
      nav: {
        about: "About",
        expertise: "Expertise",
        skills: "Skills",
        portfolio: "Portfolio",
        services: "Services",
        business: "Business",
        cv: "Resume",
        card: "Card",
        blog: "Blog",
        contact: "Contact",
      },
      hero: {
        kicker: "Professional platform",
        role: "Software Engineer & Software Architect",
        lead: "I design and build modern, high-performing, and secure digital solutions that turn business needs into effective digital products.",
        ctaPortfolio: "View my portfolio",
        ctaContact: "Contact me",
        ctaCard: "Download my business card",
        scroll: "Explore",
        scrollAria: "Explore the next section",
      },
      signal: {
        tag: "Positioning",
        title: "Turning ideas into digital solutions",
        statsAria: "Key figures",
        statProjects: "Projects delivered",
        statYears: "Years of experience",
        statTech: "Technologies mastered",
        statSectors: "Sectors supported",
      },
      about: {
        tag: "About",
        title: "Software Engineer & Software Architect",
        lead: "Specialized in designing and building web, mobile, and desktop applications, as well as deployed and integrated solutions.",
        web: "Web",
        mobile: "Mobile",
        desktop: "Desktop",
        cloud: "Deployed solutions",
        p1: "I am a <strong>software engineer and software architect</strong>. I design, build, and deploy digital solutions tailored to business needs — with a strong focus on performance, security, and user experience.",
        p2: "My background includes demanding digital transformation projects, especially in banking, connecting <em>business needs</em>, <em>architecture</em>, and <em>technical delivery</em>.",
      },
      expertise: {
        tag: "Expertise",
        title: "Four pillars for durable products",
        lead: "From architecture to production, a complete approach focused on business value and performance.",
        archTitle: "Architecture",
        arch1: "Application architecture design",
        arch2: "Software architecture",
        arch3: "Scalable solution design",
        arch4: "Systems integration",
        devTitle: "Development",
        dev1: "Web applications",
        dev2: "Mobile applications",
        dev3: "Desktop applications",
        dev4: "APIs and backend services",
        designTitle: "Design",
        design1: "UI/UX Design",
        design2: "Modern interfaces",
        design3: "User experience",
        design4: "Responsive design",
        dataTitle: "Infrastructure & Data",
        data1: "Database administration",
        data2: "Application deployment",
      },
      skills: {
        tag: "Technical skills",
        title: "An end-to-end stack under control",
        db: "Databases",
        responsive: "Responsive Design",
        ui: "Interface design",
        archDeploy: "Architecture & Deployment",
        softArch: "Software architecture",
        api: "API design",
        deploy: "Application deployment",
        dba: "Database administration",
      },
      portfolio: {
        tag: "Portfolio",
        title: "Work & impact",
        lead: "Solutions designed to digitize processes, strengthen systems, and accelerate business outcomes.",
        fAll: "All",
        fArch: "Architecture",
        fBiz: "Business Solutions",
        role: "My role",
        view: "View project",
        p1Cat: "Banking application / Credit workflow",
        p1Title: "CREDIFLOW",
        p1Text:
          "A credit-process management and digitization solution that automates workflows, controls, validation circuits, and case tracking.",
        p1r1: "Functional analysis",
        p1r2: "Architecture",
        p1r3: "Coordination",
        p1r4: "Deployment",
        p1r5: "User enablement",
        p2Cat: "Reporting & analytics",
        p2Title: "Banking OAS reporting",
        p2Text:
          "Delivery of analytics reporting tools for Retail, Professional, and Corporate markets, with decision-oriented dashboards.",
        p2r1: "Requirements gathering",
        p2r2: "Configuration & integration",
        p2r3: "User training",
        p3Cat: "Compliance & controls",
        p3Title: "AML/CFT controls",
        p3Text:
          "Credit-movement monitoring system to strengthen regulatory compliance and anti-money-laundering controls.",
        p3r1: "Business analysis",
        p3r2: "Configuration",
        p3r3: "Go-live",
        p4Cat: "Business application",
        p4Title: "Client portal & case tracking",
        p4Text:
          "Responsive web interface for request tracking, status visibility, and document exchange with business teams.",
        p4r1: "UI/UX",
        p4r2: "Frontend development",
        p4r3: "API integration",
        p5Cat: "Mobile application",
        p5Title: "Field validation app",
        p5Text:
          "Mobile app for operational teams to validate workflow steps and send information in near real time.",
        p5r1: "UX design",
        p5r2: "API architecture",
        p5r3: "Deployment",
        p6Cat: "Desktop / IT systems",
        p6Title: "Internal document management tool",
        p6Text:
          "Hybrid desktop/web solution to centralize business documents, secure access, and streamline validation circuits.",
        p6r1: "Architecture",
        p6r2: "Development",
        p6r3: "Data administration",
      },
      services: {
        tag: "Services",
        title: "What I can build for you",
        lead: "A clear offer to move from idea to deployed product.",
        s1Title: "Web Development",
        s1Text: "Modern, fast, secure, and responsive websites and web applications.",
        s2Title: "Mobile Development",
        s2Text: "Mobile applications tailored to business and individual needs.",
        s3Title: "Desktop Development",
        s3Text: "Desktop applications adapted to organization-specific processes.",
        s4Title: "Software Architecture",
        s4Text: "Robust, scalable architectures aligned with business constraints.",
        s5Title: "UI/UX Design",
        s5Text: "Intuitive, ergonomic interfaces focused on user experience.",
        s6Title: "Databases",
        s6Text: "Design, optimization, and administration of MySQL and PostgreSQL databases.",
        s7Title: "Deployment",
        s7Text: "Production rollout and application deployment, with team support.",
      },
      business: {
        tag: "Business solutions",
        title: "Digitize, automate, and optimize business processes",
        lead: "Business applications designed to strengthen operations and accelerate decisions.",
        i1: "Sales management",
        i2: "Inventory management",
        i3: "Accounting management",
        i4: "Administrative management",
        i5: "Document management",
        i6: "Business applications",
        i7: "Dashboards",
        i8: "Client portals",
        i9: "Reporting solutions",
        i10: "Integrated management systems",
        cta: "Discuss a business need",
      },
      card: {
        tag: "Digital business card",
        title: "My professional business card",
        lead: "Share, download, or add my contact details in one click.",
        role: "Software Engineer & Software Architect",
        tagline: "Design • Development • Architecture • UI/UX • Deployment",
        web: "Website",
        location: "Conakry, Guinea",
        expertise: "Expertise",
        technologies: "Technologies",
        services: "Services",
        svc1: "Software architecture",
        svc2: "Application development",
        svc3: "Deployment & Administration",
        flip: "Flip the card",
        add: "Add to contacts",
        download: "Download my card",
        share: "Share my card",
        print: "Print my card",
        qrTitle: "Scan my card",
      },
      cv: {
        tag: "Resume",
        title: "Professional background",
        profileTitle: "Professional profile",
        profileText:
          "Software engineer and software architect. I design, build, and deploy digital solutions tailored to business needs — across web, mobile, desktop, and systems integration.",
        expTitle: "Experience",
        present: "Present",
        e1Role: "Application Manager (SIOP Support)",
        e2Role: "Project Manager",
        e3Role: "Teller",
        e4Role: "IT Trainer",
        e4Org: "Lambanyi High School",
        e5Role: "Accounting Assistant",
        projectsTitle: "Projects",
        proj2: "OAS reporting & dashboards",
        proj3: "AML/CFT compliance controls",
        skillsTitle: "Skills",
        sk1: "Architecture & solution design",
        sk2: "Web / mobile / desktop development",
        sk3: "Data, deployment & change management",
        eduTitle: "Education & certifications",
        degree: "Application Engineer",
        school: "Kofi Annan University of Guinea",
        techTitle: "Technologies",
        download: "Download my resume (PDF)",
        certs: [
          { label: "Project management", detail: "MS Project" },
          { label: "Train-the-trainer", detail: "IGESS" },
          { label: "HR management", detail: "IPM" },
          { label: "Accounting", detail: "Afric Audit" },
          { label: "English", detail: "CELPS" },
        ],
      },
      blog: {
        tag: "Blog / Expertise",
        title: "Technical insights & best practices",
        lead: "Guidance to design, digitize, and secure your digital products.",
        a1: "How to design a robust software architecture?",
        a1t: "Decomposition principles, scalability, and systems integration.",
        a2: "React vs other frontend frameworks",
        a2t: "When to choose React and how to structure a modern UI.",
        a3: "How to choose a database?",
        a3t: "MySQL, PostgreSQL, and decision criteria by business need.",
        a4: "Best practices for a modern web application",
        a4t: "Performance, accessibility, security, and user experience.",
        a5: "How to digitize a business process?",
        a5t: "From functional analysis to automated workflows.",
        a6: "Workflows: why automate processes?",
        a6t: "Time savings, traceability, and fewer errors.",
        a7: "UI/UX mistakes to avoid",
        a7t: "Clarity, visual hierarchy, and user journeys.",
        a8: "Securing a web application",
        a8t: "Authentication, sensitive data, and deployment best practices.",
      },
      contact: {
        tag: "Contact",
        title: "Let's talk about your project",
        lead: "Describe your need — I'll get back to you to start the conversation.",
        name: "Name",
        email: "Email",
        phone: "Phone",
        company: "Company",
        projectType: "Project type",
        typePlaceholder: "Select…",
        typeWeb: "Web Development",
        typeMobile: "Mobile Development",
        typeDesktop: "Desktop Development",
        typeArch: "Software architecture",
        typeBiz: "Business solution",
        typeOther: "Other",
        budget: "Indicative budget",
        budgetPlaceholder: "To be defined",
        description: "Need description",
        placeholder: "Describe your need or project…",
        submit: "Start a discussion",
        note: "This form opens your mail client with a pre-filled message (no data is sent to a server).",
        role: "Software Engineer & Software Architect",
        emailLabel: "Email",
        phoneLabel: "Phone",
        locationLabel: "Location",
        location: "Conakry, Guinea",
      },
      form: {
        error: "Please fill in all required fields correctly.",
        success: "Your mail client will open with the pre-filled message.",
        subjectPrefix: "Portfolio contact — ",
        bodyName: "Name: ",
        bodyEmail: "Email: ",
        bodyPhone: "Phone: ",
        bodyCompany: "Company: ",
        bodyType: "Project type: ",
        bodyBudget: "Budget: ",
      },
      footer: {
        tagline: "Software Engineer & Software Architect",
        rights: "All rights reserved.",
        backTop: "Back to top",
      },
    },
  };

  function getNested(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function getInitialLang() {
    const stored = localStorage.getItem("portfolio-lang");
    if (stored === "fr" || stored === "en") return stored;
    const browser = (navigator.language || "fr").toLowerCase();
    return browser.startsWith("en") ? "en" : "fr";
  }

  function renderCertList(lang) {
    const list = document.getElementById("cert-list");
    if (!list) return;
    const certs = translations[lang].cv.certs;
    list.innerHTML = certs
      .map(function (c) {
        return "<li><span>" + c.label + "</span> — " + c.detail + "</li>";
      })
      .join("");
  }

  function applyLanguage(lang) {
    if (!translations[lang]) lang = "fr";
    const t = translations[lang];

    document.documentElement.lang = lang;
    document.title = t.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.meta.description);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const value = getNested(t, key);
      if (value !== undefined) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      const value = getNested(t, key);
      if (value !== undefined) el.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      const value = getNested(t, key);
      if (value !== undefined) el.setAttribute("placeholder", value);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      const value = getNested(t, key);
      if (value !== undefined) {
        el.setAttribute("aria-label", value);
        if (el.tagName === "IMG") el.setAttribute("alt", value);
      }
    });

    renderCertList(lang);

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      const btnLang = btn.getAttribute("data-lang-btn");
      const isActive = btnLang === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    localStorage.setItem("portfolio-lang", lang);
    document.dispatchEvent(
      new CustomEvent("portfolio:langchange", { detail: { lang: lang, t: t } })
    );
  }

  global.PortfolioI18n = {
    CONTACT_EMAIL: CONTACT_EMAIL,
    translations: translations,
    getLang: getInitialLang,
    setLang: applyLanguage,
    t: function (lang) {
      return translations[lang] || translations.fr;
    },
  };

  applyLanguage(getInitialLang());
})(window);
