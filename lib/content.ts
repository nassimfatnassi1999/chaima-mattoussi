// Single source of content. Everything here comes from the CV (public/cv-chaima-matoussi.pdf).
// Add GitHub/demo links, screenshots or measured results only once they actually exist.

export type Lang = "fr" | "en";

export const profile = {
  name: "Chaima Matoussi",
  email: "Matoussi-chaima@hotmail.com",
  phone: "+216 54 805 157",
  phoneHref: "tel:+21654805157",
  linkedin: "https://www.linkedin.com/in/chaima-matoussi-9b604a229",
  linkedinHandle: "chaima-matoussi-9b604a229",
  cv: "/cv-chaima-matoussi.pdf",
  siteUrl: "https://portfolio-chaima-matoussi.vercel.app",
};

export type Stage = { title: string; verb: string; tools: string[] };
export type Job = {
  role: string;
  company: string;
  place?: string;
  kind: string;
  start: string;
  end: string;
  points: string[];
  stack: string[];
};
export type Project = {
  slug: string;
  title: string;
  org: string;
  period: string;
  summary: string;
  context?: string;
  approach?: string[];
  role?: string[];
  stack: string[];
  diagram?: "hybrid" | "microservices";
};

const stagesTools = {
  provision: ["Terraform", "Ansible", "CloudFormation", "Azure", "AWS", "OpenStack"],
  deliver: ["Jenkins", "GitHub Actions", "GitLab CI", "Docker", "Kubernetes"],
  secure: ["Wazuh", "SonarQube", "IAM", "Apache / Nginx"],
  observe: ["Prometheus", "Grafana", "ELK Stack", "Zabbix"],
};

const skillGroups = (t: {
  cloud: string; devops: string; sec: string; mon: string; dev: string; db: string;
  hardening: string; pipelines: string; vuln: string; dbAdmin: string;
}) => [
  { title: t.cloud, items: ["AWS", "Azure", "OpenStack", "Linux", "Windows", "Unix", "VMware", "VirtualBox"] },
  { title: t.devops, items: ["Terraform", "Ansible", "CloudFormation", "Jenkins", "GitHub Actions", "GitLab CI", "Docker", "Kubernetes"] },
  { title: t.sec, items: ["Wazuh", "SonarQube", "IAM", t.hardening, t.pipelines, t.vuln] },
  { title: t.mon, items: ["Prometheus", "Grafana", "ELK Stack", "Zabbix"] },
  { title: t.dev, items: ["Java", "C/C++", "Angular", "Spring Boot", ".NET", "Bash", "JavaScript", "PHP", "Laravel", "Python", "REST APIs"] },
  { title: t.db, items: ["MySQL", "SQL Server", t.dbAdmin] },
];

