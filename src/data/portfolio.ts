import { Project, Skill, Experience } from '../types';

export const projects: Project[] = [
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with payment integration',
    longDescription: 'A comprehensive e-commerce platform built with React, Node.js, and PostgreSQL. Features include user authentication, product catalog, shopping cart, payment processing with Stripe, order management, and admin dashboard.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Docker', 'AWS'],
    category: 'web',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    demoUrl: 'https://demo-ecommerce.com',
    githubUrl: 'https://github.com/username/ecommerce',
    featured: true
  },
  {
    id: 'task-management',
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates',
    longDescription: 'A modern task management application featuring real-time collaboration, drag-and-drop kanban boards, team management, file attachments, and detailed analytics. Built with real-time synchronization using WebSockets.',
    technologies: ['React', 'TypeScript', 'Socket.io', 'MongoDB', 'Express'],
    category: 'web',
    image: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=800',
    demoUrl: 'https://taskflow-demo.com',
    githubUrl: 'https://github.com/username/taskflow',
    featured: true
  },
  {
    id: 'ai-chatbot',
    title: 'AI-Powered Chatbot',
    description: 'Intelligent customer service chatbot using natural language processing',
    longDescription: 'An advanced chatbot system that uses machine learning and NLP to provide intelligent customer support. Features include intent recognition, contextual conversations, multilingual support, and seamless handoff to human agents.',
    technologies: ['Python', 'TensorFlow', 'FastAPI', 'React', 'OpenAI API'],
    category: 'ai',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    githubUrl: 'https://github.com/username/ai-chatbot',
    featured: true
  },
  {
    id: 'mobile-fitness',
    title: 'Fitness Tracking App',
    description: 'Cross-platform mobile app for workout tracking and health monitoring',
    longDescription: 'A comprehensive fitness application that tracks workouts, monitors health metrics, provides personalized workout plans, and integrates with wearable devices. Features social sharing and progress analytics.',
    technologies: ['React Native', 'Firebase', 'Redux', 'HealthKit', 'Google Fit'],
    category: 'mobile',
    image: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=800',
    demoUrl: 'https://fittrack-app.com',
    githubUrl: 'https://github.com/username/fittrack',
    featured: false
  },
  {
    id: 'data-visualization',
    title: 'Data Visualization Dashboard',
    description: 'Interactive dashboard for business analytics and reporting',
    longDescription: 'A powerful data visualization platform that transforms complex datasets into interactive charts and insights. Features real-time data streaming, custom dashboard creation, and automated report generation.',
    technologies: ['D3.js', 'React', 'Python', 'Pandas', 'PostgreSQL'],
    category: 'web',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
    demoUrl: 'https://dataviz-demo.com',
    githubUrl: 'https://github.com/username/dataviz',
    featured: false
  },
  {
    id: 'blockchain-voting',
    title: 'Blockchain Voting System',
    description: 'Secure and transparent voting platform using blockchain technology',
    longDescription: 'A decentralized voting system built on blockchain technology ensuring transparency, immutability, and security. Features voter authentication, real-time results, and cryptographic verification.',
    technologies: ['Solidity', 'Ethereum', 'Web3.js', 'React', 'MetaMask'],
    category: 'other',
    image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800',
    githubUrl: 'https://github.com/username/blockchain-voting',
    featured: false
  }
];

export const skills: Skill[] = [
  { name: 'React', category: 'frontend', proficiency: 95, icon: '⚛️' },
  { name: 'TypeScript', category: 'languages', proficiency: 90, icon: '📝' },
  { name: 'Node.js', category: 'backend', proficiency: 88, icon: '🟢' },
  { name: 'Python', category: 'languages', proficiency: 85, icon: '🐍' },
  { name: 'PostgreSQL', category: 'backend', proficiency: 82, icon: '🐘' },
  { name: 'AWS', category: 'tools', proficiency: 80, icon: '☁️' },
  { name: 'Docker', category: 'tools', proficiency: 78, icon: '🐳' },
  { name: 'Vue.js', category: 'frontend', proficiency: 75, icon: '💚' },
  { name: 'MongoDB', category: 'backend', proficiency: 80, icon: '🍃' },
  { name: 'GraphQL', category: 'backend', proficiency: 70, icon: '🔗' },
  { name: 'React Native', category: 'frontend', proficiency: 72, icon: '📱' },
  { name: 'Git', category: 'tools', proficiency: 92, icon: '🔀' }
];

export const experiences: Experience[] = [
  {
    company: 'Tech Innovation Labs',
    position: 'Senior Full-Stack Developer',
    duration: '2022 - Present',
    description: 'Led development of multiple web applications serving 100K+ users. Mentored junior developers and established best practices for code quality and deployment.',
    technologies: ['React', 'Node.js', 'AWS', 'TypeScript', 'PostgreSQL']
  },
  {
    company: 'StartupXYZ',
    position: 'Frontend Developer',
    duration: '2020 - 2022',
    description: 'Built responsive web applications and mobile apps. Collaborated with design team to implement pixel-perfect UIs and improved application performance by 40%.',
    technologies: ['React', 'React Native', 'Redux', 'JavaScript', 'Firebase']
  },
  {
    company: 'Digital Solutions Inc',
    position: 'Junior Developer',
    duration: '2019 - 2020',
    description: 'Developed and maintained client websites. Gained experience in full-stack development and agile methodologies.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL']
  }
];