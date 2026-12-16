export const cvData = {
  profile: {
    name: "Alexandre Dupont",
    title: "Développeur Full-Stack & Designer d'Interfaces",
    tagline: "Conception d'expériences web élégantes, performantes et centrées sur l'utilisateur.",
    about: "Passionné par l'alliance entre esthétique éditoriale et rigueur technique. J'accompagne les entreprises et créateurs dans la conception d'applications web sur mesure.",
    location: "Paris, France",
    email: "alexandre.dupont@example.com",
    phone: "+33 6 12 34 56 78",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    stats: [
      { label: "Années d'expérience", value: "05+" },
      { label: "Projets livrés", value: "24" },
      { label: "Technologies maîtrisées", value: "12" }
    ]
  },
  experiences: [
    {
      id: "exp-1",
      period: "2023 — Présent",
      role: "Lead Développeur Frontend",
      company: "Studio Design & Co",
      location: "Paris",
      description: "Supervision de l'architecture frontend des projets clients. Mise en place de design systems et optimisation de la performance.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Next.js"]
    },
    {
      id: "exp-2",
      period: "2021 — 2023",
      role: "Développeur Full-Stack",
      company: "Agence Média Numérique",
      location: "Lyon",
      description: "Développement d'applications web sur mesure et d'outils internes pour des clients internationaux.",
      technologies: ["React", "Node.js", "Express", "PostgreSQL"]
    },
    {
      id: "exp-3",
      period: "2019 — 2021",
      role: "Développeur Web Junior",
      company: "Start-up Innovation",
      location: "Paris",
      description: "Intégration d'interfaces utilisateur interactives et participation à la conception d'APIs REST.",
      technologies: ["JavaScript", "Vue.js", "Sass", "REST API"]
    }
  ],
  education: [
    {
      id: "edu-1",
      period: "2017 — 2019",
      degree: "Master en Ingénierie du Web",
      school: "École Supérieure d'Informatique",
      location: "Paris"
    },
    {
      id: "edu-2",
      period: "2014 — 2017",
      degree: "Licence Informatique",
      school: "Université Paris-Saclay",
      location: "Orsay"
    }
  ],
  skills: [
    { category: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "HTML/CSS", "Redux"] },
    { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "GraphQL", "REST APIs", "Prisma"] },
    { category: "Outillage & DevOps", items: ["Git", "Docker", "Vite", "Jest", "CI/CD", "Vercel"] },
    { category: "Pratiques & Soft Skills", items: ["Design Systems", "Accessibilité Web", "Agile / Scrum", "Code Review"] }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Plateforme Éditoriale Art & Culture",
      category: "Web App",
      year: "2024",
      description: "Application web d'actualités culturelles avec gestion de contenu sur mesure et animations fluides.",
      technologies: ["React", "Next.js", "Tailwind CSS"],
      link: "https://example.com",
      github: "https://github.com"
    },
    {
      id: "proj-2",
      title: "Système de Gestion de Projets",
      category: "SaaS",
      year: "2023",
      description: "Tableau de bord interactif pour le suivi d'équipes et la planification de ressources.",
      technologies: ["React", "Node.js", "PostgreSQL"],
      link: "https://example.com",
      github: "https://github.com"
    },
    {
      id: "proj-3",
      title: "Portfolio d'Architecte",
      category: "Site Vitrine",
      year: "2023",
      description: "Site à haute valeur esthétique mettant en valeur des projets d'architecture urbaine.",
      technologies: ["React", "TypeScript", "Framer Motion"],
      link: "https://example.com",
      github: "https://github.com"
    }
  ]
};