const fr = {
  meta: {
    title: "Chaima Matoussi — Ingénieure Cloud, DevOps & Cybersécurité",
    description:
      "Ingénieure informatique spécialisée en cloud hybride (Azure, OpenStack), automatisation (Terraform, Ansible, CI/CD) et cybersécurité (Wazuh, SonarQube, durcissement). Ouverte à la mobilité.",
  },
  nav: { about: "Profil", experience: "Parcours", projects: "Projets", skills: "Compétences", education: "Formation", contact: "Contact" },
  ui: {
    skip: "Aller au contenu",
    themeLight: "Passer en thème clair",
    themeDark: "Passer en thème sombre",
    switchLang: "English version",
    switchLangShort: "EN",
    menu: "Menu",
    close: "Fermer",
    showDetails: "Voir le détail",
    hideDetails: "Masquer le détail",
    openCase: "Lire l'étude de cas",
    closeCase: "Refermer l'étude de cas",
    context: "Contexte",
    approach: "Ce qui a été mis en place",
    role: "Sa contribution",
    stack: "Technologies",
    pipelineLabel: "Ce que fait Chaima, étape par étape",
    pipelineHint: "Survolez ou sélectionnez une étape pour voir les outils.",
  },
  hero: {
    title: "Ingénieure Cloud, DevOps & Cybersécurité",
    intro:
      "Je conçois des infrastructures cloud hybrides, j'automatise leur déploiement et je les sécurise — d'Azure à OpenStack, de Terraform au SIEM.",
    location: "Ariana, Tunisie — ouverte à la mobilité",
    cta: "Télécharger le CV",
    explore: "Voir les projets",
    facts: [
      { k: "5 expériences et projets", v: "en ingénierie cloud, sécurité et logiciel (2023–2025)" },
      { k: "Double cursus", v: "CY Tech (France) et ESPRIT (Tunisie)" },
      { k: "Trilingue", v: "français, anglais (TOEIC B2), arabe" },
    ],
  },
  stages: [
    { title: "Provisionner", verb: "Infrastructure as Code sur cloud public, privé et hybride", tools: stagesTools.provision },
    { title: "Livrer", verb: "Pipelines CI/CD et conteneurs orchestrés", tools: stagesTools.deliver },
    { title: "Sécuriser", verb: "SIEM, qualité du code, IAM et durcissement", tools: stagesTools.secure },
    { title: "Observer", verb: "Supervision et observabilité de la production", tools: stagesTools.observe },
  ] as Stage[],
  about: {
    title: "Profil",
    lead:
      "Ingénieure informatique spécialisée en cloud, DevOps et cybersécurité, avec une expérience dans la mise en œuvre de solutions d'infrastructure, l'automatisation des déploiements et la sécurisation des environnements IT.",
    story:
      "Mon parcours a commencé loin des serveurs : technicienne en automatisme chez LEONI, puis responsable de production pendant deux ans. J'y ai appris la rigueur des systèmes qui ne doivent pas s'arrêter. Je l'applique aujourd'hui aux infrastructures cloud.",
    goal:
      "Je recherche un poste où contribuer à des projets d'infrastructure, de transformation cloud et de fiabilisation des systèmes.",
    strengthsTitle: "Points forts",
    strengths: [
      { title: "Cloud hybride", text: "Azure relié à l'on-premise et à OpenStack : réseau, IAM, segmentation." },
      { title: "Infrastructure as Code", text: "Terraform et Ansible pour des environnements reproductibles." },
      { title: "DevSecOps", text: "SonarQube dans les pipelines, SIEM Wazuh, durcissement Apache / Nginx." },
      { title: "Observabilité", text: "Prometheus, Grafana et ELK pour garder la production visible." },
    ],
    soft: ["Esprit d'analyse", "Autonomie", "Travail en équipe", "Adaptabilité", "Rigueur"],
  },
  experience: {
    title: "Parcours",
    intro: "Cinq expériences et projets d'ingénierie entre la Tunisie et la France, de la plus récente à la plus ancienne.",
    jobs: [
      {
        role: "Ingénieure Cloud / DevOps",
        company: "IT Consulting",
        place: "Paris",
        kind: "Stage",
        start: "07/2025",
        end: "12/2025",
        points: [
          "Conception et déploiement d'une infrastructure cloud hybride Azure / on-premise",
          "Automatisation de l'infrastructure avec Terraform et Ansible (IaC)",
          "Mise en place d'une plateforme SIEM (Wazuh) pour la supervision et la sécurité",
          "Déploiement et gestion de ressources Azure (VM, réseau, IAM)",
          "Pipelines CI/CD avec Jenkins et GitHub Actions",
          "Intégration de SonarQube dans les pipelines pour la qualité et la sécurité du code",
          "Monitoring et observabilité des environnements de production",
          "Contribution à la sécurité, la disponibilité et la fiabilité des systèmes cloud",
        ],
        stack: ["Azure", "Terraform", "Ansible", "Wazuh", "Jenkins", "GitHub Actions", "SonarQube"],
      },
      {
        role: "Ingénieure Cybersécurité",
        company: "VAS",
        place: "Cergy",
        kind: "Mission",
        start: "10/2024",
        end: "02/2025",
        points: [
          "Sécurisation des infrastructures web et renforcement de la sécurité des serveurs",
          "Protection contre les attaques DDoS, injection SQL, XSS et XXE",
          "Durcissement Apache / Nginx",
          "Analyse de vulnérabilités et mise en place de bonnes pratiques de sécurité",
        ],
        stack: ["Apache", "Nginx", "Linux"],
      },
      {
        role: "Ingénieure Logiciel",
        company: "SSS Innovation",
        kind: "Stage",
        start: "07/2024",
        end: "09/2024",
        points: [
          "Développement d'une application web de gestion d'incidents",
          "Backend PHP et frontend Angular",
          "Gestion de bases de données SQL et d'APIs REST",
          "Travail en environnement Agile (Scrum) et gestion de versions Git",
        ],
        stack: ["PHP", "Angular", "SQL", "REST", "Git"],
      },
      {
        role: "Ingénieure Cloud",
        company: "ESPRIT",
        kind: "Projet",
        start: "10/2023",
        end: "04/2024",
        points: [
          "Conception d'une infrastructure cloud hybride et sécurisée (Azure / OpenStack)",
          "Bonnes pratiques d'architecture cloud : IAM, réseau, segmentation",
          "Déploiement de microservices avec Docker et Kubernetes",
          "Automatisation avec Terraform et Ansible",
          "Pipelines CI/CD (Jenkins, GitHub Actions)",
          "Monitoring et observabilité (Prometheus, Grafana)",
          "Développement full-stack (Spring Boot / Angular / MySQL)",
        ],
        stack: ["Azure", "OpenStack", "Kubernetes", "Docker", "Terraform", "Prometheus"],
      },
      {
        role: "Ingénieure applicative",
        company: "Tunisia Software Technologie",
        kind: "Stage",
        start: "07/2023",
        end: "08/2023",
        points: [
          "Développement d'une application web de gestion des incidents et objets",
          "Conception du modèle relationnel et de la base de données",
          "Technologies : VB.NET, SQL Server, HTML, CSS, JavaScript, PowerDesigner",
        ],
        stack: ["VB.NET", "SQL Server", "JavaScript"],
      },
    ] as Job[],
    earlierTitle: "Avant l'ingénierie informatique",
    earlier: [
      { role: "Responsable de production", company: "SICAM", period: "07/2020 – 09/2022" },
      { role: "Assistante de direction", company: "Société Chaud Électrique Froid", period: "09/2019 – 01/2020" },
      { role: "Technicienne supérieure automaticienne (stage)", company: "LEONI Wiring Systems", period: "02/2017 – 06/2017" },
    ],
  },
  projects: {
    title: "Projets",
    intro: "Les réalisations décrites dans le CV, présentées par problème traité. Le code de ces projets appartient aux structures d'accueil.",
    items: [
      {
        slug: "hybrid-azure",
        title: "Infrastructure cloud hybride Azure / on-premise",
        org: "IT Consulting, Paris",
        period: "2025",
        summary: "Une infrastructure hybride automatisée, supervisée par un SIEM et livrée par des pipelines contrôlés.",
        context:
          "Faire cohabiter des ressources on-premise et Azure tout en garantissant la sécurité, la disponibilité et la fiabilité des systèmes en production.",
        approach: [
          "Ressources Azure (VM, réseau, IAM) décrites en Terraform et configurées avec Ansible",
          "Plateforme SIEM Wazuh pour la supervision et la détection",
          "Pipelines Jenkins et GitHub Actions avec analyse SonarQube intégrée",
          "Monitoring et observabilité des environnements de production",
        ],
        role: [
          "Conception et déploiement de l'architecture hybride",
          "Écriture de l'Infrastructure as Code",
          "Mise en place du SIEM et des contrôles qualité / sécurité dans la CI/CD",
        ],
        stack: ["Azure", "Terraform", "Ansible", "Wazuh", "Jenkins", "GitHub Actions", "SonarQube"],
        diagram: "hybrid",
      },
      {
        slug: "esprit-microservices",
        title: "Cloud hybride sécurisé et microservices",
        org: "ESPRIT",
        period: "2023 – 2024",
        summary: "Une plateforme Azure / OpenStack qui héberge une application full-stack découpée en microservices.",
        context:
          "Concevoir une infrastructure cloud hybride sécurisée selon les bonnes pratiques d'architecture (IAM, réseau, segmentation), et y faire tourner une application réelle.",
        approach: [
          "Segmentation réseau et IAM sur Azure et OpenStack",
          "Microservices conteneurisés avec Docker, orchestrés par Kubernetes",
          "Provisionnement Terraform et configuration Ansible",
          "CI/CD Jenkins et GitHub Actions, supervision Prometheus et Grafana",
        ],
        role: [
          "Architecture cloud et automatisation de bout en bout",
          "Développement full-stack Spring Boot / Angular / MySQL",
        ],
        stack: ["Azure", "OpenStack", "Docker", "Kubernetes", "Terraform", "Ansible", "Prometheus", "Grafana", "Spring Boot", "Angular", "MySQL"],
        diagram: "microservices",
      },
      {
        slug: "web-hardening",
        title: "Durcissement d'infrastructures web",
        org: "VAS, Cergy",
        period: "2024 – 2025",
        summary: "Serveurs Apache / Nginx renforcés contre DDoS, injection SQL, XSS et XXE, après analyse de vulnérabilités.",
        stack: ["Apache", "Nginx", "Linux"],
      },
      {
        slug: "incident-app",
        title: "Application de gestion d'incidents",
        org: "SSS Innovation",
        period: "2024",
        summary: "Application web avec backend PHP, frontend Angular, base SQL et APIs REST, menée en Scrum.",
        stack: ["PHP", "Angular", "SQL", "REST"],
      },
      {
        slug: "objects-app",
        title: "Gestion des incidents et objets",
        org: "Tunisia Software Technologie",
        period: "2023",
        summary: "Application web et modèle relationnel conçus sous PowerDesigner, en VB.NET et SQL Server.",
        stack: ["VB.NET", "SQL Server", "PowerDesigner"],
      },
    ] as Project[],
  },
  skills: {
    title: "Compétences",
    intro: "Regroupées comme dans le CV. Pas de jauges : les projets ci-dessus montrent comment elles sont utilisées.",
    groups: skillGroups({
      cloud: "Cloud & infrastructure", devops: "DevOps & automatisation", sec: "Cybersécurité & DevSecOps",
      mon: "Monitoring & observabilité", dev: "Développement & API", db: "Bases de données",
      hardening: "Durcissement Linux", pipelines: "Sécurisation CI/CD", vuln: "Analyse de vulnérabilités", dbAdmin: "Administration de BDD",
    }),
  },
  education: {
    title: "Formation",
    items: [
      { degree: "Ingénierie informatique — spécialisation cybersécurité", school: "CY Tech, grande école d'ingénieurs", place: "France", period: "sept. 2024 – avr. 2025", note: "Échange académique" },
      { degree: "Ingénierie informatique — Architecture IT & Cloud Computing", school: "ESPRIT, École supérieure privée d'ingénierie et de technologies", place: "Tunisie", period: "sept. 2022 – juin 2024" },
      { degree: "Licence en informatique industrielle — Systèmes embarqués & automatisme", school: "ISSAT, Institut supérieur des sciences appliquées et de technologie", place: "Tunisie", period: "sept. 2014 – juin 2017" },
    ],
    languagesTitle: "Langues",
    languages: [
      { name: "Français" },
      { name: "Anglais", level: "TOEIC B2" as string | undefined },
      { name: "Arabe" },
    ],
  },
  contact: {
    title: "Travaillons ensemble",
    intro: "Un poste cloud, DevOps ou sécurité à pourvoir ? Écrivez-moi, ou téléchargez mon CV.",
    labels: { email: "E-mail", phone: "Téléphone", linkedin: "LinkedIn", location: "Localisation" },
    location: "Ariana, Tunisie — mobile",
    form: {
      name: "Votre nom",
      company: "Entreprise (facultatif)",
      message: "Votre message",
      submit: "Écrire l'e-mail",
      note: "Le bouton ouvre votre messagerie avec le message prérempli.",
      subject: "Prise de contact via votre portfolio",
      required: "Indiquez votre nom et un message.",
    },
  },
  footer: "Contenu issu du CV de Chaima Matoussi.",
};

