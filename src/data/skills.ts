import { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai',
    name: 'AI / ML',
    subtitle: 'LLMs, RAG, Voice & Edge Vision',
    description: 'Practical AI engineering across cloud APIs, on-device GGUF inference, citation-backed retrieval, speech pipelines, and edge vision.',
    skills: [
      { name: 'LLMs & Prompt Guardrails', highlight: true, relatedProject: 'AI Launch Path' },
      { name: 'RAG Architectures', highlight: true, relatedProject: 'Offline AI Assistant' },
      { name: 'OpenAI & Gemini APIs', highlight: true, relatedProject: 'AI Interview Platform' },
      { name: 'Ollama & llama.cpp', highlight: true, relatedProject: 'Offline AI Assistant' },
      { name: 'Deepgram STT & Edge TTS', highlight: true, relatedProject: 'AI Launch Path' },
      { name: 'MediaPipe & YOLOv8 Vision', highlight: true, relatedProject: 'AI Interview Platform' },
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile',
    subtitle: 'Cross-Platform Production Apps',
    description: 'Production Flutter and native system bindings powering Google Play releases and BLE hardware streams.',
    skills: [
      { name: 'Flutter', highlight: true, relatedProject: 'Lollipop / Runmate' },
      { name: 'Dart & Dart FFI', highlight: true, relatedProject: 'Offline AI Assistant' },
      { name: 'Clean Architecture', highlight: true, relatedProject: 'Aeologic Apps' },
      { name: 'BLoC, Cubit & GetX', highlight: true, relatedProject: 'Lollipop' },
      { name: 'Bluetooth Low Energy (BLE)', highlight: true, relatedProject: 'LOTEW' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    subtitle: 'Async APIs & Real-Time Streams',
    description: 'High-concurrency API gateways, WebSockets, and async task queues for AI evaluation and mobile clients.',
    skills: [
      { name: 'Python & FastAPI', highlight: true, relatedProject: 'AI Launch Path' },
      { name: 'Node.js & Express.js', highlight: true, relatedProject: 'Runmate' },
      { name: 'WebSockets & Socket.IO', highlight: true, relatedProject: 'AI Interview Platform' },
      { name: 'Celery Workers', highlight: true, relatedProject: 'AI Interview Platform' },
      { name: 'RESTful APIs & JWT Auth', highlight: true, relatedProject: 'Runmate' },
    ],
  },
  {
    id: 'data',
    name: 'Data / Infra',
    subtitle: 'Relational, Vector & Cloud Systems',
    description: 'Persistence engines, vector search databases, containerization, and deployment pipelines.',
    skills: [
      { name: 'PostgreSQL & Supabase', highlight: true, relatedProject: 'AI Launch Path' },
      { name: 'MongoDB ($geoNear)', highlight: true, relatedProject: 'Runmate' },
      { name: 'Firebase & Cloud Functions', highlight: true, relatedProject: 'Lollipop' },
      { name: 'Qdrant & ObjectBox Vectors', highlight: true, relatedProject: 'Offline AI Assistant' },
      { name: 'Redis, Docker & AWS EC2', highlight: true, relatedProject: 'LOTEW' },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    subtitle: 'Type-Safe Interactive Web UIs',
    description: 'Responsive, accessible client interfaces built with modern React and TypeScript.',
    skills: [
      { name: 'React.js', highlight: true, relatedProject: 'AI Interview Platform' },
      { name: 'TypeScript', highlight: true, relatedProject: 'Scalvicon' },
      { name: 'JavaScript (ES2020+)', highlight: false, relatedProject: 'Dhun Musicals' },
      { name: 'Tailwind CSS', highlight: true, relatedProject: 'Portfolio' },
      { name: 'Vite & Git Workflows', highlight: true, relatedProject: 'Portfolio' },
    ],
  },
];
