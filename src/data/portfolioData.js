export const developer = {
  name: 'Shaharukh Khan',
  title: 'Software Developer',
  tagline: [
    'Building scalable backend systems.',
    'Creating modern frontend interfaces.',
    'Turning ideas into real solutions.',
  ],
  email: 'rkshah7966@gmail.com',
  phone: '8755509200',
  whatsapp: '8954505259',
  photo: '/profile.jpg',
}

export const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'freelancing', label: 'Freelancing' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'hire-me', label: 'Hire Me' },
  { id: 'contact', label: 'Contact' },
]

export const skills = [
  {
    name: 'ReactJS',
    category: 'Frontend',
    wiki: 'https://en.wikipedia.org/wiki/React_(software)',
  },
  { name: 'JavaScript', category: 'Frontend', wiki: 'https://en.wikipedia.org/wiki/JavaScript' },
  { name: 'TypeScript', category: 'Frontend', wiki: 'https://en.wikipedia.org/wiki/TypeScript' },
  { name: 'HTML', category: 'Frontend', wiki: 'https://en.wikipedia.org/wiki/HTML' },
  { name: 'CSS', category: 'Frontend', wiki: 'https://en.wikipedia.org/wiki/CSS' },
  { name: 'Tailwind CSS', category: 'Frontend', wiki: 'https://en.wikipedia.org/wiki/Tailwind_CSS' },
  {
    name: 'CodeMirror',
    category: 'Frontend',
    wiki: 'https://en.wikipedia.org/wiki/CodeMirror',
  },
  { name: 'PWA', category: 'Frontend', wiki: 'https://en.wikipedia.org/wiki/Progressive_web_app' },
  {
    name: 'Node.js',
    category: 'Backend',
    wiki: 'https://en.wikipedia.org/wiki/Node.js',
  },
  {
    name: 'Java',
    category: 'Backend',
    wiki: 'https://en.wikipedia.org/wiki/Java_(programming_language)',
  },
  {
    name: 'Spring',
    category: 'Backend',
    wiki: 'https://en.wikipedia.org/wiki/Spring_Framework',
  },
  {
    name: 'REST APIs',
    category: 'Backend',
    wiki: 'https://en.wikipedia.org/wiki/REST',
  },
  { name: 'MySQL', category: 'Database', wiki: 'https://en.wikipedia.org/wiki/MySQL' },
  {
    name: 'PostgreSQL',
    category: 'Database',
    wiki: 'https://en.wikipedia.org/wiki/PostgreSQL',
  },
  { name: 'C', category: 'Programming & Core', wiki: 'https://en.wikipedia.org/wiki/C_(programming_language)' },
  { name: 'C++', category: 'Programming & Core', wiki: 'https://en.wikipedia.org/wiki/C%2B%2B' },
  { name: 'Kotlin', category: 'Programming & Core', wiki: 'https://en.wikipedia.org/wiki/Kotlin_(programming_language)' },
  { name: 'Python', category: 'Programming & Core', wiki: 'https://en.wikipedia.org/wiki/Python_(programming_language)' },
  {
    name: 'Capacitor',
    category: 'Programming & Core',
    wiki: 'https://en.wikipedia.org/wiki/Capacitor_(software)',
  },
  {
    name: 'Game Logic',
    category: 'Programming & Core',
    wiki: 'https://en.wikipedia.org/wiki/Game_programming',
  },
]

export const experience = [
  {
    company: 'Infotixs',
    role: 'Software Development Intern',
    duration: 'October 1, 2023 - October 31, 2023',
    responsibilities: [
      'Supported Java-based feature development for internal web modules.',
      'Implemented bug fixes and improved form validation for better reliability.',
      'Collaborated with mentors on code reviews and backend integration tasks.',
    ],
  },
  {
    company: 'Course Hero',
    role: 'Certified Tutor',
    duration: 'February 2, 2022 - February 2, 2023',
    responsibilities: [
      'Provided structured technical guidance in programming and software fundamentals.',
      'Created concise solution walkthroughs that improved learner completion rates.',
      'Maintained high-quality response standards across multiple student requests.',
    ],
  },
  {
    company: 'Freelance',
    role: 'Full Stack Developer',
    duration: '2023 - Present',
    responsibilities: [
      'Built modern React interfaces backed by efficient Java and Python services.',
      'Delivered custom client dashboards, automation utilities, and integrations.',
      'Focused on scalable architecture, performance optimization, and clean UX.',
    ],
  },
]

