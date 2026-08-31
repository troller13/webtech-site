export type Lang = "ro" | "en";

export type IconName = "sparkles" | "shield" | "puzzle" | "dollar";

export interface SiteContent {
  meta: {
    titleDefault: string;
    titleTemplate: string;
    description: string;
  };
  nav: {
    company: string;
    services: string;
    portfolio: string;
    testimonials: string;
    contact: string;
    cta: string;
  };
  common: {
    openMenu: string;
    closeMenu: string;
    scroll: string;
  };
  hero: {
    title: string;
    subtitle: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    subheading: string;
    paragraph1: string;
    paragraph2: string;
    cta: string;
    imageAlt: string;
  };
  counters: { value: string; label: string }[];
  itSolutions: {
    eyebrow: string;
    heading: string;
    items: { title: string; description: string; icon: IconName; featured?: boolean }[];
  };
  services: {
    eyebrow: string;
    heading: string;
    viewAll: string;
    items: {
      index: string;
      title: string;
      description?: string;
      tech?: { title: string; image: string }[];
    }[];
  };
  portfolio: {
    eyebrow: string;
    heading: string;
    viewAll: string;
    viewCaseStudy: string;
    technologyLabel: string;
    prevLabel: string;
    nextLabel: string;
    items: {
      slug: string;
      category: string;
      title: string;
      description: string;
      image: string;
      tech: string[];
    }[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    readAll: string;
    prevLabel: string;
    nextLabel: string;
    items: { name: string; role: string; quote: string; image: string }[];
  };
  contact: {
    heading: string;
    form: {
      name: string;
      email: string;
      subject: string;
      message: string;
      send: string;
      sending: string;
      sent: string;
      sentNote: string;
      error: string;
    };
    getInTouch: string;
    getInTouchSubtitle: string;
    offices: { title: string; address: string }[];
  };
  pageIntros: {
    about: { eyebrow: string; title: string; description: string };
    services: { eyebrow: string; title: string; description: string };
    portfolio: { eyebrow: string; title: string; description: string };
    testimonials: { eyebrow: string; title: string };
    contact: { eyebrow: string; title: string; description: string };
  };
  footer: {
    columns: { title: string; links: { label: string; href: string }[] }[];
    copyright: string;
  };
  marquee: string[];
  chat: {
    launcherLabel: string;
    closeLabel: string;
    title: string;
    subtitle: string;
    welcome: string;
    placeholder: string;
    send: string;
    disclaimer: string;
    errorMessage: string;
  };
}

const portfolioTech = {
  fintech: ["React", "Node.js", "Python", "WordPress", "TypeScript"],
  ecommerce: ["React", "Node.js", "GraphQL", "AWS", "TypeScript"],
  healthtech: ["Next.js", "Python", "PostgreSQL", "Docker", "TypeScript"],
  logistics: ["Vue", "Node.js", "Kubernetes", "AWS", "TypeScript"],
};

const serviceTechImages = {
  ai: "/images/service-ai.png",
  frontend: "/images/service-frontend.png",
  devteam: "/images/service-devteam.png",
  mobile: "/images/service-mobile.png",
};

const portfolioImages = {
  fintech: "/images/portfolio-fintech.jpg",
  ecommerce: "/images/portfolio-ecommerce.jpg",
  healthtech: "/images/portfolio-healthtech.jpg",
  logistics: "/images/portfolio-logistics.jpg",
};

const testimonialImages = {
  jacob: "/images/testimonial-jacob.jpg",
  amelia: "/images/testimonial-amelia.jpg",
  marcus: "/images/testimonial-marcus.jpg",
  sofia: "/images/testimonial-sofia.jpg",
  david: "/images/testimonial-david.jpg",
  priya: "/images/testimonial-priya.jpg",
};

const ro: SiteContent = {
  meta: {
    titleDefault: "WebTech — Ridică-ți viziunea, aprinde inovația de mâine",
    titleTemplate: "%s | WebTech",
    description:
      "WebTech este o companie românească de dezvoltare software, fondată în București — construim produse digitale pentru clienți din fintech, retail, sănătate și logistică.",
  },
  nav: {
    company: "Companie",
    services: "Servicii",
    portfolio: "Portofoliu",
    testimonials: "Testimoniale",
    contact: "Contact",
    cta: "Hai să vorbim",
  },
  common: {
    openMenu: "Deschide meniul",
    closeMenu: "Închide meniul",
    scroll: "Scroll",
  },
  hero: {
    title: "Ridică-ți viziunea, aprinde inovația de mâine.",
    subtitle: "Construim excelență digitală pentru un viitor dincolo de imaginație.",
  },
  about: {
    eyebrow: "Cine suntem",
    heading: "Începuturi cu miză mare: povestea noastră, construită cu rigoare și pasiune.",
    subheading: "O echipă românească, cu clienți pe patru continente.",
    paragraph1:
      "WebTech a pornit în 2011, în București, din dorința a trei ingineri de a construi produse digitale la standarde internaționale, fără compromisuri de calitate.",
    paragraph2:
      "Astăzi suntem o echipă de peste 60 de oameni — developeri, designeri și consultanți IT — care livrează platforme software pentru clienți din fintech, retail, sănătate și logistică, din birourile noastre din București, Londra și Toronto.",
    cta: "Cine suntem",
    imageAlt: "Echipa WebTech colaborând în jurul unui laptop",
  },
  counters: [
    { value: "400+", label: "Proiecte Finalizate" },
    { value: "15+", label: "Ani de Activitate" },
    { value: "98%", label: "Retenție Clienți" },
    { value: "30+", label: "Țări" },
  ],
  itSolutions: {
    eyebrow: "Soluții IT",
    heading: "Excelență redefinită: soluții personalizate pentru succesul tău.",
    items: [
      {
        title: "Livrare la Timp",
        description:
          "Precizie și disciplină în livrare — respectăm fiecare termen, fără compromisuri de calitate.",
        icon: "sparkles",
      },
      {
        title: "Securitate",
        description:
          "Protecție la nivel enterprise, integrată în fiecare etapă a dezvoltării, pentru datele care contează cel mai mult.",
        icon: "shield",
      },
      {
        title: "Flexibilitate",
        description: "Modele de colaborare adaptate roadmap-ului tău, nu invers.",
        icon: "puzzle",
        featured: true,
      },
      {
        title: "Prețuri Transparente",
        description: "Cost clar, fără costuri ascunse, de la ofertă până la livrare.",
        icon: "dollar",
      },
    ],
  },
  services: {
    eyebrow: "Serviciile Noastre",
    heading: "Aspirația ta, expertiza noastră: servicii personalizate pentru excelență.",
    viewAll: "Vezi toate serviciile",
    items: [
      {
        index: "01",
        title: "Servicii Enterprise",
        description:
          "Sisteme scalabile și integrări robuste pentru companii mari, construite cu accent pe securitate, performanță și automatizare susținută de AI.",
      },
      {
        index: "02",
        title: "Servicii de Expertiză",
        description:
          "Combinăm inginerie software, AI și design de produs într-o singură echipă dedicată proiectului tău, de la primul sprint până la lansare.",
        tech: [
          { title: "Inteligență Artificială", image: serviceTechImages.ai },
          { title: "Dezvoltare Front-End", image: serviceTechImages.frontend },
          { title: "Developer Dedicat", image: serviceTechImages.devteam },
          { title: "Dezvoltare Aplicații Mobile", image: serviceTechImages.mobile },
        ],
      },
      {
        index: "03",
        title: "Proces",
        description:
          "De la descoperire la lansare urmăm un proces transparent, în sprinturi, cu instrumente asistate de AI care accelerează livrarea fără compromisuri pe calitate.",
      },
      {
        index: "04",
        title: "Dezvoltare Aplicații Mobile",
        description:
          "Aplicații native și cross-platform pentru iOS și Android, cu funcționalități inteligente bazate pe AI care îmbunătățesc experiența utilizatorilor.",
      },
      {
        index: "05",
        title: "Web Design",
        description:
          "Design digital modern, accesibil și orientat spre conversie, rafinat cu insight-uri bazate pe AI pentru fiecare public țintă.",
      },
      {
        index: "06",
        title: "Transformare Digitală",
        description:
          "Modernizăm sisteme existente și automatizăm fluxuri de lucru cu soluții AI, pentru organizații pregătite să crească mai rapid.",
      },
      {
        index: "07",
        title: "Consultanță IT",
        description:
          "Strategie tehnologică, arhitectură de sistem și roadmap de adopție AI, adaptate obiectivelor tale de business.",
      },
      {
        index: "08",
        title: "Managementul Proiectelor",
        description:
          "Un manager de proiect dedicat, rapoarte transparente și livrare agilă, susținută de instrumente AI pentru vizibilitate în timp real.",
      },
    ],
  },
  portfolio: {
    eyebrow: "Portofoliu",
    heading: "De la provocare la victorie: studii de caz ale inovației și excelenței.",
    viewAll: "Vezi toate proiectele",
    viewCaseStudy: "Vezi Studiul de Caz",
    technologyLabel: "Tehnologie",
    prevLabel: "Proiectul anterior",
    nextLabel: "Proiectul următor",
    items: [
      {
        slug: "dave-financial-crm",
        category: "FinTech",
        title: "Dave Financial CRM",
        description:
          "Platformă CRM construită pentru echipe financiare — automatizare de procese, rapoarte în timp real și integrare completă cu sistemele bancare existente.",
        image: portfolioImages.fintech,
        tech: portfolioTech.fintech,
      },
      {
        slug: "nova-commerce-platform",
        category: "E-Commerce",
        title: "NovaCommerce Platform",
        description:
          "Platformă de comerț online scalabilă, cu recomandări bazate pe AI și un checkout optimizat pentru conversie.",
        image: portfolioImages.ecommerce,
        tech: portfolioTech.ecommerce,
      },
      {
        slug: "medlink-patient-portal",
        category: "HealthTech",
        title: "MedLink Patient Portal",
        description:
          "Portal digital pentru pacienți, cu programări online, istoric medical securizat și telemedicină integrată.",
        image: portfolioImages.healthtech,
        tech: portfolioTech.healthtech,
      },
      {
        slug: "skyline-logistics-suite",
        category: "Logistică",
        title: "Skyline Logistics Suite",
        description:
          "Suită software pentru optimizarea rutelor de livrare și managementul flotei în timp real, pentru operațiuni logistice la scară.",
        image: portfolioImages.logistics,
        tech: portfolioTech.logistics,
      },
    ],
  },
  testimonials: {
    eyebrow: "Testimoniale",
    heading: "Vocea încrederii: povești și testimoniale ale clienților noștri.",
    readAll: "Citește toate testimonialele",
    prevLabel: "Testimoniale anterioare",
    nextLabel: "Testimoniale următoare",
    items: [
      {
        name: "Jacob Reyes",
        role: "CEO — IT Solution Company",
        quote:
          "WebTech a înțeles imediat provocarea noastră tehnică și a livrat o soluție solidă, la timp și în buget. Comunicare excelentă pe tot parcursul proiectului.",
        image: testimonialImages.jacob,
      },
      {
        name: "Amelia Chen",
        role: "COO — Northwind Retail",
        quote:
          "Echipa WebTech s-a integrat perfect cu echipa noastră internă. Rezultatele au depășit așteptările, atât din punct de vedere tehnic, cât și al termenelor.",
        image: testimonialImages.amelia,
      },
      {
        name: "Marcus Bell",
        role: "CTO — Bright Financial",
        quote:
          "Nivel de expertiză tehnică rar întâlnit. Arhitectura propusă de WebTech ne-a redus costurile de infrastructură cu 30%.",
        image: testimonialImages.marcus,
      },
      {
        name: "Sofia Marin",
        role: "Fondator — Lumen Health",
        quote:
          "De la idee la produs funcțional în mai puțin de patru luni. WebTech a fost un partener, nu doar un furnizor.",
        image: testimonialImages.sofia,
      },
      {
        name: "David Kim",
        role: "VP Inginerie — Skyline Logistics",
        quote:
          "Codul livrat este curat, documentat și ușor de întreținut. Exact ce ne trebuia pentru o platformă la scară.",
        image: testimonialImages.david,
      },
      {
        name: "Priya Anand",
        role: "Director — MedLink Health",
        quote:
          "Atenția la detalii și la conformitate a fost esențială pentru noi, într-un domeniu reglementat precum sănătatea.",
        image: testimonialImages.priya,
      },
    ],
  },
  contact: {
    heading: "Viziunea ta, misiunea noastră: să construim succesul împreună.",
    form: {
      name: "Nume",
      email: "Email",
      subject: "Subiect",
      message: "Mesaj",
      send: "Trimite mesajul",
      sending: "Se trimite...",
      sent: "Mesaj trimis",
      sentNote:
        "Mulțumim că ne-ai scris! Vei primi în scurt timp un răspuns automat pe email, iar echipa noastră te va contacta personal în cel mult o zi lucrătoare.",
      error:
        "Ceva nu a funcționat și mesajul nu a putut fi trimis. Încearcă din nou sau scrie-ne direct la unul dintre birourile de mai jos.",
    },
    getInTouch: "Hai să vorbim",
    getInTouchSubtitle: "Conectează-te cu noi pentru soluții de excepție.",
    offices: [
      {
        title: "Sediul Central",
        address: "Str. Barbu Văcărescu 164A, Etaj 6, București, Sector 2, 020285",
      },
      {
        title: "Birou Londra",
        address: "45 Fenchurch Street, Etaj 4, Londra EC3M 3JN, Marea Britanie",
      },
      {
        title: "Birou Toronto",
        address: "2 County Court Blvd, Suite 400, Brampton, Ontario L6W 3W8",
      },
    ],
  },
  pageIntros: {
    about: {
      eyebrow: "Companie",
      title: "Începuturi cu miză mare, povestea noastră",
      description: "Oamenii, principiile și rezultatele din spatele WebTech.",
    },
    services: {
      eyebrow: "Servicii",
      title: "Servicii personalizate pentru excelență",
      description: "Opt discipline, o singură echipă responsabilă — extinde orice rând pentru detalii.",
    },
    portfolio: {
      eyebrow: "Portofoliu",
      title: "Studii de caz ale inovației și excelenței",
      description: "O privire asupra produselor și platformelor construite alături de clienții noștri.",
    },
    testimonials: {
      eyebrow: "Testimoniale",
      title: "Vocea încrederii: povești ale clienților noștri",
    },
    contact: {
      eyebrow: "Contact",
      title: "Hai să construim succesul împreună",
      description: "Spune-ne despre proiectul tău și revenim în cel mult o zi lucrătoare.",
    },
  },
  footer: {
    columns: [
      {
        title: "Despre noi",
        links: [
          { label: "Despre WebTech", href: "/about" },
          { label: "Echipa noastră", href: "/about" },
          { label: "Misiune și Valori", href: "/about" },
          { label: "Cariere", href: "/about" },
          { label: "Blog", href: "/about" },
        ],
      },
      {
        title: "Servicii",
        links: [
          { label: "Dezvoltare Software", href: "/services" },
          { label: "Consultanță IT", href: "/services" },
          { label: "Web Design", href: "/services" },
          { label: "Transformare Digitală", href: "/services" },
          { label: "Managementul Proiectelor", href: "/services" },
        ],
      },
      {
        title: "Soluții",
        links: [
          { label: "Soluții pe Industrie", href: "/services" },
          { label: "Soluții Personalizate", href: "/services" },
          { label: "Studii de Caz", href: "/portfolio" },
          { label: "Succesul Clienților", href: "/testimonials" },
          { label: "Testimoniale", href: "/testimonials" },
        ],
      },
      {
        title: "Resurse",
        links: [
          { label: "Blog", href: "/about" },
          { label: "Whitepapers", href: "/services" },
          { label: "Webinarii", href: "/services" },
          { label: "Întrebări Frecvente", href: "/contact" },
          { label: "Bază de Cunoștințe", href: "/services" },
        ],
      },
      {
        title: "Contact",
        links: [
          { label: "Ia legătura", href: "/contact" },
          { label: "Suport", href: "/contact" },
          { label: "Vânzări", href: "/contact" },
          { label: "Locații", href: "/contact" },
          { label: "Formular de Contact", href: "/contact" },
        ],
      },
      {
        title: "Conectare",
        links: [
          { label: "Newsletter", href: "/contact" },
          { label: "Social Media", href: "/contact" },
          { label: "Evenimente", href: "/portfolio" },
          { label: "Parteneriate", href: "/contact" },
          { label: "Implicare Comunitară", href: "/about" },
        ],
      },
    ],
    copyright: "Drepturi de autor © 2023-{year} WebTech | Toate drepturile rezervate",
  },
  marquee: [
    "Dezvoltare Software",
    "Inteligență Artificială",
    "Aplicații Mobile",
    "Web Design",
    "Consultanță IT",
    "Transformare Digitală",
  ],
  chat: {
    launcherLabel: "Deschide asistentul WebTech",
    closeLabel: "Închide asistentul",
    title: "Asistent WebTech",
    subtitle: "Întreabă orice despre companie",
    welcome:
      "Salut! Sunt asistentul virtual al WebTech. Te pot ajuta cu întrebări despre serviciile, portofoliul, echipa sau birourile noastre.",
    placeholder: "Scrie o întrebare...",
    send: "Trimite",
    disclaimer: "Răspunsurile sunt generate de AI și pot conține greșeli.",
    errorMessage:
      "Ne pare rău, asistentul nu este disponibil momentan. Încearcă din nou sau scrie-ne prin formularul de contact.",
  },
};

const en: SiteContent = {
  meta: {
    titleDefault: "WebTech — Elevate Your Vision, Ignite Tomorrow's Innovation",
    titleTemplate: "%s | WebTech",
    description:
      "WebTech is a Romanian software development company, founded in Bucharest — we build digital products for clients across fintech, retail, healthcare and logistics.",
  },
  nav: {
    company: "Company",
    services: "Services",
    portfolio: "Portfolio",
    testimonials: "Testimonials",
    contact: "Contact us",
    cta: "Let's Connect",
  },
  common: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    scroll: "Scroll",
  },
  hero: {
    title: "Elevate Your Vision, Ignite Tomorrow's Innovation.",
    subtitle: "Crafting Digital Excellence for a Future Beyond Imagination.",
  },
  about: {
    eyebrow: "Who We Are",
    heading: "Epic beginnings: our story, built with rigor and passion.",
    subheading: "A Romanian team, with clients across four continents.",
    paragraph1:
      "WebTech started in 2011 in Bucharest, when three engineers set out to build digital products to international standards, without compromising on quality.",
    paragraph2:
      "Today we're a team of 60+ people — developers, designers and IT consultants — delivering software platforms for clients in fintech, retail, healthcare and logistics, from our offices in Bucharest, London and Toronto.",
    cta: "Who We Are",
    imageAlt: "The WebTech team collaborating around a laptop",
  },
  counters: [
    { value: "400+", label: "Projects Completed" },
    { value: "15+", label: "Years of Experience" },
    { value: "98%", label: "Client Retention" },
    { value: "30+", label: "Countries" },
  ],
  itSolutions: {
    eyebrow: "IT Solutions",
    heading: "Excellence Redefined: Unleashing Tailored Solutions for Your Success Journey.",
    items: [
      {
        title: "Deliver On Time",
        description:
          "Timely precision, where promises meet performance, ensuring your project's success.",
        icon: "sparkles",
      },
      {
        title: "Security",
        description:
          "Enterprise-grade safeguards built into every layer, protecting what matters most to your business.",
        icon: "shield",
      },
      {
        title: "Flexibility",
        description: "Adaptive engagement models that flex around your roadmap, not the other way around.",
        icon: "puzzle",
        featured: true,
      },
      {
        title: "Transparent Pricing",
        description: "Clear, value-driven pricing with no hidden costs — from quote to delivery.",
        icon: "dollar",
      },
    ],
  },
  services: {
    eyebrow: "Our Services",
    heading: "Your Aspiration, Our Expertise: Tailored Services for Unmatched Excellence.",
    viewAll: "View all services",
    items: [
      {
        index: "01",
        title: "Enterprise Service",
        description:
          "Scalable systems and robust integrations for large organizations, built with a focus on security, performance and AI-driven automation.",
      },
      {
        index: "02",
        title: "Expertise Service",
        description:
          "We combine software engineering, AI and product design into a single dedicated team for your project, from the first sprint to launch.",
        tech: [
          { title: "Artificial Intelligence", image: serviceTechImages.ai },
          { title: "Front-End Development", image: serviceTechImages.frontend },
          { title: "Dedicated Developer", image: serviceTechImages.devteam },
          { title: "Mobile App Development", image: serviceTechImages.mobile },
        ],
      },
      {
        index: "03",
        title: "Process",
        description:
          "From discovery to launch we follow a transparent, sprint-based process, using AI-assisted tooling to speed up delivery without cutting corners on quality.",
      },
      {
        index: "04",
        title: "Mobile App Development",
        description:
          "Native and cross-platform apps for iOS and Android, enriched with smart, AI-powered features that elevate the user experience.",
      },
      {
        index: "05",
        title: "Web Design",
        description:
          "Modern, accessible, conversion-focused digital design, refined with AI-driven insights tailored to your audience.",
      },
      {
        index: "06",
        title: "Digital Transformation",
        description:
          "We modernize legacy systems and automate workflows with AI-powered solutions, built for organizations ready to scale faster.",
      },
      {
        index: "07",
        title: "IT Consulting",
        description:
          "Technology strategy, system architecture and an AI-adoption roadmap, shaped around your business goals.",
      },
      {
        index: "08",
        title: "Project Management",
        description:
          "A dedicated project manager, transparent reporting and agile delivery, backed by AI tooling for real-time visibility.",
      },
    ],
  },
  portfolio: {
    eyebrow: "Portfolio",
    heading: "From Challenge to Victory: Exploring Case Studies of Innovation and Excellence.",
    viewAll: "View all case studies",
    viewCaseStudy: "View Case Study",
    technologyLabel: "Technology",
    prevLabel: "Previous project",
    nextLabel: "Next project",
    items: [
      {
        slug: "dave-financial-crm",
        category: "FinTech",
        title: "Dave Financial CRM",
        description:
          "A CRM platform built for financial teams — process automation, real-time reporting and full integration with existing banking systems.",
        image: portfolioImages.fintech,
        tech: portfolioTech.fintech,
      },
      {
        slug: "nova-commerce-platform",
        category: "E-Commerce",
        title: "NovaCommerce Platform",
        description:
          "A scalable online commerce platform with AI-driven recommendations and a checkout optimized for conversion.",
        image: portfolioImages.ecommerce,
        tech: portfolioTech.ecommerce,
      },
      {
        slug: "medlink-patient-portal",
        category: "HealthTech",
        title: "MedLink Patient Portal",
        description:
          "A digital patient portal with online booking, secure medical history and integrated telemedicine.",
        image: portfolioImages.healthtech,
        tech: portfolioTech.healthtech,
      },
      {
        slug: "skyline-logistics-suite",
        category: "Logistics",
        title: "Skyline Logistics Suite",
        description:
          "A software suite for delivery route optimization and real-time fleet management, built for logistics operations at scale.",
        image: portfolioImages.logistics,
        tech: portfolioTech.logistics,
      },
    ],
  },
  testimonials: {
    eyebrow: "Testimonials",
    heading: "Voices of Trust: Client Stories, Testimonials that Illuminate Our Shared Success.",
    readAll: "Read all testimonials",
    prevLabel: "Previous testimonials",
    nextLabel: "Next testimonials",
    items: [
      {
        name: "Jacob Reyes",
        role: "CEO — IT Solution Company",
        quote:
          "WebTech understood our technical challenge immediately and delivered a solid solution, on time and on budget. Excellent communication throughout the project.",
        image: testimonialImages.jacob,
      },
      {
        name: "Amelia Chen",
        role: "COO — Northwind Retail",
        quote:
          "The WebTech team blended seamlessly with our in-house team. The results exceeded expectations, both technically and on the timeline.",
        image: testimonialImages.amelia,
      },
      {
        name: "Marcus Bell",
        role: "CTO — Bright Financial",
        quote:
          "A rare level of technical expertise. The architecture WebTech proposed cut our infrastructure costs by 30%.",
        image: testimonialImages.marcus,
      },
      {
        name: "Sofia Marin",
        role: "Founder — Lumen Health",
        quote:
          "From idea to working product in under four months. WebTech felt like a partner, not just a vendor.",
        image: testimonialImages.sofia,
      },
      {
        name: "David Kim",
        role: "VP Engineering — Skyline Logistics",
        quote:
          "The delivered code is clean, documented and easy to maintain — exactly what we needed for a platform at scale.",
        image: testimonialImages.david,
      },
      {
        name: "Priya Anand",
        role: "Director — MedLink Health",
        quote:
          "Attention to detail and compliance was essential for us, in a regulated field like healthcare.",
        image: testimonialImages.priya,
      },
    ],
  },
  contact: {
    heading: "Your Vision, Our Mission: Let's Shape Success Together.",
    form: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      send: "Send Message",
      sending: "Sending...",
      sent: "Message Sent",
      sentNote:
        "Thanks for reaching out! You'll get an automatic reply by email shortly, and our team will follow up personally within one business day.",
      error:
        "Something went wrong and your message couldn't be sent. Please try again or reach us directly at one of the offices below.",
    },
    getInTouch: "Get in Touch",
    getInTouchSubtitle: "Connect for Excellence: Your Gateway to Exceptional Solutions.",
    offices: [
      {
        title: "Headquarters",
        address: "164A Barbu Văcărescu St, 6th Floor, Bucharest, Sector 2, 020285, Romania",
      },
      {
        title: "London Office",
        address: "45 Fenchurch Street, 4th Floor, London EC3M 3JN, United Kingdom",
      },
      {
        title: "Toronto Office",
        address: "2 County Court Blvd, Suite 400, Brampton, Ontario L6W 3W8",
      },
    ],
  },
  pageIntros: {
    about: {
      eyebrow: "Company",
      title: "Epic Beginnings, Our Story",
      description: "The people, principles and track record behind WebTech.",
    },
    services: {
      eyebrow: "Services",
      title: "Tailored Services for Unmatched Excellence",
      description: "Eight disciplines, one accountable team — expand any row to see how we work.",
    },
    portfolio: {
      eyebrow: "Portfolio",
      title: "Case Studies of Innovation and Excellence",
      description: "A look at the products, platforms and outcomes we've built with our clients.",
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "Voices of Trust, Client Stories That Illuminate Our Success",
    },
    contact: {
      eyebrow: "Contact us",
      title: "Let's Shape Success Together",
      description: "Tell us about your project and we'll get back to you within one business day.",
    },
  },
  footer: {
    columns: [
      {
        title: "About us",
        links: [
          { label: "About WebTech", href: "/about" },
          { label: "Our Team", href: "/about" },
          { label: "Mission & Values", href: "/about" },
          { label: "Careers", href: "/about" },
          { label: "Blog", href: "/about" },
        ],
      },
      {
        title: "Services",
        links: [
          { label: "Software Development", href: "/services" },
          { label: "IT Consulting", href: "/services" },
          { label: "Web Design", href: "/services" },
          { label: "Digital Transformation", href: "/services" },
          { label: "Project Management", href: "/services" },
        ],
      },
      {
        title: "Solutions",
        links: [
          { label: "Industry Solutions", href: "/services" },
          { label: "Custom Solutions", href: "/services" },
          { label: "Case Studies", href: "/portfolio" },
          { label: "Client Success", href: "/testimonials" },
          { label: "Testimonials", href: "/testimonials" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "Blog", href: "/about" },
          { label: "Whitepapers", href: "/services" },
          { label: "Webinars", href: "/services" },
          { label: "FAQs", href: "/contact" },
          { label: "Knowledge Base", href: "/services" },
        ],
      },
      {
        title: "Contact us",
        links: [
          { label: "Get in Touch", href: "/contact" },
          { label: "Support", href: "/contact" },
          { label: "Sales", href: "/contact" },
          { label: "Locations", href: "/contact" },
          { label: "Contact Form", href: "/contact" },
        ],
      },
      {
        title: "Connect",
        links: [
          { label: "Newsletter", href: "/contact" },
          { label: "Social Media", href: "/contact" },
          { label: "Events", href: "/portfolio" },
          { label: "Partnership", href: "/contact" },
          { label: "Community Involvement", href: "/about" },
        ],
      },
    ],
    copyright: "Copyright © 2023-{year} WebTech | All Rights Reserved",
  },
  marquee: [
    "Software Development",
    "Artificial Intelligence",
    "Mobile Apps",
    "Web Design",
    "IT Consulting",
    "Digital Transformation",
  ],
  chat: {
    launcherLabel: "Open the WebTech assistant",
    closeLabel: "Close the assistant",
    title: "WebTech Assistant",
    subtitle: "Ask anything about the company",
    welcome:
      "Hi! I'm WebTech's virtual assistant. I can help with questions about our services, portfolio, team or offices.",
    placeholder: "Type a question...",
    send: "Send",
    disclaimer: "Answers are AI-generated and may contain mistakes.",
    errorMessage:
      "Sorry, the assistant isn't available right now. Please try again or reach us through the contact form.",
  },
};

export const translations: Record<Lang, SiteContent> = { ro, en };
