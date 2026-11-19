import { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai',
    name: 'Artificial Intelligence & ML',
    subtitle: 'Category B — Intelligent Systems & Edge AI',
    description: 'Practical engineering across local & cloud LLMs, RAG architectures, speech pipelines, and edge vision models.',
    skills: [
      { name: 'LLMs & Prompt Engineering', highlight: true, relatedProject: 'AI Launch Path' },
      { name: 'RAG Architectures', highlight: true, relatedProject: 'Offline AI Assistant' },
      { name: 'OpenAI API', highlight: true, relatedProject: 'SkillJudge AI' },
      { name: 'Gemini Models', highlight: false, relatedProject: 'SkillJudge AI' },
      { name: 'Ollama & llama.cpp', highlight: true, relatedProject: 'Offline AI Assistant' },
      { name: 'STT & Neural TTS', highlight: true, relatedProject: 'AI Launch Path' },
      { name: 'MediaPipe Vision', highlight: true, relatedProject: 'AI Interview Platform' },
      { name: 'YOLOv8 Edge Detection', highlight: false, relatedProject: 'Offline AI Assistant' },
      { name: 'GGUF Quantization', highlight: false, relatedProject: 'Offline AI Assistant' },
    ]
  },
  {
    id: 'mobile',
    name: 'Mobile Engineering',
    subtitle: 'Category A — Cross-Platform Production Applications',
    description: 'Architecting maintainable, reactive mobile applications with Clean Architecture and native system integrations.',
    skills: [
      { name: 'Flutter', highlight: true, relatedProject: 'Lollipop / Runmate' },
      { name: 'Dart', highlight: true, relatedProject: 'All Mobile Projects' },
      { name: 'Android SDK', highlight: false },
      { name: 'iOS Development', highlight: false },
      { name: 'Clean Architecture', highlight: true, relatedProject: 'Aeologic Apps' },
      { name: 'BLoC & Cubit', highlight: true },
      { name: 'GetX Pattern', highlight: false, relatedProject: 'Lollipop' },
      { name: 'Bluetooth Low Energy (BLE)', highlight: true, relatedProject: 'LOTEW' },
      { name: 'Dart FFI (C++ Bridge)', highlight: true, relatedProject: 'Offline AI Assistant' },
    ]
  },
  {
    id: 'backend',
    name: 'Backend Engineering',
    subtitle: 'Category C — High-Concurrency APIs & Event Streams',
    description: 'Building resilient API gateways, asynchronous message queues, and bidirectional WebSocket streams.',
    skills: [
      { name: 'Python', highlight: true, relatedProject: 'FastAPI Microservices' },
      { name: 'FastAPI', highlight: true, relatedProject: 'AI Launch Path / LOTEW' },
      { name: 'Node.js', highlight: true, relatedProject: 'Runmate & DhunMusicals' },
      { name: 'Express.js', highlight: false, relatedProject: 'Runmate' },
      { name: 'RESTful APIs', highlight: true },
      { name: 'WebSockets', highlight: true, relatedProject: 'SkillJudge AI' },
      { name: 'Socket.IO', highlight: false, relatedProject: 'Runmate' },
      { name: 'Celery Workers', highlight: true, relatedProject: 'SkillJudge AI' },
    ]
  },
  {
    id: 'frontend',
    name: 'Frontend Engineering',
    subtitle: 'Category D — Reactive Web Interfaces',
    description: 'Crafting responsive, accessible, and high-performance client web applications.',
    skills: [
      { name: 'React.js', highlight: true, relatedProject: 'SkillJudge AI & Scalvicon' },
      { name: 'TypeScript', highlight: true, relatedProject: 'DhunMusicals & Scalvicon' },
      { name: 'Vite', highlight: true },
      { name: 'Tailwind CSS', highlight: true, relatedProject: 'Scalvicon & DhunMusicals' },
      { name: 'HTML5 & CSS3', highlight: false },
      { name: 'Bootstrap', highlight: false },
      { name: 'Framer Motion', highlight: false },
    ]
  },
  {
    id: 'databases',
    name: 'Databases & Cloud',
    subtitle: 'Category E — Persistent Storage & Vector Engines',
    description: 'Relational data models, document stores, on-device embedded databases, and vector indexing.',
    skills: [
      { name: 'PostgreSQL', highlight: true, relatedProject: 'AI Launch Path' },
      { name: 'MongoDB', highlight: true, relatedProject: 'Runmate' },
      { name: 'Firebase Firestore', highlight: true, relatedProject: 'Lollipop' },
      { name: 'Redis Caching', highlight: true, relatedProject: 'SkillJudge AI' },
      { name: 'ObjectBox (Embedded Vector)', highlight: true, relatedProject: 'Offline AI Assistant' },
      { name: 'Qdrant (Vector DB)', highlight: true, relatedProject: 'SkillJudge AI' },
      { name: 'Supabase', highlight: true, relatedProject: 'AI Launch Path' },
      { name: 'AWS Cloud (EC2, S3)', highlight: false, relatedProject: 'Runmate' },
      { name: 'MySQL', highlight: false },
    ]
  },
  {
    id: 'tools',
    name: 'Tools & DevOps',
    subtitle: 'Category F — Workflows, Automation & Tooling',
    description: 'Modern developer workflows, containerization, database migrations, and testing utilities.',
    skills: [
      { name: 'Docker', highlight: true, relatedProject: 'LOTEW Backend' },
      { name: 'Git & GitHub', highlight: true },
      { name: 'Postman API Testing', highlight: true },
      { name: 'SQLAlchemy ORM', highlight: true },
      { name: 'Alembic Migrations', highlight: false },
      { name: 'Linux / macOS Shell', highlight: false },
    ]
  }
];
