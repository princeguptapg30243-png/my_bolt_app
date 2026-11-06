/**
 * Central content file for Prince Gupta's portfolio.
 * Edit anything here — text, links, project cards — without touching components.
 */

export const profile = {
  name: 'Prince Gupta',
  firstName: 'Prince',
  tagline: 'Aspiring Software Engineer & CS Student',
  shortIntro:
    "First-year Computer Science student at KPR Institute of Engineering and Technology, blending curiosity with code to build things that matter.",
  location: 'Coimbatore, India · Originally from Nepal',
  resumeUrl: '#',
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/',
  email: 'princegupta@example.com',
  // Profile image — swap with a real photo URL (e.g. hosted image) anytime.
  profileImage: 'https://images.pexels.com/photos/34804022/pexels-photo-34804022.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export const about = {
  paragraphs: [
    "I'm Prince Gupta, a first-year BE Computer Science student at KPR Institute of Engineering and Technology in Coimbatore. I grew up in Nepal and moved to India to pursue my passion for technology and engineering.",
    "I love the process of turning an idea into something real — whether that's a small script, a clean web page, or a working app. Right now I'm strengthening my foundations in programming and exploring how software can solve everyday problems.",
  ],
  educationSnippet: 'BE Computer Science · KPR Institute of Engineering and Technology',
  location: {
    current: 'Coimbatore, Tamil Nadu, India',
    origin: 'Originally from Nepal',
  },
  interests: [
    'Web Development',
    'Problem Solving',
    'Artificial Intelligence',
    'Open Source',
    'Tech Writing',
    'Football',
  ],
  strengths: [
    {
      title: 'Quick Learner',
      description: 'Comfortable picking up new languages and tools fast, from C to JavaScript.',
    },
    {
      title: 'Detail-Oriented',
      description: 'I care about clean, readable code and a polished final result.',
    },
    {
      title: 'Persistent',
      description: 'I stick with a problem until I understand it — then solve it.',
    },
    {
      title: 'Team Player',
      description: 'Happy collaborating on group projects and learning from peers.',
    },
  ],
};

export type SkillGroup = {
  title: string;
  status: 'Proficient' | 'Familiar' | 'Learning';
  skills: { name: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    status: 'Proficient',
    skills: [{ name: 'C' }, { name: 'Python' }],
  },
  {
    title: 'Web Technologies',
    status: 'Familiar',
    skills: [{ name: 'HTML' }, { name: 'CSS' }, { name: 'JavaScript' }, { name: 'Bootstrap' }],
  },
  {
    title: 'Databases',
    status: 'Familiar',
    skills: [{ name: 'SQL' }, { name: 'MySQL' }],
  },
  {
    title: 'Currently Learning',
    status: 'Learning',
    skills: [{ name: 'Data Structures & Algorithms' }, { name: 'Artificial Intelligence' }],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string | null;
  accent: 'brand' | 'accent' | 'emerald';
};

export const projects: Project[] = [
  {
    title: 'Personal Portfolio Website',
    description:
      'A responsive, dark-themed portfolio built with React and Tailwind CSS — featuring smooth scroll animations, glassmorphism, and a working contact form.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    githubUrl: 'https://github.com/',
    liveUrl: null,
    accent: 'brand',
  },
  {
    title: 'Student Result Management System',
    description:
      'A Python + MySQL desktop application for managing and querying student results, with login authentication and report generation.',
    tags: ['Python', 'MySQL', 'Tkinter'],
    githubUrl: 'https://github.com/',
    liveUrl: null,
    accent: 'accent',
  },
  {
    title: 'College Event Landing Page',
    description:
      'A responsive event landing page with a countdown timer, schedule, and registration form built using HTML, CSS, and Bootstrap.',
    tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    githubUrl: 'https://github.com/',
    liveUrl: 'https://example.com/',
    accent: 'emerald',
  },
  {
    title: 'Library Management (C Project)',
    description:
      'A console-based library management system written in C handling book records, issue/return tracking, and search using file handling.',
    tags: ['C', 'File Handling'],
    githubUrl: 'https://github.com/',
    liveUrl: null,
    accent: 'brand',
  },
];

export type EducationItem = {
  institution: string;
  qualification: string;
  period: string;
  location: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    institution: 'KPR Institute of Engineering and Technology',
    qualification: 'B.E. Computer Science and Engineering',
    period: '2025 — 2029 (Expected)',
    location: 'Coimbatore, Tamil Nadu, India',
    detail:
      'Currently pursuing my Bachelor of Engineering in Computer Science. Building strong foundations in programming, data structures, and software engineering.',
  },
  {
    institution: 'Trinity International College',
    qualification: 'Higher Secondary (Science, +2)',
    period: '2023 — 2025',
    location: 'Kathmandu, Nepal',
    detail:
      'Completed higher secondary education with a focus on Physics, Chemistry, and Mathematics — and a growing interest in computing.',
  },
  {
    institution: 'Kashi Noble Academy',
    qualification: 'Secondary Level (SEE)',
    period: 'Completed 2023',
    location: 'Nepal',
    detail:
      'Completed secondary education, where I first discovered a love for logic, problem solving, and computers.',
  },
];

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Projects', path: '/projects' },
  { label: 'Education', path: '/education' },
  { label: 'Contact', path: '/contact' },
];
