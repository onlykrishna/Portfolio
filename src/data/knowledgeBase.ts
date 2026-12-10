import { projects } from './projects';
import { experiences } from './experience';
import { skillCategories } from './skills';
import { achievements } from './achievements';
import { getContactEmail } from '../utils/contactInfo';

export interface VerifiedIdentity {
  name: string;
  title: string;
  summary: string;
  location: string;
  email: string;
  website: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  education: {
    degree: string;
    institution: string;
    period: string;
    score: string;
    secondary: string;
  };
  languages: string[];
  strongestAreas: string[];
  featuredGithubRepos: { name: string; url: string; summary: string }[];
}

export interface KnowledgeChunk {
  id: string;
  category:
    | 'identity'
    | 'skills'
    | 'languages'
    | 'experience'
    | 'project'
    | 'education'
    | 'achievements'
    | 'contact'
    | 'challenges'
    | 'ai';
  title: string;
  keywords: string[];
  content: string;
  sourceLabel: string;
}

export const PORTFOLIO_PROFILE: VerifiedIdentity = {
  name: 'Krishna Maurya',
  title: 'Associate Software Engineer at Aeologic Technologies',
  summary:
    'Software Engineer building cross-platform Flutter applications, full-stack React/TypeScript/FastAPI/Node.js systems, and applied/on-device AI & RAG pipelines. Previously completed internships at Aeologic Technologies and Grazitti Interactive.',
  location: 'Noida & Chandigarh, India',
  email: getContactEmail(),
  website: 'https://krishnamaurya.tech/',
  github: 'https://github.com/onlykrishna',
  linkedin: 'https://www.linkedin.com/in/krishna-maurya-77650a22b/',
  resumeUrl: '/Krishna_Maurya_Resume.pdf',
  education: {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Chandigarh Group of Colleges, Landran',
    period: '2021 – 2025',
    score: '8.56 CGPA (First Class with Distinction)',
    secondary: 'Senior Secondary CBSE XII (2020 – 2021) from Adarsh Vidya Mandir, Unnao — 89.4%',
  },
  languages: [
    'Dart (Flutter mobile & Dart FFI native C++ bindings)',
    'Python (FastAPI microservices, Celery, NLP & AI pipelines)',
    'TypeScript (React.js, Next.js, Node.js type-safe web apps)',
    'JavaScript (ES2020+, WebSockets, Web Audio APIs)',
    'C++ (HackerRank 5-Star Gold proficiency, algorithms & STL)',
    'SQL (PostgreSQL, MySQL, SQLAlchemy schemas & migrations)',
    'HTML5 & CSS3 (Tailwind CSS)',
  ],
  strongestAreas: [
    'Cross-Platform Mobile Engineering: Production Flutter applications, Clean Architecture, BLoC/Cubit, GetX, BLE sensor integration, and Google Play launches (Lollipop & Runmate).',
    'Applied & On-Device AI / RAG: Quantized GGUF local LLM inference via llama.cpp & Dart FFI, citation-backed RAG (ObjectBox, Qdrant), voice STT/TTS streams (Deepgram, Edge TTS), and MediaPipe/YOLOv8 computer vision.',
    'Full-Stack & Backend APIs: Async FastAPI microservices, React + TypeScript frontends, Node.js/Express REST backends, WebSockets/Socket.IO, PostgreSQL, MongoDB, and Firebase.',
  ],
  featuredGithubRepos: [
    { name: 'local_llms', url: 'https://github.com/onlykrishna/local_llms', summary: 'Offline-first Flutter AI assistant with llama.cpp & ObjectBox RAG' },
    { name: 'AI-Based-Interview-Platform', url: 'https://github.com/onlykrishna/AI-Based-Interview-Platform', summary: 'Adaptive AI interview system with Flutter client & Socket.IO' },
    { name: 'Flutter-AI-Chat-App', url: 'https://github.com/onlykrishna/Flutter-AI-Chat-App', summary: 'Cross-platform Flutter AI chat & PDF RAG with Firebase auth' },
    { name: 'rungs', url: 'https://github.com/onlykrishna/rungs', summary: 'Full-stack career storytelling platform in React, TypeScript & Firebase' },
    { name: 'Sharma-Dental-Clinic', url: 'https://github.com/onlykrishna/Sharma-Dental-Clinic', summary: 'Next.js & TypeScript dental clinic appointment platform' },
  ],
};

