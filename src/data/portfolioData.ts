export interface SkillItem {
  name: string;
  level: 'Practicing' | 'Using in Projects' | 'Learning';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  repoUrl: string;
  liveUrl?: string;
  status: string;
  highlights: string[];
  category: 'Cloud & DevOps' | 'Full-Stack' | 'AI / ML' | 'DSA & Core';
}

export interface JourneyStep {
  step: string;
  title: string;
  description: string;
  focusAreas: string[];
  status: 'Active' | 'Exploring';
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  assetUrl?: string;
}

export const PERSONAL_INFO = {
  name: 'Rohit Gupta',
  role: 'Future Cloud & DevOps Engineer',
  greeting: "HELLO, I'M",
  educationShort: 'B.Tech CSE | 2025–2029',
  college: 'ABES Engineering College, Ghaziabad',
  degree: 'Bachelor of Technology (B.Tech)',
  branch: 'Computer Science and Engineering',
  duration: '2025–2029',
  status: 'Currently Pursuing',
  availability: 'Open to Learning Opportunities & Internships',
  heroSummary:
    "I'm a Computer Science student at ABES Engineering College, passionate about AWS Cloud, DevOps, and software engineering. I enjoy solving DSA problems, experimenting with cloud technologies, and building practical projects while continuously expanding my technical skills.",
  links: {
    github: 'https://github.com/rohitgupta1234-gif',
    githubRepos: 'https://github.com/rohitgupta1234-gif?tab=repositories',
    linkedin: 'https://www.linkedin.com/in/rohit-gupta-84301339a/',
    leetcode: 'https://leetcode.com/u/Z4zP0oqGtO/',
  },
};

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    description:
      'Practicing DSA and programming fundamentals in C++ to build strong algorithmic thinking.',
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    description:
      'Exploring AWS services and cloud networking through hands-on labs and architecture notes.',
  },
  {
    id: 'devops-automation',
    title: 'DevOps & Automation',
    description:
      'Learning Linux, Docker, CI/CD pipelines, and deployment workflows step by step.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for DSA & scripting',
    skills: [
      { name: 'C++', level: 'Practicing' },
      { name: 'JavaScript', level: 'Using in Projects' },
      { name: 'Python', level: 'Using in Projects' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    subtitle: 'AWS services & networking fundamentals',
    skills: [
      { name: 'AWS', level: 'Learning' },
      { name: 'Amazon EC2', level: 'Learning' },
      { name: 'Amazon S3', level: 'Learning' },
      { name: 'Amazon VPC', level: 'Learning' },
      { name: 'Subnets', level: 'Learning' },
      { name: 'Route Tables', level: 'Learning' },
      { name: 'Security Groups', level: 'Learning' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Tools',
    subtitle: 'Containers, OS, version control & automation',
    skills: [
      { name: 'Docker', level: 'Learning' },
      { name: 'Linux', level: 'Learning' },
      { name: 'Git', level: 'Using in Projects' },
      { name: 'GitHub', level: 'Using in Projects' },
      { name: 'CI/CD Fundamentals', level: 'Learning' },
      { name: 'Infrastructure as Code Fundamentals', level: 'Learning' },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    subtitle: 'Frontend & backend application building',
    skills: [
      { name: 'HTML', level: 'Using in Projects' },
      { name: 'CSS', level: 'Using in Projects' },
      { name: 'JavaScript', level: 'Using in Projects' },
      { name: 'React', level: 'Practicing' },
      { name: 'Node.js', level: 'Using in Projects' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & document data storage',
    skills: [
      { name: 'SQLite', level: 'Using in Projects' },
      { name: 'MySQL', level: 'Learning' },
      { name: 'MongoDB', level: 'Learning' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'swasthyamitra-ai',
    name: 'SwasthyaMitra AI',
    description:
      'A multilingual (EN/HI) smart healthcare assistant prototype built for Decode SIH 2026 (Team Algorithm). Includes a rule-based symptom triage engine (Gemini-API-ready), sample hospital/PHC finder, appointment booking, digital medical records, and government health scheme guidance.',
    technologies: ['Node.js', 'Express', 'SQLite', 'JavaScript', 'HTML/CSS', 'Docker'],
    repoUrl: 'https://github.com/rohitgupta1234-gif/swasthyamitra-ai',
    status: 'Prototype / Work in Progress',
    category: 'Full-Stack',
    highlights: [
      'SQLite persistence via better-sqlite3 for appointments & records',
      'Bilingual English & Hindi UI translation dictionary',
      'Containerized with Docker (node:20-slim) on port 4000',
    ],
  },
  {
    id: 'aws-cloud-devops-labs',
    name: 'AWS Cloud & DevOps Labs',
    description:
      'A structured, hands-on learning repository documenting my journey into AWS Cloud, Linux, Docker, GitHub Actions CI/CD, and Terraform. Features VPC/EC2 Mermaid architecture diagrams, IAM least-privilege guides, and cost-control checklists.',
    technologies: ['AWS', 'Docker', 'Terraform', 'GitHub Actions', 'Python', 'Linux'],
    repoUrl: 'https://github.com/rohitgupta1234-gif/aws-cloud-devops-labs',
    status: 'Active Learning Repo',
    category: 'Cloud & DevOps',
    highlights: [
      'Containerized Python HTTP health-check demo app on port 8080',
      'GitHub Actions CI workflow for automated validation & Docker builds',
      'Starter Terraform VPC & subnet configuration templates',
    ],
  },
  {
    id: 'always-practice-dsa',
    name: 'ALWAYS_PRACTICE_DSA_QUESTION',
    description:
      'A structured collection of Data Structures & Algorithms solutions written in C++ and synced from LeetCode practice, organized by problem number with problem statements and local g++ execution instructions.',
    technologies: ['C++', 'DSA', 'LeetCode', 'STL'],
    repoUrl: 'https://github.com/rohitgupta1234-gif/ALWAYS_PRACTICE_DSA_QUESTION',
    status: 'Ongoing Practice',
    category: 'DSA & Core',
    highlights: [
      '20 problems tracked in repository stats.json (9 Easy, 9 Medium, 2 Hard)',
      'Covers Sliding Window, Monotonic Stack, Hashing, Queues & Backtracking',
    ],
  },
  {
    id: 'cropcare-ai',
    name: 'CropCare-AI',
    description:
      'An AI-powered crop disease detection and prevention application with Grad-CAM explainability, a bilingual (EN/HI) disease guide, and prediction history tracking.',
    technologies: ['Python', 'TensorFlow', 'Streamlit', 'SQLite'],
    repoUrl: 'https://github.com/rohitgupta1234-gif/CropCare-AI',
    status: 'Completed Project',
    category: 'AI / ML',
    highlights: [
      'Grad-CAM visual explainability for model predictions',
      'Bilingual disease prevention guide & SQLite prediction history',
    ],
  },
  {
    id: 'handwritten-assignment-generator',
    name: 'Handwritten-Assignment-Generator',
    description:
      'A full-stack application that analyzes handwriting samples and renders LLM-generated answers onto notebook pages with PDF and DOCX export support.',
    technologies: ['TypeScript', 'Node.js', 'Full-Stack'],
    repoUrl: 'https://github.com/rohitgupta1234-gif/Handwritten-Assignment-Generator',
    status: 'Completed Project',
    category: 'Full-Stack',
    highlights: [
      'Handwriting sample analysis & notebook page rendering',
      'Exportable output in PDF and DOCX formats',
    ],
  },
  {
    id: 'amazon-ui-clone',
    name: 'Amazon Homepage UI Clone',
    description:
      'A static front-end practice project recreating an e-commerce homepage layout using semantic HTML5 and CSS3 to strengthen flexbox, grid alignment, and responsive layout skills.',
    technologies: ['HTML5', 'CSS3', 'GitHub Pages'],
    repoUrl: 'https://github.com/rohitgupta1234-gif/rohitgupta1234-gif.github.io',
    liveUrl: 'https://rohitgupta1234-gif.github.io',
    status: 'Practice Project',
    category: 'Full-Stack',
    highlights: [
      'Built from scratch with vanilla HTML5 and CSS3',
      'Hosted on GitHub Pages at rohitgupta1234-gif.github.io',
    ],
  },
];

export const CLOUD_JOURNEY_STEPS: JourneyStep[] = [
  {
    step: '01',
    title: 'Cloud Fundamentals',
    description:
      'Understanding core cloud computing models (IaaS, PaaS, SaaS), shared responsibility, IAM least-privilege principles, and AWS Free Tier cost control.',
    focusAreas: ['Cloud Models', 'IAM Basics', 'Billing Alarms'],
    status: 'Active',
  },
  {
    step: '02',
    title: 'AWS Infrastructure',
    description:
      'Practicing foundational AWS services and virtual networking concepts through hands-on exercises and architecture diagrams.',
    focusAreas: ['EC2', 'S3', 'VPC & Subnets', 'Route Tables', 'Security Groups'],
    status: 'Active',
  },
  {
    step: '03',
    title: 'Linux Fundamentals',
    description:
      'Learning command-line navigation, file permissions, process management, networking utilities, and server administration basics.',
    focusAreas: ['Shell & CLI', 'Permissions', 'Processes & Logs'],
    status: 'Active',
  },
  {
    step: '04',
    title: 'Docker',
    description:
      'Writing Dockerfiles, building container images, mapping ports, and running isolated applications locally.',
    focusAreas: ['Dockerfile', 'Image Builds', 'Port Mapping'],
    status: 'Active',
  },
  {
    step: '05',
    title: 'Git and GitHub',
    description:
      'Practicing branching, clean commit history, pull requests, and structured repository documentation.',
    focusAreas: ['Branching', 'Version Control', 'Documentation'],
    status: 'Active',
  },
  {
    step: '06',
    title: 'CI/CD',
    description:
      'Learning automated build, validation, and Docker check workflows using GitHub Actions on push and pull requests.',
    focusAreas: ['GitHub Actions', 'Automated Checks', 'Build Pipelines'],
    status: 'Exploring',
  },
  {
    step: '07',
    title: 'Infrastructure as Code',
    description:
      'Exploring declarative infrastructure provisioning concepts and starter Terraform configurations for VPCs and subnets.',
    focusAreas: ['Terraform', 'HCL Basics', 'Validate & Plan'],
    status: 'Exploring',
  },
];

export const PIPELINE_STAGES = [
  { label: 'Developer', sublabel: 'Code & Config' },
  { label: 'GitHub', sublabel: 'Push & PR' },
  { label: 'CI/CD Pipeline', sublabel: 'Test & Validate' },
  { label: 'Docker Image', sublabel: 'Containerize' },
  { label: 'Cloud Deployment', sublabel: 'AWS Infrastructure' },
];

export const DSA_TOPICS = [
  'Arrays and Strings',
  'Sliding Window',
  'Hashing',
  'Maps and Sets',
  'Stacks and Queues',
  'Binary Trees',
  'Binary Search Trees',
  'Recursion and Backtracking',
  'Sorting and Searching',
];

export const DSA_REPO_STATS = {
  total: 20,
  easy: 9,
  medium: 9,
  hard: 2,
  sourceLabel: 'Synced from ALWAYS_PRACTICE_DSA_QUESTION/stats.json',
};

/**
 * Add verified certificates here as you earn them.
 * Example:
 * {
 *   id: 'aws-cloud-quest',
 *   title: 'AWS Cloud Practitioner Essentials',
 *   issuer: 'Amazon Web Services',
 *   date: '2026',
 *   credentialUrl: 'https://...',
 * }
 */
export const CERTIFICATES: CertificateItem[] = [];
