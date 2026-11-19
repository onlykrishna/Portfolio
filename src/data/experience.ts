import { ExperienceItem } from '../types';

export const experiences: ExperienceItem[] = [
  {
    id: 'aeologic-associate',
    role: 'Associate Software Engineer',
    company: 'Aeologic Technologies',
    location: 'Noida, India (On-site)',
    period: 'August 2026 – Present',
    type: 'Full-time',
    isCurrent: true,
    responsibilities: [
      'Develop and maintain high-performance cross-platform applications using Flutter and Dart for enterprise clients.',
      'Architect and engineer AI-powered product capabilities, including LLM integrations, voice pipelines, and RAG architectures.',
      'Design, implement, and optimize REST API endpoints, Firebase services, and Python-based microservice integrations.',
      'Refactor critical codebases to enforce Clean Architecture, reducing bug recurrence and boosting application maintainability.',
      'Build real-time application features leveraging WebSockets, background syncing, and secure session management.'
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Python',
      'FastAPI',
      'LLMs & RAG',
      'REST APIs',
      'Firebase',
      'Clean Architecture'
    ]
  },
  {
    id: 'aeologic-trainee',
    role: 'Software Engineer Trainee',
    company: 'Aeologic Technologies',
    location: 'Noida, India (On-site)',
    period: 'August 2025 – July 2026',
    type: 'Full-time Trainee',
    isCurrent: false,
    responsibilities: [
      'Developed and maintained production Flutter applications with complex state management using BLoC/Cubit and GetX.',
      'Implemented design-system compliant, highly reusable UI components and responsive layouts across tablet and mobile form factors.',
      'Integrated RESTful APIs, Firebase Authentication, Firestore databases, and Cloud Storage for real-time data persistence.',
      'Engineered push notification pipelines, crash reporting, and third-party SDK integrations.',
      'Diagnosed and fixed UI layout bugs and profiling bottlenecks to enhance 60fps frame rate consistency.'
    ],
    technologies: [
      'Flutter',
      'Dart',
      'BLoC / Cubit',
      'GetX',
      'Firebase',
      'REST APIs',
      'Git / GitHub'
    ]
  },
  {
    id: 'aeologic-intern',
    role: 'Software Engineer Intern – Flutter',
    company: 'Aeologic Technologies',
    location: 'Noida, India (On-site)',
    period: 'March 2025 – August 2025',
    type: 'Internship',
    isCurrent: false,
    responsibilities: [
      'Developed cross-platform Flutter application features according to modular product requirements.',
      'Built responsive interfaces and reusable widgets ensuring pixel-perfect alignment with design specifications.',
      'Integrated RESTful APIs and Firebase backend services (Authentication, Firestore, Storage) for real-time app interactions.',
      'Collaborated closely with senior developers through Git version control, active code reviews, and automated QA testing.',
      'Supported debugging, error tracking, and performance optimization across diverse Android and iOS hardware profiles.'
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Firebase',
      'REST APIs',
      'UI/UX Design',
      'Git'
    ]
  },
  {
    id: 'grazitti-intern',
    role: 'Full Stack Developer Intern',
    company: 'Grazitti Interactive',
    location: 'Haryana, India (Remote)',
    period: 'January 2025 – March 2025',
    type: 'Internship',
    isCurrent: false,
    responsibilities: [
      'Developed a scalable online quiz and examination platform using React.js, Node.js, Express.js, and MongoDB.',
      'Implemented role-based JWT authentication protecting student and instructor administration portals.',
      'Built dynamic multimedia quiz engines, automated grading calculators, leaderboard rankings, and achievement badges.',
      'Optimized MongoDB query performance for high-concurrency test submissions and real-time score updates.'
    ],
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT Authentication',
      'RESTful APIs'
    ]
  }
];
