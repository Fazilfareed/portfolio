export type ProjectCategory =
  | 'All'
  | 'AI & Agents'
  | 'Full-Stack'
  | 'Mobile'
  | 'Systems & Networking'
  | 'IoT & Hardware';

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  description: string;
  highlights: string[];
  tech: string[];
  featured?: boolean;
  github?: string;
  liveUrl?: string;
  role?: string;
}

export const PROFILE = {
  name: 'Mohomad Fazil',
  shortName: 'Fazil',
  initials: 'MF',
  headline: 'Computer Science Undergraduate, AI/ML Researcher & Full-Stack Engineer',
  heroSummary:
    'Building intelligent systems at the intersection of hybrid ML/DL security, autonomous AI agents, and production-grade web & mobile software.',
  bio: [
    "I'm a final-year Computer Science (Hons) undergraduate at the University of Jaffna with a 3.78/4.0 CGPA and a strong foundation in machine learning, algorithms, networking, and full-stack software engineering.",
    'My work spans from researching Particle Swarm Optimization-enhanced hybrid ML/DL intrusion detection for resource-constrained IoT networks to shipping framework-free durable AI agent runtimes, multi-protocol caching infrastructure, and production web & mobile applications.',
    'Beyond code, I mentor undergraduate students as a Python Practical Assistant, compete in algorithmic contests like IEEE Xtreme and UOJ Coders, and lead campus tech & community initiatives.',
  ],
  location: 'No. 8B, Rathwaththa Mawatha, Badulla, Sri Lanka',
  shortLocation: 'Badulla / Jaffna, Sri Lanka',
  university: 'University of Jaffna',
  cgpa: '3.78 / 4.0',
  credits: '73 Credits',
  email: 'fazilfrd9@gmail.com',
  phone: '+94 72 975 5982',
  phoneHref: 'tel:+94729755982',
  github: 'https://github.com/Fazilfareed',
  linkedin: 'https://linkedin.com/in/mohomad-fazil',
  cvUrl: '/Mohomad_Fazil_CV.pdf',
  availability: 'Open to Internships, Research & SWE Roles',
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Sinhala', level: 'Native' },
    { name: 'Tamil', level: 'Fluent' },
  ],
  metrics: [
    { value: '3.78', suffix: '/4.0', label: 'BSc (Hons) CGPA' },
    { value: '16+', suffix: '', label: 'Projects Engineered' },
    { value: '1st', suffix: ' Runner-Up', label: 'UOJ Coders v4.0' },
    { value: '2×', suffix: '', label: 'Python Practical Assistant' },
  ],
};

export const FOCUS_AREAS = [
  {
    title: 'IoT Security Research',
    detail: 'PSO-enhanced Random Forest, CNN & LSTM hybrid IDS for edge networks.',
  },
  {
    title: 'AI Agents & MCP',
    detail: 'Durable agent runtimes, custom MCP servers, RAG pipelines & voice AI.',
  },
  {
    title: 'Full-Stack & Mobile',
    detail: 'TypeScript, React, Next.js, Node.js, React Native & Flutter apps.',
  },
];