type Dict = typeof fr;

const en: Dict = {
  meta: {
    title: "Chaima Matoussi — Cloud, DevOps & Security Engineer",
    description:
      "Computer engineer specialising in hybrid cloud (Azure, OpenStack), automation (Terraform, Ansible, CI/CD) and cybersecurity (Wazuh, SonarQube, hardening). Open to relocation.",
  },
  nav: { about: "Profile", experience: "Experience", projects: "Projects", skills: "Skills", education: "Education", contact: "Contact" },
  ui: {
    skip: "Skip to content",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    switchLang: "Version française",
    switchLangShort: "FR",
    menu: "Menu",
    close: "Close",
    showDetails: "Show details",
    hideDetails: "Hide details",
    openCase: "Read the case study",
    closeCase: "Close the case study",
    context: "Context",
    approach: "What was built",
    role: "Her contribution",
    stack: "Technologies",
    pipelineLabel: "What Chaima does, step by step",
    pipelineHint: "Hover or select a step to see the tools.",
  },
  hero: {
    title: "Cloud, DevOps & Security Engineer",
    intro:
      "I design hybrid cloud infrastructure, automate how it ships and secure it — from Azure to OpenStack, from Terraform to the SIEM.",
    location: "Ariana, Tunisia — open to relocation",
    cta: "Download CV",
    explore: "See the projects",
    facts: [
      { k: "5 roles and projects", v: "in cloud, security and software engineering (2023–2025)" },
      { k: "Dual degree track", v: "CY Tech (France) and ESPRIT (Tunisia)" },
      { k: "Trilingual", v: "French, English (TOEIC B2), Arabic" },
    ],
  },
  stages: [
    { title: "Provision", verb: "Infrastructure as Code on public, private and hybrid cloud", tools: stagesTools.provision },
    { title: "Deliver", verb: "CI/CD pipelines and orchestrated containers", tools: stagesTools.deliver },
    { title: "Secure", verb: "SIEM, code quality, IAM and hardening", tools: stagesTools.secure },
    { title: "Observe", verb: "Monitoring and observability in production", tools: stagesTools.observe },
  ],
  about: {
    title: "Profile",
    lead:
      "Computer engineer specialising in cloud, DevOps and cybersecurity, with hands-on experience building infrastructure, automating deployments and securing IT environments.",
    story:
      "My path started far from servers: automation technician at LEONI, then production manager for two years. That is where I learned the discipline of systems that must not stop. I now apply it to cloud infrastructure.",
    goal:
      "I am looking for a role where I can contribute to infrastructure, cloud transformation and reliability projects.",
    strengthsTitle: "Strengths",
    strengths: [
      { title: "Hybrid cloud", text: "Azure connected to on-premise and OpenStack: networking, IAM, segmentation." },
      { title: "Infrastructure as Code", text: "Terraform and Ansible for reproducible environments." },
      { title: "DevSecOps", text: "SonarQube in pipelines, Wazuh SIEM, Apache / Nginx hardening." },
      { title: "Observability", text: "Prometheus, Grafana and ELK to keep production visible." },
    ],
    soft: ["Analytical thinking", "Autonomy", "Teamwork", "Adaptability", "Rigour"],
  },
  experience: {
    title: "Experience",
    intro: "Five engineering roles and projects across Tunisia and France, most recent first.",
    jobs: [
      {
        role: "Cloud / DevOps Engineer",
        company: "IT Consulting",
        place: "Paris",
        kind: "Internship",
        start: "07/2025",
        end: "12/2025",
        points: [
          "Designed and deployed a hybrid Azure / on-premise cloud infrastructure",
          "Automated the infrastructure with Terraform and Ansible (IaC)",
          "Set up a SIEM platform (Wazuh) for monitoring and security",
          "Deployed and managed Azure resources (VMs, networking, IAM)",
          "Built CI/CD pipelines with Jenkins and GitHub Actions",
          "Integrated SonarQube into the pipelines for code quality and security",
          "Set up monitoring and observability for production environments",
          "Contributed to the security, availability and reliability of cloud systems",
        ],
        stack: ["Azure", "Terraform", "Ansible", "Wazuh", "Jenkins", "GitHub Actions", "SonarQube"],
      },
      {
        role: "Cybersecurity Engineer",
        company: "VAS",
        place: "Cergy",
        kind: "Assignment",
        start: "10/2024",
        end: "02/2025",
        points: [
          "Secured web infrastructure and strengthened server security",
          "Protection against DDoS, SQL injection, XSS and XXE attacks",
          "Apache / Nginx hardening",
          "Vulnerability analysis and rollout of security best practices",
        ],
        stack: ["Apache", "Nginx", "Linux"],
      },
      {
        role: "Software Engineer",
        company: "SSS Innovation",
        kind: "Internship",
        start: "07/2024",
        end: "09/2024",
        points: [
          "Developed an incident management web application",
          "PHP backend and Angular frontend",
          "SQL databases and REST APIs",
          "Agile (Scrum) team with Git version control",
        ],
        stack: ["PHP", "Angular", "SQL", "REST", "Git"],
      },
      {
        role: "Cloud Engineer",
        company: "ESPRIT",
        kind: "Project",
        start: "10/2023",
        end: "04/2024",
        points: [
          "Designed a secure hybrid cloud infrastructure (Azure / OpenStack)",
          "Applied cloud architecture best practices: IAM, networking, segmentation",
          "Deployed microservices with Docker and Kubernetes",
          "Automated with Terraform and Ansible",
          "CI/CD pipelines (Jenkins, GitHub Actions)",
          "Monitoring and observability (Prometheus, Grafana)",
          "Full-stack development (Spring Boot / Angular / MySQL)",
        ],
        stack: ["Azure", "OpenStack", "Kubernetes", "Docker", "Terraform", "Prometheus"],
      },
      {
        role: "Application Engineer",
        company: "Tunisia Software Technologie",
        kind: "Internship",
        start: "07/2023",
        end: "08/2023",
        points: [
          "Developed a web application to manage incidents and assets",
          "Designed the relational model and database",
          "Technologies: VB.NET, SQL Server, HTML, CSS, JavaScript, PowerDesigner",
        ],
        stack: ["VB.NET", "SQL Server", "JavaScript"],
      },
    ],
    earlierTitle: "Before software engineering",
    earlier: [
      { role: "Production Manager", company: "SICAM", period: "07/2020 – 09/2022" },
      { role: "Executive Assistant", company: "Société Chaud Électrique Froid", period: "09/2019 – 01/2020" },
      { role: "Automation Technician (internship)", company: "LEONI Wiring Systems", period: "02/2017 – 06/2017" },
    ],
  },
  projects: {
    title: "Projects",
    intro: "The work described in the CV, framed by the problem it solved. The source code belongs to the host organisations.",
    items: [
      {
        slug: "hybrid-azure",
        title: "Hybrid Azure / on-premise cloud infrastructure",
        org: "IT Consulting, Paris",
        period: "2025",
        summary: "An automated hybrid infrastructure, watched by a SIEM and shipped through gated pipelines.",
        context:
          "Run on-premise and Azure resources side by side while keeping production systems secure, available and reliable.",
        approach: [
          "Azure resources (VMs, networking, IAM) described in Terraform and configured with Ansible",
          "Wazuh SIEM platform for monitoring and detection",
          "Jenkins and GitHub Actions pipelines with built-in SonarQube analysis",
          "Monitoring and observability of production environments",
        ],
        role: [
          "Designed and deployed the hybrid architecture",
          "Wrote the Infrastructure as Code",
          "Set up the SIEM and the quality / security gates in CI/CD",
        ],
        stack: ["Azure", "Terraform", "Ansible", "Wazuh", "Jenkins", "GitHub Actions", "SonarQube"],
        diagram: "hybrid",
      },
      {
        slug: "esprit-microservices",
        title: "Secure hybrid cloud and microservices",
        org: "ESPRIT",
        period: "2023 – 2024",
        summary: "An Azure / OpenStack platform hosting a full-stack application split into microservices.",
        context:
          "Design a secure hybrid cloud following architecture best practices (IAM, networking, segmentation), and run a real application on it.",
        approach: [
          "Network segmentation and IAM on Azure and OpenStack",
          "Containerised microservices with Docker, orchestrated by Kubernetes",
          "Terraform provisioning and Ansible configuration",
          "Jenkins and GitHub Actions CI/CD, Prometheus and Grafana monitoring",
        ],
        role: [
          "End-to-end cloud architecture and automation",
          "Full-stack development with Spring Boot / Angular / MySQL",
        ],
        stack: ["Azure", "OpenStack", "Docker", "Kubernetes", "Terraform", "Ansible", "Prometheus", "Grafana", "Spring Boot", "Angular", "MySQL"],
        diagram: "microservices",
      },
      {
        slug: "web-hardening",
        title: "Web infrastructure hardening",
        org: "VAS, Cergy",
        period: "2024 – 2025",
        summary: "Apache / Nginx servers hardened against DDoS, SQL injection, XSS and XXE, following a vulnerability analysis.",
        stack: ["Apache", "Nginx", "Linux"],
      },
      {
        slug: "incident-app",
        title: "Incident management application",
        org: "SSS Innovation",
        period: "2024",
        summary: "Web application with a PHP backend, Angular frontend, SQL database and REST APIs, built in Scrum.",
        stack: ["PHP", "Angular", "SQL", "REST"],
      },
      {
        slug: "objects-app",
        title: "Incident and asset management",
        org: "Tunisia Software Technologie",
        period: "2023",
        summary: "Web application and relational model designed in PowerDesigner, built with VB.NET and SQL Server.",
        stack: ["VB.NET", "SQL Server", "PowerDesigner"],
      },
    ],
  },
  skills: {
    title: "Skills",
    intro: "Grouped as in the CV. No gauges: the projects above show how each one is used.",
    groups: skillGroups({
      cloud: "Cloud & infrastructure", devops: "DevOps & automation", sec: "Cybersecurity & DevSecOps",
      mon: "Monitoring & observability", dev: "Development & APIs", db: "Databases",
      hardening: "Linux hardening", pipelines: "CI/CD security", vuln: "Vulnerability analysis", dbAdmin: "Database administration",
    }),
  },
  education: {
    title: "Education",
    items: [
      { degree: "Computer engineering — cybersecurity track", school: "CY Tech, French engineering grande école", place: "France", period: "Sep 2024 – Apr 2025", note: "Academic exchange" },
      { degree: "Computer engineering — IT Architecture & Cloud Computing", school: "ESPRIT, private engineering and technology school", place: "Tunisia", period: "Sep 2022 – Jun 2024" },
      { degree: "Bachelor in industrial computing — embedded systems & automation", school: "ISSAT, Higher Institute of Applied Sciences and Technology", place: "Tunisia", period: "Sep 2014 – Jun 2017" },
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "French" },
      { name: "English", level: "TOEIC B2" },
      { name: "Arabic" },
    ],
  },
  contact: {
    title: "Let's work together",
    intro: "Hiring for a cloud, DevOps or security role? Write to me, or download my CV.",
    labels: { email: "Email", phone: "Phone", linkedin: "LinkedIn", location: "Location" },
    location: "Ariana, Tunisia — open to relocation",
    form: {
      name: "Your name",
      company: "Company (optional)",
      message: "Your message",
      submit: "Write the email",
      note: "The button opens your mail app with the message filled in.",
      subject: "Getting in touch via your portfolio",
      required: "Add your name and a message.",
    },
  },
  footer: "Content taken from Chaima Matoussi's CV.",
};

export const dict: Record<Lang, Dict> = { fr, en };
export type { Dict };