export const KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  {
    id: 'identity',
    category: 'identity',
    title: 'Who is Krishna Maurya',
    keywords: ['who', 'krishna', 'maurya', 'about', 'intro', 'summary', 'profile', 'bio', 'engineer'],
    content: `${PORTFOLIO_PROFILE.name} is an ${PORTFOLIO_PROFILE.title} based in ${PORTFOLIO_PROFILE.location}. ${PORTFOLIO_PROFILE.summary} He graduated with a ${PORTFOLIO_PROFILE.education.degree} from ${PORTFOLIO_PROFILE.education.institution} (${PORTFOLIO_PROFILE.education.period}) with an ${PORTFOLIO_PROFILE.education.score}, and published two production apps (Lollipop & Runmate) on the Google Play Store.`,
    sourceLabel: 'Profile Identity & About',
  },
  {
    id: 'languages',
    category: 'languages',
    title: 'Programming Languages',
    keywords: ['programming', 'language', 'languages', 'code', 'coding', 'syntax', 'c++', 'dart', 'python', 'typescript', 'javascript', 'sql'],
    content: [
      'Krishna works professionally across the following verified programming languages:',
      ...PORTFOLIO_PROFILE.languages.map((l) => `• ${l}`),
    ].join('\n'),
    sourceLabel: 'Skills & Credentials',
  },
  {
    id: 'skills-overview',
    category: 'skills',
    title: 'Core Technologies & Strongest Areas',
    keywords: ['technology', 'technologies', 'tech', 'stack', 'skills', 'frameworks', 'tools', 'strongest', 'areas', 'expertise', 'databases', 'cloud'],
    content: [
      'Krishna’s strongest engineering areas & verified stack:',
      ...PORTFOLIO_PROFILE.strongestAreas.map((a) => `• ${a}`),
      '',
      ...skillCategories.map(
        (cat) => `• ${cat.name}: ${cat.skills.map((s) => s.name).join(', ')}`
      ),
    ].join('\n'),
    sourceLabel: 'Technology Universe & Skills',
  },
  {
    id: 'ai-integration',
    category: 'ai',
    title: 'AI & LLM Integration Experience',
    keywords: ['ai', 'artificial', 'intelligence', 'llm', 'rag', 'openai', 'gemini', 'ollama', 'llama', 'gguf', 'voice', 'mediapipe', 'yolo', 'integration', 'machine', 'ml'],
    content: [
      'Yes — Krishna has extensive hands-on experience integrating both cloud LLMs and offline on-device AI:',
      '• Enterprise (Aeologic Technologies — Associate Software Engineer): Architects AI-powered product capabilities including LLM integrations, voice pipelines, and RAG architectures.',
      '• AI Launch Path (Personal/Platform Project): Built FastAPI conversational voice assessment pipelines integrating Deepgram STT, OpenAI evaluation prompts/guardrails, and Edge TTS.',
      '• SkillJudge AI / AI Interview Platform: Engineered WebSocket pipelines streaming audio & MediaPipe computer-vision gaze/face proctoring, backed by Qdrant vector search, Celery workers, OpenAI, and Gemini.',
      '• Offline AI Assistant (github.com/onlykrishna/local_llms): Bridged Flutter with native C++ llama.cpp via Dart FFI to run quantized GGUF models air-gapped with ObjectBox local vector RAG and YOLOv8/ML Kit.',
    ].join('\n'),
    sourceLabel: 'Experience & Flagship AI Systems',
  },
  {
    id: 'technical-challenges',
    category: 'challenges',
    title: 'Main Technical Challenges Solved',
    keywords: ['challenge', 'challenges', 'hard', 'complex', 'problem', 'problems', 'solved', 'architecture', 'performance', 'latency'],
    content: [
      'Key verified engineering challenges Krishna has solved:',
      '• Air-Gapped On-Device Inference (Offline AI Assistant): Bridged Flutter to ARM64 C++ llama.cpp binaries via Dart FFI and built a mobile PDF chunking pipeline indexed in ObjectBox with sub-50ms local vector retrieval.',
      '• Low-Latency Voice & Real-Time Proctoring (ALP & SkillJudge AI): Combined streaming STT/TTS voice agents and client-side MediaPipe face/gaze proctoring over async FastAPI WebSockets without high video server bandwidth.',
      '• Reliable Wearable BLE Telemetry (LOTEW): Built Polar BLE byte-stream decoding, artifact outlier rejection, and offline batch sync queuing to prevent data loss on spotty connections.',
      '• Geospatial Matchmaking & Live Chat (Runmate & Lollipop): Engineered MongoDB $geoNear 2dsphere queries + Socket.IO offline-queued messaging + Geoflutterfire radius indexing across mobile clients.',
    ].join('\n'),
    sourceLabel: 'Case Study Architectures',
  },
  {
    id: 'education',
    category: 'education',
    title: 'Educational Background',
    keywords: ['education', 'degree', 'college', 'university', 'cgpa', 'btech', 'b.tech', 'chandigarh', 'cgc', 'landran', 'school', 'cbse', 'graduation'],
    content: [
      `• ${PORTFOLIO_PROFILE.education.degree} — ${PORTFOLIO_PROFILE.education.institution} (${PORTFOLIO_PROFILE.education.period})`,
      `  Academic Score: ${PORTFOLIO_PROFILE.education.score}`,
      `• ${PORTFOLIO_PROFILE.education.secondary}`,
    ].join('\n'),
    sourceLabel: 'Education Record',
  },
  {
    id: 'contact',
    category: 'contact',
    title: 'Contact, GitHub & Resume Links',
    keywords: ['contact', 'email', 'reach', 'hire', 'github', 'linkedin', 'resume', 'cv', 'pdf', 'website', 'domain', 'profile', 'link'],
    content: [
      `• Email: ${PORTFOLIO_PROFILE.email}`,
      `• Website: ${PORTFOLIO_PROFILE.website}`,
      `• GitHub: ${PORTFOLIO_PROFILE.github} (featuring local_llms, AI-Based-Interview-Platform, Flutter-AI-Chat-App, rungs, Sharma-Dental-Clinic)`,
      `• LinkedIn: ${PORTFOLIO_PROFILE.linkedin}`,
      `• Resume PDF: Available directly from the Hero/Navbar Download Resume button (${PORTFOLIO_PROFILE.resumeUrl})`,
    ].join('\n'),
    sourceLabel: 'Contact & Social Links',
  },
  {
    id: 'achievements',
    category: 'achievements',
    title: 'Certifications & Achievements',
    keywords: ['achievement', 'achievements', 'award', 'certificate', 'certification', 'nptel', 'aws', 'hackerrank', 'sih', 'hackathon', 'prize', 'play store'],
    content: achievements
      .map((a) => `• ${a.title} (${a.issuer}, ${a.dateOrYear}): ${a.description}`)
      .join('\n'),
    sourceLabel: 'Achievements & Certifications',
  },
  ...experiences.map((exp) => ({
    id: `exp-${exp.id}`,
    category: 'experience' as const,
    title: `${exp.role} at ${exp.company}`,
    keywords: [
      exp.role.toLowerCase(),
      exp.company.toLowerCase(),
      exp.type.toLowerCase(),
      exp.period.toLowerCase(),
      ...exp.technologies.map((t) => t.toLowerCase()),
      'work',
      'worked',
      'company',
      'job',
      'intern',
      'internship',
      'experience',
      'career',
    ],
    content: [
      `${exp.role} — ${exp.company} (${exp.period} · ${exp.location} · ${exp.type})`,
      ...exp.responsibilities.map((r) => `• ${r}`),
      `Technologies: ${exp.technologies.join(', ')}`,
    ].join('\n'),
    sourceLabel: `${exp.company} (${exp.period})`,
  })),
  ...projects.map((p) => ({
    id: `proj-${p.id}`,
    category: 'project' as const,
    title: p.title,
    keywords: [
      p.id.toLowerCase(),
      p.title.toLowerCase(),
      ...p.title.toLowerCase().split(/\s+/),
      p.category.toLowerCase(),
      ...p.technologies.map((t) => t.toLowerCase()),
      ...p.tags.map((t) => t.toLowerCase()),
      'project',
      'app',
      'built',
    ],
    content: [
      `${p.title} (${p.category}): ${p.overview}`,
      `Architecture: ${p.architecture}`,
      'Personal Contributions:',
      ...p.myContribution.slice(0, 4).map((c) => `• ${c}`),
      `Technologies: ${p.technologies.join(', ')}`,
      p.links.playStore
        ? `Play Store: ${p.links.playStore}`
        : p.links.live
        ? `Live URL: ${p.links.live}`
        : p.links.github
        ? `GitHub: ${p.links.github}`
        : '',
    ]
      .filter(Boolean)
      .join('\n'),
    sourceLabel: `Case Study ${p.number}: ${p.title}`,
  })),
];
