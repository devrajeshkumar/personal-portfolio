import timesDrive from '../Assets/Projects/times-drive.png';
import unilist from '../Assets/Projects/unilist.png';
import foodTech from '../Assets/Projects/food-tech.jpeg';
import devConnector from '../Assets/Projects/dev-connector.jpeg';
import digitClf from '../Assets/Projects/digit-clg.jpeg';

export const profile = {
  name: 'Rajesh Kumar',
  initials: 'RK',
  location: 'Firozabad, Uttar Pradesh, India',
  email: 'rajeshkumarfzd101199@gmail.com',
  roles: [
    'Full Stack Developer',
    'Software Architect',
    'DevOps & Cloud Native Engineer',
    'Kubernetes & GitOps Practitioner',
  ],
  socials: {
    github: 'https://github.com/devrajeshkumar',
    linkedin: 'https://www.linkedin.com/in/rajesh-kumar-nit/',
  },
  quote: 'Strive to build things that make a difference!',
  interests: ['Playing Games', 'Playing Cricket', 'Travelling'],
};

export const stats = [
  { value: '4+', label: 'Years of experience' },
  { value: '3', label: 'Companies' },
  { value: '6', label: 'Featured projects' },
];

export const experiences = [
  {
    company: 'RSquareSoft | HBK',
    initials: 'RS',
    role: 'Full Stack Developer',
    duration: 'Oct 2025 - Present',
    techStack: ['Next.js', 'Node.js', 'FastAPI', 'Python', 'Kubernetes', 'Argo Workflows', 'ArgoCD', 'Azure Blob Storage', 'LakeFS'],
    highlights: [
      'Contributing to the VI-grade Simulation Platform, a cloud-based vehicle simulation platform used for vehicle testing and performance analysis.',
      'Developing and maintaining the platform with Next.js and Node.js, including REST APIs and frontend features.',
      'Building Python-based FastAPI services that generate and process simulation data for vehicle testing workflows.',
      'Orchestrating distributed simulation workflows with Argo Workflows on Kubernetes, so large simulation jobs run in parallel in the cloud.',
      'Managing simulation data and artifacts on Azure Blob Storage and LakeFS for versioned, reproducible datasets.',
      'Applying GitOps practices with ArgoCD to deploy and reconcile platform services across Kubernetes environments.',
      'Collaborating across frontend, backend, DevOps and Python services to deliver scalable, cloud-native features.',
    ],
  },
  {
    company: 'Times Network',
    initials: 'TN',
    role: 'Full Stack Developer',
    duration: 'Feb 2024 - Oct 2025',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'SSR / CSR'],
    highlights: [
      'Architected and implemented full-stack applications using Node.js and React.js.',
      'Engineered server-side rendering (SSR) and client-side rendering (CSR) solutions to improve SEO metrics and reduce page load time.',
      'Led comprehensive code refactoring that improved application performance and reduced bundle size.',
      'Developed optimized RESTful APIs with Node.js, MongoDB and Express.js.',
      'Implemented Redis caching that reduced database query times and improved API response times.',
      'Designed backend APIs with multiple filters and server-side pagination for large vehicle datasets.',
      'Improved Core Web Vitals (LCP, CLS, TBT) to boost SEO scores and page speed.',
    ],
  },
  {
    company: 'AppBroda',
    initials: 'AB',
    role: 'Full Stack Developer',
    duration: 'June 2022 - Feb 2024',
    techStack: ['Node.js', 'React.js', 'PostgreSQL', 'AWS', 'Google Ad Manager API', 'Zoho Sign'],
    highlights: [
      'Built end-to-end Node.js solutions that help app developers monetize their applications.',
      'Designed and implemented a client onboarding system with the Zoho Sign document signing API, reducing onboarding time.',
      'Built a high-performance bulk ad unit creation API capable of handling thousands of ad units.',
      'Created a bulk ad unit creation modal (1 to 1000 units at a time) using react-virtualized rendering, plus bulk upload support.',
      'Implemented a Python script deployed as a daily EC2 cron job that syncs app reports from Google Ad Manager into PostgreSQL on AWS RDS.',
      'Implemented responsive design principles for cross-browser and cross-device compatibility.',
      'Collaborated with cross-functional teams to define features and resolve complex technical issues.',
    ],
  },
];

