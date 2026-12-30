export interface Project {
  name: string
  description: string
  problem: string
  contribution: string
  tech: string[]
  result?: string
  image: string
  liveUrl?: string
  githubUrl?: string
}

export interface Experience {
  company: string
  role: string
  dates: string
  description: string
}

export interface Education {
  degree: string
  college: string
  location?: string
  year?: string
  score?: string
}

export const portfolio = {
  name: 'Pavan Kumar K',
  role: 'Software Developer (React / Web)',
  location: 'Karnataka, India',
  summary:
    'Artificial Intelligence and Machine Learning graduate focused on full-stack web development. I build practical React applications with reliable backend systems and AI-assisted features.',
  about:
    'I am an Artificial Intelligence and Machine Learning graduate interested in building practical, maintainable web applications. My work combines React interfaces, Node.js and Express backends, databases, and machine learning ideas.',
  social: {
    github: '',
    linkedin: '',
    email: '',
  },
  resumeUrl: '/resume.pdf',
  skills: [
    { label: 'Languages', items: ['Python', 'JavaScript', 'Java'] },
    { label: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'] },
    { label: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'] },
    { label: 'Database', items: ['MongoDB', 'MySQL'] },
    { label: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker'] },
  ],
  projects: [
    {
      name: 'Smart Helpdesk System',
      description: 'Full-stack ticket management with AI-assisted support.',
      problem:
        'Support teams need to manage incoming tickets, repetitive queries, and workflows across one system.',
      contribution:
        'Built ticket creation and tracking, role-based access, authentication, dashboards, and AI-powered assistance.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Gemini AI'],
      image: '/projects/helpdesk.png',
    },
    {
      name: 'E-Cart',
      description: 'Full-stack e-commerce application.',
      problem:
        'Online shoppers need responsive product discovery, secure account flows, and straightforward order management.',
      contribution:
        'Implemented product browsing, search and filtering, cart flows, authentication, orders, and an admin dashboard.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Razorpay'],
      image: '/projects/ecart.png',
    },
    {
      name: 'Cyberbullying Detection System',
      description: 'Machine-learning application for identifying harmful text.',
      problem:
        'Abusive language can be difficult to detect manually at scale in online communication.',
      contribution:
        'Built text preprocessing and classification workflows, an application dashboard, authentication, and admin views.',
      tech: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Machine Learning', 'MongoDB'],
      image: '/projects/cyberbullying.png',
    },
  ] as Project[],
  experience: [] as Experience[],
  education: [
    {
      degree: 'B.E. - Artificial Intelligence & Machine Learning',
      college: 'AMC Engineering College',
      location: 'Karnataka, India',
    },
  ] as Education[],
  certifications: [] as string[],
} as const