export const projects = [
  {
    title: 'Quanta-LeetCode',
    description:
      'Personal LeetCode workspace with a 2,000+ problem catalogue, a Monaco-powered multi-language Code Lab, saved solutions, study notes, and a progress dashboard backed by an Express API and MySQL.',
    stack: ['JavaScript', 'Node.js', 'Express', 'MySQL', 'Monaco Editor'],
    live: 'https://quanta-leetcode.vercel.app',
    github: 'https://github.com/Rkshah123/Quanta-LeetCode',
    category: 'Web App',
    icon: 'code',
    accent: 'emerald',
  },
  {
    title: 'Velocity-Download-Manager',
    description:
      'Native Windows download manager built with WPF and .NET 10, with asynchronous HTTP transfers, pause/resume, retry, segmented downloads, queue concurrency, scheduling, and browser integration.',
    stack: ['C#', '.NET 10', 'WPF', 'Windows'],
    live: null,
    github: 'https://github.com/Rkshah123/Velocity-Download-Manager',
    category: 'Desktop App',
    icon: 'download',
    accent: 'sky',
  },
  {
    title: 'VenumRush-Game',
    description:
      'Original 3D snake arena survival game built with Godot 4.7 and GDScript, featuring procedural biomes, personality-driven AI rivals, boss fights, power orbs, and switchable 2D/3D camera modes.',
    stack: ['Godot 4.7', 'GDScript', '3D', 'Game Logic'],
    live: null,
    github: 'https://github.com/Rkshah123/VenumRush-Game',
    category: 'Game',
    icon: 'game',
    accent: 'lime',
  },
  {
    title: 'Snake-Game-3D',
    description:
      'Java 17 and JavaFX arcade snake game with six AI-controlled rivals, six unlockable skins, golden-fruit speed boosts, a Top-5 leaderboard, and persistent high scores.',
    stack: ['Java 17', 'JavaFX', 'Maven', 'Game Logic'],
    live: null,
    github: 'https://github.com/Rkshah123/Snake-Game',
    category: 'Game',
    icon: 'game',
    accent: 'amber',
  },
  {
    title: 'Quillix-Notepad',
    description:
      'Local-first notes and code editor for web, Windows, and Android with topic organization, CodeMirror syntax highlighting, version history, DOCX import, PDF/HTML export, and offline PWA support.',
    stack: ['JavaScript', 'CodeMirror', 'Electron', 'Capacitor', 'PWA'],
    live: 'https://quillix-notepad.vercel.app',
    github: 'https://github.com/Rkshah123/Quillix-Notepad',
    category: 'Productivity',
    icon: 'editor',
    accent: 'orange',
  },
  {
    title: 'Movira',
    description:
      'Offline-first media player for Windows and Android with a shared TypeScript service core, playlist and queue management, subtitle support, resume positions, and zero telemetry or watch history.',
    stack: ['TypeScript', 'Electron', 'React Native', 'Kotlin'],
    live: null,
    github: 'https://github.com/Rkshah123/Movira',
    category: 'Desktop + Mobile',
    icon: 'play',
    accent: 'rose',
  },
  {
    title: 'Programming-Calculator',
    description:
      'Programmer calculator and developer toolkit with 17 offline panels for base conversion, bitwise math, hashing, JSON, timestamps, SQL analysis, and file conversion, shipped as a PWA, Electron app, and Android app.',
    stack: ['TypeScript', 'React', 'Vite', 'Electron', 'Capacitor'],
    live: 'https://programming-calculator.vercel.app',
    github: 'https://github.com/Rkshah123/Programming-Calculator',
    category: 'Web + Desktop',
    icon: 'calculator',
    accent: 'violet',
  },
  {
    title: 'Royal-Combat-ChessArena',
    description:
      'Cross-platform Flutter chess game with a minimax AI opponent, pass-and-play, a complete rules engine, time controls, interactive lessons, and local match history.',
    stack: ['Flutter', 'Dart', 'Minimax AI', 'Android', 'Windows'],
    live: null,
    github: 'https://github.com/Rkshah123/Royal-Combat-ChessArena',
    category: 'Game',
    icon: 'chess',
    accent: 'indigo',
  },
  {
    title: 'Typen',
    description:
      'Local-first Markdown and plain-text editor built with Electron, React, TypeScript, and CodeMirror, with live preview, tabbed editing, folder search, atomic saves, crash recovery, and PDF/HTML export.',
    stack: ['Electron', 'React', 'TypeScript', 'CodeMirror'],
    live: null,
    github: 'https://github.com/Rkshah123/Typen',
    category: 'Desktop App',
    icon: 'editor',
    accent: 'slate',
  },
  {
    title: 'E-Learning Management System',
    description:
      'Java desktop learning management system with role-based admin, teacher, and student portals, subject and course management, enrollment, and course messaging backed by MySQL.',
    stack: ['Java', 'Swing', 'MySQL', 'JDBC'],
    live: null,
    github: 'https://github.com/Rkshah123/An_Online_Learning_management_System',
    category: 'Desktop App',
    icon: 'education',
    accent: 'teal',
  },
  {
    title: 'JS-CVE Discovery Tool',
    description:
      "Python security scanner that extracts a website's jQuery version and checks it against known CVEs from MITRE's database using requests and BeautifulSoup.",
    stack: ['Python', 'Requests', 'BeautifulSoup', 'Security'],
    live: null,
    github: 'https://github.com/Rkshah123/JS-CVE-Discovery-tool',
    category: 'Security',
    icon: 'shield',
    accent: 'red',
  },
  {
    title: 'Speech Emotion Recognition',
    description:
      'Machine-learning project that classifies emotions from RAVDESS speech samples using Librosa feature extraction and an MLP classifier trained with TensorFlow and scikit-learn.',
    stack: ['Python', 'TensorFlow', 'scikit-learn', 'Librosa'],
    live: null,
    github: 'https://github.com/Rkshah123/Speech-Emotion-Recognition',
    category: 'AI / ML',
    icon: 'wave',
    accent: 'pink',
  },
  {
    title: 'RockPaperScissors',
    description:
      'JavaFX battle simulation where 30 rocks, papers, and scissors move, collide, and eliminate each other by classic rules, with spark effects, sound, live counters, and automatic winner detection.',
    stack: ['Java 17', 'JavaFX', 'Maven', 'Game Logic'],
    live: null,
    github: 'https://github.com/Rkshah123/Rock-Paper-Scissors',
    category: 'Game',
    icon: 'scissors',
    accent: 'orange',
  },
  {
    title: 'LeetCode-Dashboard',
    description:
      'Personal LeetCode practice dashboard with category workflows, weekly goals, problem tracking, a Java Lab editor with autosave, notes, and a Node/Express assistant endpoint.',
    stack: ['JavaScript', 'Node.js', 'Express'],
    live: 'https://leetcode-dashboard-rkshah.netlify.app',
    github: null,
    category: 'Web App',
    icon: 'chart',
    accent: 'cyan',
  },
]