export const education = {
  school: 'National Institute of Technology, Patna',
  degree: 'B.Tech. in Electronics & Communication Engineering',
  duration: '2018 - 2022',
};

export const projects = [
  {
    title: 'Times Drive',
    image: timesDrive,
    description:
      'A vehicle information platform with detailed specifications for cars and bikes. Features an advanced vehicle finder with multiple filters, server-side pagination, SSR/CSR rendering and lazy-loaded components for fast mobile performance.',
    tags: ['React.js', 'Context API', 'SSR / CSR', 'Pagination'],
    demoLink: 'https://www.timesdrive.in/',
    githubLink: null,
  },
  {
    title: 'ET Now',
    image: null,
    description:
      'A financial business news platform with real-time stock updates, IPO details, mutual fund insights and market articles. Optimized with SSR/CSR for SEO, ad lazy loading and data caching for faster responses.',
    tags: ['React.js', 'SSR / CSR', 'Caching', 'SEO'],
    demoLink: 'https://www.etnownews.com/markets/forex',
    githubLink: null,
  },
  {
    title: 'Unilist',
    image: unilist,
    description:
      'A website with comprehensive information about schools and colleges, built with Next.js using both SSR and CSR for optimized performance and a smooth user experience.',
    tags: ['Next.js', 'SSR / CSR', 'SEO'],
    demoLink: 'https://www.unilist.in/',
    githubLink: null,
  },
  {
    title: 'Dev-Connector',
    image: devConnector,
    description:
      "A full-stack social platform where developers create posts, read each other's posts, and like or comment on them.",
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    demoLink: 'https://dev-connector2-0-frontend.onrender.com/dashboard',
    githubLink: 'https://github.com/devrajeshkumar/Dev-Connector2.0',
  },
  {
    title: 'Food-Tech',
    image: foodTech,
    description:
      'A restaurant web app that showcases dishes with their details. Users can browse the menu and write reviews for any dish.',
    tags: ['React.js', 'Node.js', 'Bootstrap', 'CSS'],
    demoLink: 'https://confusion-3e01c.web.app/home',
    githubLink: 'https://github.com/devrajeshkumar/Food-Tech',
  },
  {
    title: 'Digits Classifier',
    image: digitClf,
    description:
      'A browser-based neural network that classifies hand-written digits from 0 to 9. Draw a digit on a canvas or capture one from the webcam to get an instant prediction.',
    tags: ['TensorFlow.js', 'HTML5', 'CSS3', 'Canvas'],
    demoLink: 'https://digit-clf.web.app/',
    githubLink: 'https://github.com/devrajeshkumar/Digit-Classifier',
  },
];

export const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React.js', 'Next.js', 'Redux', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'Spring Boot', 'RESTful APIs', 'Python', 'Java'],
  },
  {
    title: 'Data & Caching',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS', 'Azure', 'Azure Blob Storage', 'Kubernetes', 'Docker', 'Argo Workflows', 'ArgoCD', 'GitOps', 'CI/CD', 'Git'],
  },
  {
    title: 'Data Platforms',
    skills: ['LakeFS', 'Distributed Workflows', 'Simulation Pipelines'],
  },
  {
    title: 'Architecture',
    skills: ['System Design', 'Cloud-Native Architecture', 'Microservices', 'API Design'],
  },
  {
    title: 'Testing',
    skills: ['Jest', 'React Testing Library'],
  },
  {
    title: 'Tools',
    skills: ['VS Code', 'JIRA'],
  },
];
