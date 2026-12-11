export interface ProjectVisual {
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
}

export interface ProjectLinkEntry {
  slug: string;
  code: string;
  name: string;
  priority: number;
  featured: boolean;
  category: string;
  domainTags: string[];
  year: string;
  status: 'Completed' | 'Published' | 'In Progress' | 'Hackathon Qualifier';
  summary: string;
  image: ProjectVisual | null;
  github: string | null;
  demo: string | null;
  publication: string | null;
  documentation: string | null;
}

export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  status: 'In Progress' | 'Completed';
  focus: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface AchievementEntry {
  id: string;
  title: string;
  category: 'Publication' | 'Paper Acceptance' | 'Hackathon' | 'Security Practice';
  status: 'Published' | 'Accepted' | 'Completed' | 'Ongoing' | 'Round 2' | 'Finalist (Top 25)';
  date?: string;
  summary: string;
  link: string | null;
  linkLabel: string | null;
  relatedProjectSlug: string | null;
}

export const siteConfig = {
  name: 'Aniket Gaikwad',
  shortMark: 'AG',
  role: 'Final-Year B.Tech IT Engineering Student',
  headline: 'AI/ML Research, NLP, Backend Systems & Cybersecurity Engineering',
  location: 'Mumbai, India',
  email: 'aniketgaikwad2305@gmail.com',
  formspreeEndpoint: import.meta.env.PUBLIC_FORMSPREE_ENDPOINT || null,
  siteTitle: 'Aniket Gaikwad — Engineering Portfolio',
  siteDescription:
    'Engineering portfolio of Aniket Gaikwad: AI/ML research, explainable NLP, applied cryptography, backend systems, and security infrastructure.',

  social: {
    github: 'https://github.com/Anii230',
    linkedin: 'https://www.linkedin.com/in/aniket-gaikwad-47ani05',
  },

  resume: null as string | null, // Add actual PDF path (e.g. '/Aniket_Gaikwad_Resume.pdf') when supplied

  navigation: [
    { index: '01', label: 'Overview', href: '/' },
    { index: '02', label: 'Projects', href: '/projects' },
    { index: '03', label: 'About', href: '/about' },
    { index: '04', label: 'Experience', href: '/experience' },
    { index: '05', label: 'Contact', href: '/contact' },
  ] satisfies NavItem[],

  projects: [
    {
      slug: 'phishprint',
      code: 'PRJ-01',
      name: 'PhishPrint',
      priority: 1,
      featured: true,
      category: 'AI/ML & Cybersecurity',
      domainTags: ['AI/ML & NLP', 'Cybersecurity'],
      year: '2026',
      status: 'Completed',
      summary:
        'Two-stage explainable detection and generator attribution of LLM-generated Business Email Compromise (BEC) emails fusing stylometric, TF-IDF, and Sentence-BERT representations with XGBoost and SHAP.',
      image: null,
      github: 'https://github.com/Anii230/phishprint',
      demo: 'https://huggingface.co/spaces/ani2305/phishprint',
      publication: null,
      documentation: null,
    },
    {
      slug: 'inkryptor',
      code: 'PRJ-02',
      name: 'Inkryptor',
      priority: 2,
      featured: true,
      category: 'Cryptography & Steganography',
      domainTags: ['Cybersecurity', 'Python Systems'],
      year: '2026',
      status: 'Completed',
      summary:
        'Python CLI and Gradio web demonstration separating PBKDF2-HMAC-SHA256 + Fernet authenticated encryption from custom RGB-LSB PNG steganography with structural and cryptographic verification.',
      image: {
        src: '/images/projects/inkryptor-cover-sample.webp',
        alt: 'Lossless sample cover image used by Inkryptor to test RGB-LSB payload embedding',
        width: 1000,
        height: 518,
        label: 'Verified cover asset',
      },
      github: 'https://github.com/Anii230/Inkryptor',
      demo: 'https://huggingface.co/spaces/ani2305/inkryptor',
      publication: null,
      documentation: null,
    },
    {
      slug: 'malware-detection',
      code: 'PRJ-03',
      name: 'Malware Detection Research',
      priority: 3,
      featured: true,
      category: 'ML & Cybersecurity Research',
      domainTags: ['AI/ML & NLP', 'Cybersecurity'],
      year: '2026',
      status: 'Published',
      summary:
        'IEEE Xplore research framework combining a PyTorch benign-trained autoencoder reconstruction error signal with a stacked Random Forest, LightGBM, and DNN ensemble evaluated on CIC-MalMem-2022.',
      image: {
        src: '/images/projects/malware-comparison-metrics.webp',
        alt: 'Verified comparison chart for autoencoder-augmented base models and the stacked malware meta-classifier',
        width: 1280,
        height: 760,
        label: 'Verified evaluation chart',
      },
      github: 'https://github.com/Anii230/Malware-Research',
      demo: null,
      publication: 'https://ieeexplore.ieee.org/document/11663974',
      documentation: null,
    },
    {
      slug: 'nexus',
      code: 'PRJ-04',
      name: 'Nexus',
      priority: 4,
      featured: true,
      category: 'Backend Engineering',
      domainTags: ['Backend Engineering', 'AI/ML & NLP'],
      year: '2026',
      status: 'Completed',
      summary:
        'FastAPI and Next.js news-intelligence system combining RSS ingestion, local spaCy NER and VADER sentiment enrichment, deterministic 18-category classification, and bounded Groq LLM briefing synthesis.',
      image: {
        src: '/images/projects/nexus-architecture-diagram.webp',
        alt: 'Nexus system architecture diagram showing the Next.js frontend, FastAPI routers, LangGraph pipeline, and SQLite persistence',
        width: 1200,
        height: 1321,
        label: 'Repository architecture',
      },
      github: 'https://github.com/Anii230/Nexusv2',
      demo: null,
      publication: null,
      documentation: null,
    },
    {
      slug: 'adobe-hackathon',
      code: 'PRJ-05',
      name: 'Adobe India Hackathon',
      priority: 5,
      featured: false,
      category: 'Full-stack Engineering',
      domainTags: ['Full-stack Engineering', 'AI/ML & NLP'],
      year: '2025',
      status: 'Hackathon Qualifier',
      summary:
        'Round 2 qualifying document-intelligence application pairing PyMuPDF PDF extraction, Sentence-Transformers + ChromaDB retrieval, Gemini insights/podcast synthesis, and Azure TTS audio generation.',
      image: null,
      github: 'https://github.com/Harshil7426/Adobe_Finale',
      demo: null,
      publication: null,
      documentation: null,
    },
    {
      slug: 'waf-homelab',
      code: 'PRJ-06',
      name: 'WAF Homelab',
      priority: 6,
      featured: false,
      category: 'Cybersecurity & Infrastructure',
      domainTags: ['Cybersecurity', 'Infrastructure'],
      year: '2026',
      status: 'In Progress',
      summary:
        'Documented KVM/QEMU virtualization and Docker infrastructure lab on CachyOS and Ubuntu Server 26.04 LTS, actively building toward OWASP Juice Shop, Nginx/ModSecurity WAF, and Wazuh telemetry.',
      image: null,
      github: 'https://github.com/Anii230/waf-homelab',
      demo: null,
      publication: null,
      documentation: null,
    },
    {
      slug: 'llm-hallucination-detection',
      code: 'PRJ-07',
      name: 'LLM Hallucination Detection',
      priority: 7,
      featured: false,
      category: 'Explainable AI & NLP',
      domainTags: ['AI/ML & NLP'],
      year: '2026',
      status: 'In Progress',
      summary:
        'In-progress research notebook combining token-level uncertainty, hidden-state drift, and NLI signals with tree ensembles and SHAP, evaluated on TruthfulQA with Mistral-7B.',
      image: null,
      github:
        'https://github.com/Harshil7426/Explainability-Guided-Hallucination-Detection-in-LLMs',
      demo: null,
      publication: null,
      documentation: null,
    },
  ] satisfies ProjectLinkEntry[],

  education: [
    {
      degree: 'B.Tech in Information Technology',
      institution: 'NMIMS Mukesh Patel School of Technology Management & Engineering (MPSTME)',
      period: '2024 – 2027',
      status: 'In Progress',
      focus: 'Machine Learning, Natural Language Processing, Cryptography, System Architecture, Network Security',
    },
    {
      degree: 'Diploma in Information Technology',
      institution: 'Information Technology Engineering Program',
      period: '2021 – 2024',
      status: 'Completed',
      focus: 'Foundational Programming, Data Structures, Operating Systems, Databases, Networking',
    },
  ] satisfies EducationEntry[],

  technicalSkills: [
    {
      id: 'programming',
      title: 'Programming Languages',
      description: 'Primary languages used across ML experimentation, backend services, and frontend tooling.',
      items: ['Python', 'Java', 'JavaScript / TypeScript', 'SQL'],
    },
    {
      id: 'ai-ml',
      title: 'AI / ML & Natural Language Processing',
      description: 'Representation learning, tree ensembles, explainability, and hybrid NLP pipelines.',
      items: ['PyTorch', 'Scikit-learn', 'XGBoost', 'LightGBM', 'SHAP', 'Sentence Transformers', 'spaCy & NLTK'],
    },
    {
      id: 'backend',
      title: 'Backend & Persistence',
      description: 'API design, async service boundaries, relational persistence, and ingestion pipelines.',
      items: ['FastAPI', 'Django', 'REST APIs', 'SQLite', 'SQLAlchemy'],
    },
    {
      id: 'frontend',
      title: 'Frontend & Web Architecture',
      description: 'Component-driven interfaces, static-first publishing, and interactive data presentation.',
      items: ['React', 'Astro', 'TypeScript', 'HTML', 'CSS', 'Vite', 'Tailwind CSS'],
    },
    {
      id: 'security-infra',
      title: 'Infrastructure & Cybersecurity',
      description: 'Virtualization, containerization, network analysis, and offensive/defensive security tooling.',
      items: ['Linux', 'Docker', 'KVM / QEMU', 'Nmap', 'Burp Suite', 'Wireshark', 'Hashcat', 'Gobuster'],
    },
  ] satisfies SkillCategory[],

  achievements: [
    {
      id: 'ieee-malware',
      title: 'IEEE Xplore Publication — Malware Detection',
      category: 'Publication',
      status: 'Published',
      date: '31 August 2026',
      summary:
        'Co-authored "An Autoencoder-Enhanced Hybrid Ensemble Framework for Malware Detection" (Harshil Amin, Aniket Gaikwad, Harshil Shah, Raminder Kaur Nagra), published on IEEE Xplore.',
      link: 'https://ieeexplore.ieee.org/document/11663974',
      linkLabel: 'Read Research Paper',
      relatedProjectSlug: 'malware-detection',
    },
    {
      id: 'iccc-2026',
      title: 'ICCC-2026 Conference Paper Acceptance',
      category: 'Paper Acceptance',
      status: 'Accepted',
      date: '2026',
      summary:
        'Research paper accepted at ICCC-2026. Proceeding details and final publisher link will be added once indexed.',
      link: null,
      linkLabel: null,
      relatedProjectSlug: null,
    },
    {
      id: 'adobe-round-2',
      title: 'Adobe India Hackathon — Round 2 Qualifier',
      category: 'Hackathon',
      status: 'Completed',
      date: 'August 2025',
      summary:
        'Qualified past Round 2 as part of Team Byte Me, integrating FastAPI document indexing, Gemini synthesis, Azure TTS audio generation, and a React/Vite dual-panel PDF interface.',
      link: 'https://github.com/Harshil7426/Adobe_Finale',
      linkLabel: 'View Source',
      relatedProjectSlug: 'adobe-hackathon',
    },
    {
      id: 'amd-slingshot-round-2',
      title: 'AMD Slingshot Hackathon — Round 2',
      category: 'Hackathon',
      status: 'Round 2',
      summary:
        'Advanced to Round 2 of the AMD Slingshot Hackathon. The public repository is linked below.',
      link: 'https://github.com/Harshil7426/AMD-Slingshot',
      linkLabel: 'View Repository',
      relatedProjectSlug: null,
    },
    {
      id: 'mochatrade-yc-finalist',
      title: 'Mochatrade YC P-26 Mumbai Hackathon — Finalist (Top 25)',
      category: 'Hackathon',
      status: 'Finalist (Top 25)',
      summary:
        'Reached the final round of the Mochatrade YC P-26 Mumbai Hackathon, competing among the top 25 teams. The public repository is linked below.',
      link: 'https://github.com/Anii230/Mochatrade-YC-P26-Mumbai-Hack',
      linkLabel: 'View Repository',
      relatedProjectSlug: null,
    },
    {
      id: 'et-nexus-2026',
      title: 'Avataar.ai × Economic Times Hackathon 2026',
      category: 'Hackathon',
      status: 'Completed',
      date: 'March 2026',
      summary:
        'Built NEXUS (News Exploration & Understanding System) for Track 8, combining RSS ingestion, local spaCy/VADER NLP enrichment, and LangGraph-orchestrated Groq briefings.',
      link: 'https://github.com/Anii230/Nexusv2',
      linkLabel: 'View Source',
      relatedProjectSlug: 'nexus',
    },
    {
      id: 'tryhackme',
      title: 'TryHackMe Practical Security Labs',
      category: 'Security Practice',
      status: 'Ongoing',
      date: 'Ongoing',
      summary:
        'Hands-on defensive and offensive lab exercises covering network reconnaissance, web exploitation, and Linux privilege escalation. Verified rank and room counts pending profile link update.',
      link: null,
      linkLabel: null,
      relatedProjectSlug: null,
    },
  ] satisfies AchievementEntry[],

  currentlyWorkingOn: [
    {
      label: 'LLM Hallucination Detection — In Progress',
      detail: 'Consolidating an exploratory notebook that combines token uncertainty, hidden-state drift, and NLI signals on TruthfulQA; labels and evaluation remain provisional.',
      href: '/projects/llm-hallucination-detection',
    },
    {
      label: 'WAF Homelab — Phase 3',
      detail: 'Deploying OWASP Juice Shop inside the Ubuntu Server 26.04 LTS Docker host before capturing baseline attack traffic and configuring Nginx + ModSecurity CRS.',
      href: '/projects/waf-homelab',
    },
    {
      label: 'Final-Year B.Tech IT Studies',
      detail: 'Completing undergraduate coursework at NMIMS MPSTME while consolidating reproducible research repositories and documentation.',
      href: '/about',
    },
    {
      label: 'ICCC-2026 Camera-Ready & Research Cleanup',
      detail: 'Preparing accepted conference materials and organizing public PhishPrint research artifacts alongside the live Hugging Face demonstration.',
      href: '/projects/phishprint',
    },
  ],
};

export function getSortedProjects(): ProjectLinkEntry[] {
  return [...siteConfig.projects].sort((a, b) => a.priority - b.priority);
}

export function getFeaturedProjects(): ProjectLinkEntry[] {
  return getSortedProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): ProjectLinkEntry | undefined {
  return siteConfig.projects.find((p) => p.slug === slug);
}
