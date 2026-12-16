// ============================================================
// Portfolio Data — Update this file to customise your portfolio
// ============================================================

export const personalInfo = {
  name: 'D.M.S.A.K Dissanayaka',
  displayName: 'Sandali Aloka',
  title: 'Full-Stack Developer',
  institute: 'Institute of Technology, University of Moratuwa',
  bio: "Passionate IT undergraduate at ITUM crafting full-stack web applications and exploring modern cloud technologies. I love turning complex problems into clean, scalable solutions.",
  github: 'https://github.com/sandali011',
  linkedin: 'https://www.linkedin.com/in/sandali-aloka/',
  email: 'sandalialoka011@gmail.com',
  availableForHire: true,
  cvUrl: '/Sandali_Aloka_CV.pdf',
}

export const projects = [
  {
    id: 1,
    title: 'StudyMate AI',
    emoji: '🤖',
    description:
      'Cross-platform (Web & Mobile) AI study workspace with selective multi-PDF RAG, Gemini Vision OCR, exam summaries, interactive MCQ quizzes, and AI essay grading.',
    highlights: [
      'Multi-PDF RAG pipeline with pypdf & Gemini Vision OCR for scanned PDFs',
      'Scoped AI chat, exam summaries, structured MCQ quizzes & AI essay grading',
      'JWT authentication & subject workspaces backed by Neon PostgreSQL',
      'Responsive Material 3 UI with light/dark theme, voice Q&A & sources sidebar',
      'Deployed live full-stack on Vercel (Flutter Web + FastAPI Serverless)',
    ],
    tech: ['Flutter', 'Python', 'FastAPI', 'PostgreSQL', 'Gemini AI', 'Vercel'],
    github: 'https://github.com/sandali011/studymate-ai',
    live: 'https://web-rho-tan-46.vercel.app',
    gradient: 'from-indigo-500 to-cyan-500',
    accentColor: 'indigo',
  },
  {
    id: 2,
    title: 'ShopLK',
    emoji: '🛍️',
    description:
      'Full-stack e-commerce web application built with React, Tailwind CSS, Node.js, Express.js, and PostgreSQL featuring live stock tracking, ratings/reviews, and COD/Card checkout.',
    highlights: [
      'JWT authentication with protected routes and persistent cart management',
      'ACID database transactions for atomic stock updates and order cancellation',
      'Live stock tracking, customer ratings/reviews, and COD/Card checkout flows',
      'Debounced instant search, category/stock filters & responsive Tailwind UI',
      'Deployed live full-stack on Vercel (React + Express Serverless) & Neon PostgreSQL',
    ],
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'Vercel'],
    github: 'https://github.com/sandali011/shoplk--fullstack-',
    live: 'https://shoplk-fullstack.vercel.app',
    gradient: 'from-cyan-500 to-blue-600',
    accentColor: 'cyan',
  },
  {
    id: 3,
    title: 'MicroLink',
    emoji: '🔗',
    description:
      'Cross-platform mobile application with decoupled Python FastAPI microservices and PostgreSQL, containerised with Docker for local development.',
    highlights: [
      'Decoupled FastAPI microservices communicating via REST endpoints',
      'Responsive Flutter frontend for cross-platform mobile (iOS & Android)',
      'Structured PostgreSQL schemas with separation of concerns across services',
      'Containerised backend services with Docker for reproducible testing',
    ],
    tech: ['Flutter', 'Python', 'FastAPI', 'PostgreSQL', 'Docker', 'REST API'],
    github: null,
    live: null,
    gradient: 'from-emerald-500 to-teal-600',
    accentColor: 'emerald',
  },
  {
    id: 4,
    title: 'Settle Up',
    emoji: '💸',
    description:
      'Smart group expense splitter that minimises the number of payments using an optimal debt-simplification algorithm with client-side persistence.',
    highlights: [
      'Greedy algorithm reduces n expenses to at most n-1 payments',
      'Multiple payers per expense with instant net balance calculation',
      'XSS-safe with full keyboard accessibility & ARIA labels',
      'localStorage persistence deployed live via GitHub Pages',
    ],
    tech: ['React', 'JavaScript ES6+', 'Tailwind CSS', 'GitHub Pages'],
    github: 'https://github.com/sandali011/settle-up',
    live: 'https://sandali011.github.io/settle-up/',
    gradient: 'from-purple-500 to-pink-600',
    accentColor: 'purple',
  },
]

export const skillCategories = [
  {
    label: 'Languages & Mobile',
    color: 'cyan',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Flutter', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frontend',
    color: 'blue',
    skills: ['React', 'Tailwind CSS', 'Vite'],
  },
  {
    label: 'Backend',
    color: 'purple',
    skills: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    label: 'Database',
    color: 'green',
    skills: ['PostgreSQL', 'MongoDB'],
  },
  {
    label: 'Tools & Deployment',
    color: 'orange',
    skills: ['Docker', 'Git', 'GitHub', 'GitHub Actions', 'Postman', 'Vercel', 'VS Code'],
  },
  {
    label: 'Architecture & Concepts',
    color: 'pink',
    skills: ['OOP Concepts', 'Microservices', 'SDLC', 'Clean Code'],
  },
]

export const certificates = [
  {
    id: 1,
    title: 'Full Stack Open (Parts 0–5)',
    issuer: 'University of Helsinki',
    year: '2026',
    status: 'Verified Certificate',
    description: 'Foundations of modern full stack development using React, Node.js, Express, and REST APIs.',
    inProgressNote: 'Currently continuing remaining modules',
    certificateUrl: '/certificate-fullstack-helsinki.png',
    downloadName: 'Helsinki_FullStack_Certificate.png',
    skills: ['React', 'Node.js', 'REST APIs'],
  },
]

export const softSkills = [
  'Problem Solving',
  'Team Collaboration',
  'Communication',
  'Time Management',
  'Adaptability',
  'Critical Thinking',
]