export const RESEARCH = {
  status: 'Ongoing Undergraduate Research · 2025 – Present',
  title:
    'Particle Swarm Optimization Enhanced Hybrid ML & DL Technique for Intrusion Detection in IoT',
  institution: 'Department of Computer Science, University of Jaffna',
  abstract:
    'Designing a lightweight, high-accuracy hybrid Intrusion Detection System (IDS) tailored for resource-constrained IoT environments. By combining traditional machine learning (Random Forest) with deep learning architectures (CNN, LSTM) and tuning feature selection & hyperparameters via Particle Swarm Optimization (PSO), the system captures both spatial and temporal attack signatures while minimizing false positives.',
  tags: [
    'Machine Learning',
    'Deep Learning',
    'Random Forest',
    'CNN',
    'LSTM',
    'Particle Swarm Optimization',
    'IoT Security',
  ],
  pipeline: [
    {
      step: '01',
      title: 'IoT Network Telemetry',
      detail: 'High-dimensional packet & flow streams from constrained IoT edge nodes.',
    },
    {
      step: '02',
      title: 'PSO Optimization',
      detail: 'Swarm-based feature selection & hyperparameter tuning to trim compute overhead.',
    },
    {
      step: '03',
      title: 'Hybrid RF + CNN + LSTM',
      detail: 'Spatial pattern extraction (CNN), temporal sequence learning (LSTM) & ensemble voting (RF).',
    },
    {
      step: '04',
      title: 'Threat Classification',
      detail: 'Low-latency multi-class intrusion detection with reduced false alarm rates.',
    },
  ],
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Agents',
  'Full-Stack',
  'Mobile',
  'Systems & Networking',
  'IoT & Hardware',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pso-ids-iot',
    title: 'PSO-Enhanced Hybrid IDS for IoT Networks',
    year: '2025 – Present',
    category: 'AI & Agents',
    featured: true,
    role: 'Undergraduate Researcher',
    summary:
      'Hybrid ML/DL Intrusion Detection System combining Random Forest, CNN, and LSTM optimized via Particle Swarm Optimization for IoT security.',
    description:
      'Undergraduate research project addressing cyber threats in resource-constrained IoT networks. Integrates swarm-intelligence feature optimization (PSO) with complementary classical ML and deep sequence models to maximize detection accuracy while keeping inference lean.',
    highlights: [
      'Swarm-based feature & hyperparameter optimization using PSO',
      'Hybrid architecture uniting Random Forest, CNN, and LSTM layers',
      'Evaluated for resource-constrained IoT network traffic classification',
    ],
    tech: ['Python', 'Random Forest', 'CNN', 'LSTM', 'PSO', 'Scikit-learn'],
  },
  {
    id: 'adversarial-agent-runtime',
    title: 'Adversarial Agent Runtime (Framework-Free)',
    year: '2026',
    category: 'AI & Agents',
    featured: true,
    role: 'Systems & AI Engineer',
    summary:
      'Durable, chaos-proof LLM agent runtime built purely in Python stdlib to survive kill -9 crashes, enforce idempotency, and bound context budgets.',
    description:
      'Hand-rolled agent runtime engineered from scratch without external agent frameworks to operate reliably against unreliable or adversarial mock LLM servers.',
    highlights: [
      'Append-only SQLite event_log for transactional durability & process recovery (agent resume)',
      'Exactly-once side effects enforced via UNIQUE(idempotency_key) constraints',
      'Hard 8,000-token context budget ceiling with intelligent head-and-tail compaction across 40+ turns',
    ],
    tech: ['Python', 'SQLite', 'urllib', 'pytest', 'mypy', 'ruff'],
  },
  {
    id: 'mmuoj-portal',
    title: 'Muslim Majlis UOJ — Official Digital Portal',
    year: '2026',
    category: 'Full-Stack',
    featured: true,
    role: 'Lead Full-Stack Developer',
    summary:
      'Official web portal & administrative platform for Muslim Majlis at the University of Jaffna supporting welfare, archives, events, and alumni.',
    description:
      'Production-ready Next.js and PostgreSQL digital hub for the University of Jaffna Muslim Majlis, streamlining student welfare workflows, publication archives, event management, and alumni networking with Dockerized deployment.',
    highlights: [
      'Full-stack Next.js 16 + React 19 architecture backed by Prisma & PostgreSQL',
      'Authentication with NextAuth v5, media management via Cloudinary & transactional email',
      'Containerized zero-config Docker Compose deployment & database seeding',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'NextAuth', 'Docker'],
    github: 'https://github.com/Fazilfareed/MMUOJ.git',
  },
  {
    id: 'pkg-cache',
    title: 'Unified Package Caching System (pkg-cache)',
    year: '2026',
    category: 'Systems & Networking',
    featured: true,
    role: 'Systems & Network Engineer',
    summary:
      'Automated multi-protocol local caching server for APT, NPM, and PyPI that drastically cuts lab bandwidth and speeds up package installs.',
    description:
      'Production infrastructure script and cross-platform client installer suite (Linux & Windows) unifying apt-cacher-ng, Verdaccio, and Devpi in Docker with automated garbage collection and safe client rollback.',
    highlights: [
      'Multi-protocol proxy caching for APT (3142), NPM (4873), and PyPI (3141)',
      'Automated Garbage Collector capping disk usage with configurable TTL policies',
      'One-script server provisioning plus Linux/Windows client installers with backup & rollback',
    ],
    tech: ['Bash', 'Docker', 'Python', 'PowerShell', 'Linux', 'Verdaccio', 'Devpi'],
    github: 'https://github.com/Fazilfareed/Bandwidth-Optimization-Through-Data-Caching.git',
  },
  {
    id: 'kakeibo-app',
    title: 'Kakeibo — Mindful Spend Tracking App',
    year: '2026',
    category: 'Mobile',
    featured: true,
    role: 'Mobile & Product Developer',
    summary:
      'Cross-platform Flutter personal finance & mindful budgeting mobile application with signed Android APK releases and dedicated product site.',
    description:
      'Inspired by the Japanese Kakeibo budgeting philosophy, this Flutter application helps users track spending mindfully, manage savings goals, and ship offline-ready Android builds alongside an interactive user guide and download portal.',
    highlights: [
      'Built in Flutter & Dart with custom design system and promo site',
      'Signed release APKs compiled for arm64-v8a and armeabi-v7a with SHA-256 verification',
      'Includes standalone HTML/PDF user documentation and landing page',
    ],
    tech: ['Flutter', 'Dart', 'Android', 'HTML/CSS'],
    github: 'https://github.com/Fazilfareed/kakeibo.git',
  },
  {
    id: 'paysync',
    title: 'PaySync — Installment Finance Platform & Admin Portal',
    year: '2025',
    category: 'Full-Stack',
    featured: true,
    role: 'Full-Stack Developer (AlgoWizards)',
    summary:
      'End-to-end installment finance system with microservice backend, React/Shadcn admin portal, and React Native client app for loan approvals.',
    description:
      'Developed for a finance company to manage installment-based purchases, loan approvals, payment synchronization, and client tracking across mobile and web admin dashboards.',
    highlights: [
      'Microservice-oriented Node.js/Express + MongoDB backend architecture',
      'Modern TypeScript + Shadcn/UI admin portal for payment sync & approvals',
      'Cross-platform React Native companion experience',
    ],
    tech: ['MERN Stack', 'React Native', 'TypeScript', 'Shadcn/UI', 'Microservices'],
    github: 'https://github.com/Fazilfareed/backend-PaySync-MicroService-Finance.git',
  },
  {
    id: 'voice-ai-automation',
    title: 'AI Voice Scheduling & Outbound Lead Agent',
    year: '2026',
    category: 'AI & Agents',
    featured: true,
    role: 'AI Automation Engineer',
    summary:
      'End-to-end voice AI system integrating Vapi, n8n, and Twilio to call new leads, check Google Calendar availability, and automate follow-ups.',
    description:
      'Combines real-time conversational voice agents with event-driven n8n workflows: triggers instant outbound calls via Vapi & Twilio on webhook lead intake, checks calendar slots, creates bookings, logs to Google Sheets, and sends Gmail confirmations.',
    highlights: [
      'Natural-language intent extraction & real-time Google Calendar availability checks',
      'Webhook-triggered outbound calling with automatic status polling via n8n & Twilio',
      'Post-call automation logging bookings to Google Sheets and dispatching Gmail confirmations',
    ],
    tech: ['n8n', 'Vapi', 'Twilio', 'Google Calendar API', 'Webhooks', 'React'],
    github:
      'https://github.com/Fazilfareed/Voice-Agent-That-Calls-Every-New-Lead--n8n-Vapi-.git',
  },
  {
    id: 'multiple-pdf-chat',
    title: 'Multiple PDF Chat (Local RAG Assistant)',
    year: '2026',
    category: 'AI & Agents',
    role: 'ML Engineer',
    summary:
      'Containerized Streamlit & LangChain RAG application for conversational Q&A across multiple PDFs using HuggingFace embeddings and FAISS.',
    description:
      'Ingests multiple PDF documents, chunks and embeds text locally with HuggingFace all-MiniLM-L6-v2 into an in-memory FAISS vector index, and answers conversational queries via google/flan-t5-base.',
    highlights: [
      'Multi-PDF ingestion, recursive chunking, and FAISS similarity retrieval',
      'Open-source HuggingFace embeddings & LLM pipeline without proprietary lock-in',
      'Dockerized with compose configuration for reproducible deployment',
    ],
    tech: ['Python', 'LangChain', 'Streamlit', 'FAISS', 'HuggingFace', 'Docker'],
    github: 'https://github.com/Fazilfareed/MULTIPLE-PDF-CHAT.git',
  },
  {
    id: 'custom-mcp',
    title: 'Extensible Custom MCP Server',
    year: '2026',
    category: 'AI & Agents',
    role: 'Backend & Tooling Engineer',
    summary:
      'Modular Model Context Protocol (MCP) server built from scratch in Python with clean separation between protocol transport and tool handlers.',
    description:
      'Designed around clean architecture principles so new system, database, or API tools can be registered cleanly without coupling protocol details to any specific LLM host.',
    highlights: [
      'Decoupled MCP transport & protocol layer from modular tool definitions',
      'Centralized environment-driven configuration via python-dotenv',
      'Ready-to-register system tools and host MCP configuration template',
    ],
    tech: ['Python', 'MCP', 'Clean Architecture'],
  },
  {
    id: 'faloans',
    title: 'FaLoans — Personal Loan Management System',
    year: '2026',
    category: 'Full-Stack',
    role: 'Full-Stack Architect',
    summary:
      'Sri Lanka-tailored loan & repayment ledger built in TypeScript with Zustand, Recharts analytics, JWT auth, PDFKit statements, and Twilio SMS.',
    description:
      'Monorepo full-stack platform designed for single-lender tracking in LKR with +94 phone and Sri Lankan NIC validation, automated cron reminders, interactive Recharts dashboards, and printable PDF loan schedules.',
    highlights: [
      'Shared TypeScript workspace for LKR formatting, +94 & Sri Lankan NIC validation',
      'Express + MongoDB API secured with JWT refresh tokens, Helmet & rate limiting',
      'Automated node-cron reminders, Twilio SMS alerts & PDFKit statement generation',
    ],
    tech: ['React', 'TypeScript', 'Zustand', 'Recharts', 'Node.js', 'MongoDB', 'Twilio'],
  },
  {
    id: 'breezz-digime',
    title: 'Breezz / DigiMe — Digital Profile & Wallet Platform',
    year: '2026',
    category: 'Full-Stack',
    role: 'Frontend & Product Engineer',
    summary:
      'Streamlined digital profile sharing app featuring QR code sharing, analytics tracking, AI bio generation, and Apple/Google Wallet passes.',
    description:
      'Modern profile builder allowing professionals to create rich digital identity cards, share via dynamic QR codes or custom URLs, monitor scan/view analytics, and export wallet passes.',
    highlights: [
      'Built with React 18, TypeScript, Radix UI, React Query & Supabase',
      'QR code generation, profile analytics (PostHog), and Zod-validated forms',
      'Gemini AI bio generator architecture & Apple/Google Wallet pass integration',
    ],
    tech: ['React', 'TypeScript', 'Supabase', 'Radix UI', 'Tailwind CSS', 'Vitest'],
  },
  {
    id: 'dental-clinic',
    title: 'Dental Clinic Portal + Telegram Booking Bot',
    year: '2026',
    category: 'Full-Stack',
    role: 'Frontend Developer',
    summary:
      'Responsive clinic web app with real-time Asia/Colombo open/closed clinic status and direct appointment booking via Telegram bot.',
    description:
      'Modern single-page dental clinic platform featuring services, testimonials, FAQs, live Sri Lanka timezone schedule awareness, and integrated Telegram booking automation.',
    highlights: [
      'Live Open/Closed clinic status computed in Asia/Colombo timezone',
      'Seamless Telegram bot appointment booking workflow',
      'Smooth Framer Motion transitions and responsive mobile UX',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Telegram Bot'],
    github:
      'https://github.com/Fazilfareed/Dental_clinic_connected_to_Hermes_telegram_bot.git',
  },
  {
    id: 'business-blaster',
    title: 'Business Blaster (RSR Marketing Platform)',
    year: '2025',
    category: 'Full-Stack',
    role: 'Full-Stack Developer',
    summary:
      'Deployed agency web platform and Express/MongoDB backend with automated email workflows via Nodemailer & Resend.',
    description:
      'Production web application deployed on Vercel alongside an Express & Mongoose backend handling client inquiries and transactional email notifications.',
    highlights: [
      'React + TypeScript + Framer Motion frontend deployed on Vercel',
      'Express + MongoDB backend with Nodemailer and Resend integration',
      'Form validation powered by Yup and international phone input support',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Resend'],
    github: 'https://github.com/Fazilfareed/BusinessBlaster.git',
  },
  {
    id: 'dcs-ims',
    title: 'DCS Inventory Management System',
    year: '2024',
    category: 'Full-Stack',
    role: 'Full-Stack Developer',
    summary:
      'Departmental inventory portal for the Dept. of Computer Science featuring warranty alerts, visual summaries, and FPDF reporting.',
    description:
      'Built for managing lab equipment, office assets, and furniture across department sections with dynamic search, warranty expiration alerts (< 6 months), pie-chart analytics, and PDF report exports.',
    highlights: [
      'Section-wise cost & quantity dashboard with non-working item tracking',
      'Automated 6-month warranty expiry alerts and Form A / Form B workflows',
      'PDF report generation using FPDF backed by relational MySQL schema',
    ],
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'FPDF'],
    github: 'https://github.com/Fazilfareed/InventoryManagementSystem-DCS.git',
  },
  {
    id: 'iot-cookie-detection',
    title: 'IoT Defected Cookie Detection System',
    year: '2024',
    category: 'IoT & Hardware',
    role: 'Edge AI Developer',
    summary:
      'Edge-computing AI quality control system detecting defective cookies on a manufacturing line inside containerized Ubuntu WSL.',
    description:
      'Designed an automated visual inspection pipeline running machine learning inference at the edge to identify manufacturing defects in real time.',
    highlights: [
      'Containerized ML inference workflow using Docker on Ubuntu (WSL)',
      'Edge-first design minimizing cloud latency on production lines',
    ],
    tech: ['Python', 'Machine Learning', 'Edge Computing', 'Docker', 'Ubuntu WSL'],
  },
  {
    id: 'ccaf-mock',
    title: 'CCAF Mock Exam Simulator',
    year: '2026',
    category: 'Systems & Networking',
    role: 'Frontend Developer',
    summary:
      'Zero-dependency browser-based timed exam simulator with 145 deduplicated questions weighted across 5 certification domains.',
    description:
      'Self-contained single-file web application supporting configurable question counts, multi-select grading, scaled 1000-point domain scoring, and instant rationale review.',
    highlights: [
      '145-question deduplicated JSON bank parsed from certification study guides',
      'Weighted domain scoring (D1–D5) with countdown timer and auto-submit',
    ],
    tech: ['HTML5', 'CSS3', 'Vanilla JS', 'JSON'],
  },
  {
    id: 'todo-mobile',
    title: 'To-Do Cross-Platform Mobile App',
    year: '2024',
    category: 'Mobile',
    role: 'Mobile Developer',
    summary:
      'Clean React Native task management mobile application with persistent local state and responsive gestures.',
    description:
      'Cross-platform productivity app built with React Native for daily task organization and completion tracking.',
    highlights: ['Cross-platform Android/iOS UI in React Native'],
    tech: ['React Native', 'JavaScript'],
    github: 'https://github.com/Fazilfareed/ToDoAppTest.git',
  },
  {
    id: 'bluetooth-rc-car',
    title: 'Bluetooth Controlled RC Car (Design Phase)',
    year: '2023',
    category: 'IoT & Hardware',
    role: 'Embedded Systems Designer',
    summary:
      'Arduino-based wireless remote navigation architecture prototyped and simulated in TinkerCAD with Bluetooth telemetry.',
    description:
      'Designed the circuit topology, motor driver interfacing, and Bluetooth serial control protocol for remote-navigated robotics.',
    highlights: [
      'Full circuit simulation and serial command prototyping in TinkerCAD',
      'Arduino microcontroller + Bluetooth module wireless architecture',
    ],
    tech: ['Arduino', 'Bluetooth Module', 'TinkerCAD', 'C++'],
  },
  {
    id: 'tic-tac-toe-java',
    title: 'Tic Tac Toe Desktop Application',
    year: '2023',
    category: 'Systems & Networking',
    role: 'Java Developer',
    summary:
      'Object-oriented Java desktop game engineered in Eclipse IDE with clean GUI state management.',
    description:
      'Desktop game application built to apply core Object-Oriented Programming patterns, event-driven GUI handling, and win-state evaluation in Java.',
    highlights: ['Packaged runnable JAR with modular OOP game engine in Eclipse IDE'],
    tech: ['Java', 'OOP', 'Swing/GUI', 'Eclipse IDE'],
    github: 'https://github.com/Fazilfareed/Tic-Tac-Toe.git',
  },
];

