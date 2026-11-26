/**
 * ARIMA CHOZHA VENDHAN B - PERSONAL PORTFOLIO
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Arima Chozha Vendhan B',
  pageTitle: 'Arima Chozha Vendhan B – Software Engineer',
  role: 'Aspiring Software Engineer|AI & ML Enthusiast|Full-Stack Developer',
  email: 'arimachozhan8@gmail.com',
  phone: '919445570703',
  whatsappMessage: 'Hi Arima, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO ───────────── */
export const HERO = {
  eyebrow: 'SOFTWARE ENGINEERING • AI & MACHINE LEARNING',
  headline: 'ARIMA CHOZHA VENDHAN',
  roles: ['SOFTWARE ENGINEER', 'AI & ML ENTHUSIAST'] as [string, string],
  tagline: 'Building meaningful technology through code, creativity, and continuous learning.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'GET IN TOUCH',
  image: './assets/profile.jpg.jpg',
  imageAlt: 'Arima Chozha Vendhan portrait',
  imagePosition: '69% center',
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'LEARNING TODAY. BUILDING TOMORROW.',
  redWords: ['BUILDING', 'TOMORROW'],
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'SOFTWARE ENGINEERING · AI & ML · DEVELOPMENT',
  portrait: 'https://arimachozhavendhan-create.github.io/my-portfolio/assets/profile.jpeg',
  portraitAlt: 'Portrait of Arima Chozha Vendhan',
  portraitCaption: 'Aspiring Software Engineer',
  paragraphs: [
    'I am Arima Chozha Vendhan B, a Computer Science and Engineering student at Chennai Institute of Technology, pursuing my B.E. with a CGPA of 9.34/10. I have a strong foundation in programming, problem-solving, and software development.',
    'I am passionate about exploring emerging technologies and developing practical solutions in software development, artificial intelligence, machine learning, and computer vision. I continuously learn, participate in hackathons, and seek opportunities to contribute to impactful projects.',
  ],
  technologies: [
    'C++',
    'Python',
    'JavaScript',
    'Machine Learning',
    'SQL',
    'Git & GitHub',
  ],
  focus: [
    'Software Development',
    'Artificial Intelligence',
    'Problem Solving',
  ],
};

/* ───────────── 5. SOCIAL LINKS ───────────── */
export const SOCIALS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/arimachozhavendhan-create',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/arima-chozha-vendhan-330528383',
  },
] as const;

/* ───────────── 6. TECHNICAL SKILLS ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  {
    name: 'Programming Languages',
    category: 'C · C++ · Python · Java (Basics)',
    level: 'Technical Skills',
  },
  {
    name: 'Web Development',
    category: 'HTML · CSS · JavaScript',
    level: 'Technical Skills',
  },
  {
    name: 'Artificial Intelligence',
    category: 'AI · Machine Learning',
    level: 'Basic Knowledge',
  },
  {
    name: 'Database Management',
    category: 'DBMS · SQL',
    level: 'Technical Skills',
  },
  {
    name: 'Developer Tools',
    category: 'Git · GitHub',
    level: 'Technical Skills',
  },
  {
    name: 'Computer Vision',
    category: 'OpenCV · YOLO',
    level: 'Project Experience',
  },
];

/* ───────────── 6b. TECH STACK ───────────── */
export const TECH_STACK: string[] = [
  'Python',
  'JavaScript',
  'C++',
  'HTML',
  'CSS',
  'Java',
];

/* ───────────── 7. PROJECTS ───────────── */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'ai-ambulance-suite',
    kind: 'software',
    title: 'AI-Assisted Ambulance Suite',
    subtitle: 'AI-powered emergency response system',
    category: 'Artificial Intelligence',
    poster: '/my-portfolio/images/ambulance.jpeg',
    description:
      'An AI-powered emergency response system designed to improve ambulance coordination and support faster emergency decision-making.',
    tags: ['Artificial Intelligence', 'Emergency Response', 'Software Development'],
  },
  {
    id: 'crowdsafe-ai',
    kind: 'software',
    title: 'CrowdSafe AI',
    subtitle: 'Machine learning for safer events',
    category: 'Machine Learning',
    poster: '/my-portfolio/images/crowdsafe.jpeg',
    description:
      'An ML-based crime risk prediction project using event, crowd, weather, and time data to support safer event environments.',
    tags: ['Machine Learning', 'Prediction', 'Data Analysis'],
  },
  {
    id: 'deepshield',
    kind: 'software',
    title: 'DeepShield',
    subtitle: 'Deepfake detection and analysis',
    category: 'Artificial Intelligence',
    poster: '/my-portfolio/images/deepshield.jpeg',
    description:
      'A deepfake detection project combining CNN, eye-blink analysis, and FFT techniques, with suspicious-frame reporting.',
    tags: ['CNN', 'Deepfake Detection', 'FFT', 'Computer Vision'],
  },
  {
    id: 'skill-connect',
    kind: 'software',
    title: 'Skill Connect Platform',
    subtitle: 'Connecting students with opportunities',
    category: 'Web Development',
    poster: '/my-portfolio/images/skillconnect.jpeg',
    description:
      'A web platform connecting students with skill-development opportunities, courses, and career resources. It includes registration, skill tracking, and personalised recommendations.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
  },
  {
    id: 'object-detection',
    kind: 'software',
    title: 'Object Detection using OpenCV and YOLO',
    subtitle: 'Real-time object detection',
    category: 'Computer Vision',
    poster: '/my-portfolio/images/object-detection.jpeg',
    description:
      'A real-time object detection system that detects and classifies objects from live camera feeds with bounding-box localisation.',
    tags: ['OpenCV', 'YOLO', 'Python', 'Computer Vision'],
  },
];

/* ───────────── 8. SERVICES & PRICING ───────────── */
export const SERVICES_PRICING = [
  {
    id: 'service-1',
    title: 'Web Development',
    priceLabel: 'Collaboration',
    price: 'Open to opportunities',
    featured: true,
  },
  {
    id: 'service-2',
    title: 'AI & Machine Learning',
    priceLabel: 'Collaboration',
    price: 'Open to opportunities',
    featured: false,
  },
  {
    id: 'service-3',
    title: 'Python Development',
    priceLabel: 'Collaboration',
    price: 'Open to opportunities',
    featured: false,
  },
  {
    id: 'service-4',
    title: 'Computer Vision',
    priceLabel: 'Collaboration',
    price: 'Open to opportunities',
    featured: false,
  },
  {
    id: 'service-5',
    title: 'App Development',
    priceLabel: 'Collaboration',
    price: 'Open to opportunities',
    featured: false,
  },
] as const;

/* ───────────── 9. HEADLINE NUMBERS ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 300, suffix: '+', label: 'LeetCode Problems Solved' },
  { id: 'stat-2', value: 200, suffix: '+', label: 'SkillRack Problems Solved' },
  { id: 'stat-3', value: 7, suffix: '', label: 'Hackathons Participated' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