export const services = [
  'Full Stack Web Development',
  'Backend API Development',
  'Website Performance Optimization',
  'Bug Fixing & Maintenance',
  'UI Implementation from Figma',
]

export const counters = [
  { label: 'Projects Completed', value: 35, suffix: '+' },
  { label: 'Happy Clients', value: 20, suffix: '+' },
  { label: 'Technologies Used', value: 20, suffix: '+' },
]

export const certifications = [
  {
    name: 'Certified Tutor',
    organization: 'Course Hero',
    year: '2022 - 2023',
    dateRange: 'February 2, 2022 - February 2, 2023',
    viewUrl: '/downloads/certificates/CetifiedTutoronCOurseHero.pdf',
    downloadName: 'CetifiedTutoronCOurseHero.pdf',
    downloadUrl: '/downloads/certificates/CetifiedTutoronCOurseHero.pdf',
  },
  {
    name: 'Oracle Certified Professional - Generative AI',
    organization: 'Oracle',
    year: '2024',
    dateRange: 'July 31, 2024',
    viewUrl: '/downloads/certificates/GenAICertificate.pdf',
    downloadName: 'GenAICertificate.pdf',
    downloadUrl: '/downloads/certificates/GenAICertificate.pdf',
  },
  {
    name: 'Internship Certificate',
    organization: 'Infotixs',
    year: '2023',
    dateRange: 'October 1, 2023 - October 31, 2023',
    viewUrl: '/downloads/certificates/InternshipCertificate.pdf',
    downloadName: 'InternshipCertificate.pdf',
    downloadUrl: '/downloads/certificates/InternshipCertificate.pdf',
  },
  {
    name: 'Qualys Certified Specialist - API Fundamentals',
    organization: 'Qualys',
    year: '2024 - 2026',
    dateRange: 'August 6, 2024 - August 6, 2026',
    viewUrl: '/downloads/certificates/APIFundamental.pdf',
    downloadName: 'APIFundamental.pdf',
    downloadUrl: '/downloads/certificates/APIFundamental.pdf',
  },
  {
    name: 'Qualys Certified Specialist - Web Application Scanning',
    organization: 'Qualys',
    year: '2024 - 2026',
    dateRange: 'August 5, 2024 - August 6, 2026',
    viewUrl: '/downloads/certificates/WebApplicationScanning.pdf',
    downloadName: 'WebApplicationScanning.pdf',
    downloadUrl: '/downloads/certificates/WebApplicationScanning.pdf',
  },
  {
    name: 'Career Essentials in Software Development',
    organization: 'Microsoft and LinkedIn',
    year: '2024',
    dateRange: 'Completed 2024',
    viewUrl:
      '/downloads/certificates/CertificateOfCompletion_Career%20Essentials%20in%20Software%20Development%20by%20Microsoft%20and%20LinkedIn_2.pdf',
    downloadName:
      'CertificateOfCompletion_Career Essentials in Software Development by Microsoft and LinkedIn_2.pdf',
    downloadUrl:
      '/downloads/certificates/CertificateOfCompletion_Career%20Essentials%20in%20Software%20Development%20by%20Microsoft%20and%20LinkedIn_2.pdf',
  },
]

export const socials = [
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/shaharukh-khan-5aa42b24b/',
  },
  {
    label: 'GitHub',
    url: 'https://github.com/Rkshah123',
  },
  {
    label: 'Portfolio',
    url: 'https://shaharukh-khan-premium-portfolio.vercel.app/',
  },
]