export const EXPERIENCE = [
  {
    role: 'Practical Assistant — Python Essentials for Problem Solvers',
    organization: 'Department of Computer Science, University of Jaffna',
    period: 'Feb 2026 – May 2026',
    badge: '2nd Appointment',
    description:
      'Re-appointed to mentor undergraduate cohorts during lab sessions, guiding algorithmic thinking, debugging practices, and Python problem-solving workflows.',
  },
  {
    role: 'Practical Assistant — Python Essentials for Problem Solvers',
    organization: 'Department of Computer Science, University of Jaffna',
    period: 'Feb 2025 – Apr 2025',
    badge: '1st Appointment',
    description:
      'Assisted faculty in conducting foundational Python programming practicals, reviewing student solutions, and helping learners build clean coding habits.',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Science (Hons) in Computer Science',
    institution: 'University of Jaffna',
    period: 'Jun 2022 – Present',
    highlights: 'CGPA: 3.78 / 4.0 · 73 Credits Completed',
    details:
      'Focus on Machine Learning, Algorithms, Computer Networks, Operating Systems, Software Engineering, and IoT Security Research.',
  },
  {
    degree: 'G.C.E. Advanced Level — Mathematics Stream',
    institution: 'Badulla Central College',
    period: '2020',
    highlights: 'Results: 1A, 2C · Z-score: 1.0644',
    details: 'Combined Mathematics, Physics, and Chemistry.',
  },
];

export const VOLUNTEERING = [
  {
    role: 'Team Lead — Decoration Team',
    organization: 'DCS Got Talent, University of Jaffna',
    period: '2025',
  },
  {
    role: 'Event Volunteer',
    organization: 'University Career Fair 2025',
    period: '2025',
  },
  {
    role: 'Member — Membership Development Committee',
    organization: 'IEEE Student Branch, University of Jaffna',
    period: 'Feb 2023 – Feb 2024',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'First Runner-Up — UOJ Coders v4.0',
    category: 'Competitive Programming',
    year: '2025',
    highlight: true,
  },
  {
    title: 'Champions (Team) — Inter-Faculty Carrom Tournament',
    category: 'University Sports',
    year: '2023',
    highlight: true,
  },
  {
    title: 'Participant — IEEE Xtreme 17.0 & IEEE Xtreme 19.0',
    category: '24-Hour Global Programming Competition',
    year: '2023, 2025',
  },
  {
    title: 'Participant — YarlITHub Coding Competition',
    category: 'Algorithmic Contest',
    year: '2024',
  },
  {
    title: 'Participant — Yarl Insight 2.0 (Summer School on MERN Stack)',
    category: 'Intensive Workshop',
    year: '2025',
  },
  {
    title: 'Participant — Sri Lanka Student Workshop in Computer Science',
    category: 'Academic Symposium',
    year: '2023, 2025',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'AI/ML for Beginners',
    issuer: 'SLIIT',
    year: '2026',
  },
  {
    title: 'Ethical Hacking',
    issuer: 'Hacking.lk',
    year: '2026',
  },
  {
    title: 'IT Essentials',
    issuer: 'Cisco Networking Academy',
    year: '2025',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Programming Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'PHP', 'Dart', 'Bash'],
  },
  {
    title: 'AI, ML & Agentic Systems',
    items: [
      'Scikit-learn',
      'CNN & LSTM',
      'Random Forest',
      'PSO Optimization',
      'LangChain & FAISS',
      'Model Context Protocol (MCP)',
      'Vapi & n8n',
    ],
  },
  {
    title: 'Frameworks & Mobile',
    items: [
      'MERN Stack',
      'React & Next.js',
      'Node.js & Express',
      'React Native',
      'Flutter',
      'Tailwind CSS',
      'Streamlit',
    ],
  },
  {
    title: 'Databases & Infrastructure',
    items: ['MongoDB', 'MySQL', 'PostgreSQL (Prisma)', 'Supabase', 'SQLite', 'Docker'],
  },
  {
    title: 'Tools, Testing & Simulators',
    items: [
      'Git & GitHub',
      'VS Code',
      'Eclipse IDE',
      'Postman',
      'Selenium',
      'WordPress',
      'TinkerCAD',
      'Cisco Packet Tracer',
    ],
  },
  {
    title: 'OS & Core Competencies',
    items: [
      'Ubuntu (WSL)',
      'Kali Linux',
      'Problem Solving',
      'Critical Thinking',
      'Leadership',
      'Academic Mentoring',
      'Project Management',
    ],
  },
];

export const REFEREES = [
  {
    name: 'Dr. K. Thabotharan',
    role: 'Senior Lecturer, Dept. of Computer Science',
    institution: 'Faculty of Science, University of Jaffna',
    email: 'thabo@univ.jfn.ac.lk',
    phone: '0773151587',
  },
  {
    name: 'Dr. (Ms.) J. Samantha Tharani',
    role: 'Senior Lecturer, Dept. of Computer Science',
    institution: 'Faculty of Science, University of Jaffna',
    email: 'samantha@univ.jfn.ac.lk',
    phone: '0763692831',
  },
];
