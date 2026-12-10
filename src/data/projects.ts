import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'ai-launch-path',
    number: '01',
    title: 'AI Launch Path (ALP)',
    category: 'AI Career Assessment & Interview Platform',
    tagline: 'Adaptive AI-driven technical evaluations with real-time conversational voice pipelines',
    role: 'AI Backend & Systems Engineer',
    outcome: 'Live in production at ailaunchpath.com with 6-tier voice evaluations & verified credentials.', // TODO: Add verified user/completion count from QUESTIONS.md
    flagship: true,
    tier: 'flagship',
    description: 'An AI-powered career assessment platform featuring progressive engineering assessments, conversational voice interviews, automated scoring, skill-gap analysis, and verified certificates.',
    overview: 'AI Launch Path is an end-to-end evaluation platform designed to assess software engineering candidates across six progressive difficulty tiers. Unlike static coding tests, it leverages conversational neural voice agents that dynamically ask follow-up questions, probe architectural decisions, and generate verified skill gap breakdowns.',
    problem: 'Traditional technical assessment platforms rely heavily on multiple-choice questions or isolated algorithmic puzzles that fail to test how engineers think, communicate, or explain trade-offs during live system design and coding discussions.',
    solution: 'Engineered a multi-modal assessment engine integrating low-latency speech-to-text, LLM-driven adaptive inquiry, neural voice synthesis, and real-time candidate scoring with actionable diagnostic reports.',
    keyFeatures: [
      'Six progressive engineering assessment levels from junior fundamentals to distributed systems',
      'Conversational voice interviews with bidirectional low-latency audio streaming',
      'Automated multidimensional AI evaluation scoring logic, problem-solving, and communication',
      'Automated skill-gap analysis with personalized learning roadmap recommendations',
      'Cryptographically verified digital assessment certificates',
      'Full authentication and subscription billing with Razorpay'
    ],
    myContribution: [
      'Architected the FastAPI backend services handling asynchronous interview sessions and candidate scoring',
      'Integrated Deepgram STT and Edge TTS into a continuous real-time audio pipeline',
      'Designed prompting hierarchies and evaluation guardrails with OpenAI models to minimize hallucinations and bias',
      'Built PostgreSQL and Supabase schemas for storing session transcripts, evaluations, and user progression state',
      'Implemented secure Razorpay payment gateway webhooks and user subscription entitlements'
    ],
    architecture: 'Built on FastAPI with asynchronous event loops. Audio streams are transcribed in near-real-time via Deepgram, passed through evaluation prompts powered by OpenAI, and synthesized via Edge TTS back to the browser. State persistence is managed through PostgreSQL via Supabase, with Razorpay managing subscription lifecycle webhooks.',
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'OpenAI API',
      'Deepgram',
      'Edge TTS',
      'Supabase',
      'Razorpay',
      'Docker'
    ],
    links: {
      live: 'https://www.ailaunchpath.com/',
    },
    visualType: 'ai-assessment',
    tags: ['AI / ML', 'Voice Agent', 'FastAPI', 'Supabase', 'Payments']
  },
  {
    id: 'ai-interview-platform',
    number: '02',
    title: 'AI Interview Platform',
    category: 'Autonomous Interview & Proctoring System',
    tagline: 'Autonomous resume-to-JD question generation and multi-modal proctoring system',
    role: 'Backend & Proctoring Pipeline Engineer',
    outcome: 'Live at skilljudgeai.com pairing FastAPI WebSockets, Qdrant RAG & MediaPipe vision.', // TODO: Add verified evaluation throughput from QUESTIONS.md
    flagship: true,
    tier: 'flagship',
    description: 'An AI interview system that matches resumes with job descriptions, generates adaptive questions, and produces structured candidate evaluations backed by multi-modal proctoring.',
    overview: 'SkillJudge AI is an autonomous interview engine that ingests job descriptions and candidate resumes, generates tailored behavioral and technical interview questions, conducts live voice evaluations, and runs concurrent computer vision proctoring to detect anomalies in real-time.',
    problem: 'Manual screening of technical applicants requires countless hours from senior engineers, while basic asynchronous video screening lacks interactive follow-ups and integrity verification.',
    solution: 'Designed a distributed microservice workflow using FastAPI, WebSockets, Celery, and MediaPipe that combines contextual RAG against candidate resumes with real-time audio-visual proctoring.',
    keyFeatures: [
      'Semantic Resume-to-Job Matching using vector embeddings and semantic search',
      'Adaptive conversational question generation adjusting difficulty dynamically based on candidate answers',
      'Real-time bi-directional WebSockets for low-latency voice and interaction flow',
      'Automated multi-criteria scorecard generation with exportable PDF and DOCX reports',
      'Comprehensive computer vision proctoring: face tracking, gaze estimation, multiple-face detection, and tab-switch monitoring',
      'Audio anomaly analysis to detect secondary background voices'
    ],
    myContribution: [
      'Engineered backend WebSocket pipelines in FastAPI handling simultaneous audio transcription and proctoring events',
      'Integrated MediaPipe computer vision models for client-side face and gaze detection without heavy server video bandwidth',
      'Configured Celery background workers backed by Redis to compile in-depth PDF/DOCX candidate evaluation reports asynchronously',
      'Implemented Qdrant vector database storage for resume chunk retrieval and role competency embeddings'
    ],
    architecture: 'React frontend streams audio and face telemetry over WebSockets to a FastAPI gateway. Audio is processed via Gemini and OpenAI LLMs for reasoning and follow-up generation. Heavy report generation tasks run on asynchronous Celery workers backed by Redis. Qdrant handles vector similarities.',
    technologies: [
      'FastAPI',
      'React',
      'WebSockets',
      'Celery',
      'Redis',
      'Qdrant',
      'OpenAI',
      'Gemini',
      'MediaPipe',
      'Python'
    ],
    links: {
      live: 'https://skilljudgeai.com/',
    },
    visualType: 'ai-proctoring',
    tags: ['Computer Vision', 'WebSockets', 'Celery', 'Qdrant', 'RAG']
  },
  {
    id: 'offline-ai-assistant',
    number: '03',
    title: 'Offline AI Assistant',
    category: 'On-Device AI, RAG & Computer Vision',
    tagline: 'Zero-cloud, privacy-first mobile AI assistant with local LLMs and embedded vector search',
    role: 'Solo Mobile & On-Device AI Developer',
    outcome: 'Open-source air-gapped GGUF + ObjectBox vector RAG running locally via Dart FFI.', // TODO: Add device benchmark tokens/sec from QUESTIONS.md
    flagship: true,
    tier: 'flagship',
    description: 'An offline-first mobile assistant combining local language-model inference, document-based retrieval, and computer vision directly on the device.',
    overview: 'An ambitious mobile engineering project demonstrating state-of-the-art on-device artificial intelligence. The app operates completely without internet connectivity, running quantized GGUF models directly on device silicon while executing on-device RAG over local documents.',
    problem: 'Cloud-based AI assistants require continuous internet access, introduce latency, and compromise sensitive personal documents and enterprise data privacy.',
    solution: 'Engineered a unified Flutter mobile application integrating native C++ llama.cpp bindings, ObjectBox on-device vector database, and edge computer vision models for an entirely air-gapped AI experience.',
    keyFeatures: [
      'On-device local LLM inference running 4-bit/8-bit quantized GGUF models via llama.cpp',
      'High-speed local vector search with on-device embedding generation',
      'Document-based RAG allowing direct chat with user-provided PDF files with cited excerpts',
      'Edge computer vision with YOLOv8 and ML Kit for offline object detection and OCR text extraction',
      'Offline speech synthesis and local voice command processing',
      'System-wide floating overlay interface for immediate context access across other apps'
    ],
    myContribution: [
      'Bridged Flutter with native C++ llama.cpp using Dart FFI to achieve low-overhead token generation on mobile CPUs/GPUs',
      'Implemented ObjectBox local vector storage to index document chunks and retrieve embeddings with sub-50ms latency',
      'Built custom PDF parser and chunking pipeline capable of processing multi-hundred-page documents on mobile memory budgets',
      'Integrated YOLOv8 and Google ML Kit for real-time camera object labeling and text extraction'
    ],
    architecture: 'Dart FFI bridges Flutter to optimized C++ llama.cpp binaries compiled for ARM64. Text extracted from local documents is chunked, embedded via a mobile-optimized embedding model, and indexed in ObjectBox vector store. Camera feeds are processed via YOLOv8 and ML Kit.',
    technologies: [
      'Flutter',
      'Dart',
      'Dart FFI',
      'llama.cpp',
      'GGUF',
      'ObjectBox',
      'YOLOv8',
      'Google ML Kit'
    ],
    links: {
      github: 'https://github.com/onlykrishna/local_llms',
    },
    visualType: 'on-device-ai',
    tags: ['On-Device AI', 'Flutter', 'llama.cpp', 'ObjectBox', 'YOLOv8']
  },
  {
    id: 'dhun-musicals',
    number: 'C1',
    title: 'Dhun Musicals',
    category: 'E-Commerce & Music Education Platform',
    tagline: 'Concert-grade Indian bamboo flutes (Bansuri) e-commerce & live learning platform',
    role: 'Full-Stack Web Developer',
    outcome: 'Live global storefront & booking portal (dhunmusicals.com) with interactive pitch previews.',
    flagship: false,
    tier: 'client',
    description: 'A live e-commerce platform and learning management ecosystem for concert-quality Indian bamboo flutes tuned to 440Hz, featuring audio scales, interactive course enrollments, and global shipping.',
    overview: 'Dhun Musicals is a production e-commerce and education portal serving flute students and professional musicians worldwide. It combines high-fidelity audio demonstrations of hand-crafted Assam bamboo bansuris with live Sunday online course enrollment and automated inventory.',
    problem: 'Musical instruments require precise acoustic verification that standard e-commerce templates fail to communicate, while music students lack a streamlined way to combine instrument acquisition with live masterclass instruction.',
    solution: 'Designed and built a responsive, high-performance web platform featuring acoustic audio previews, dynamic course scheduling, secure multi-currency checkouts, and automated dispatch workflows.',
    keyFeatures: [
      'Concert-quality Assam bamboo bansuri product catalog tuned accurately to 440Hz standard',
      'Embedded audio player previews allowing buyers to audition instrument pitch and tonal quality',
      'Live Sunday bansuri course booking and student onboarding management',
      'End-to-end checkout pipeline with cart state persistence and discount management',
      'Automated email notifications and digital invoice generation upon successful payment',
      'Mobile-first responsive UX with sub-second page transitions'
    ],
    myContribution: [
      'Architected and developed the complete web platform from initial layout to production deployment',
      'Implemented audio player integration with cross-browser mobile playback compatibility',
      'Engineered secure payment gateway checkout flows and automated transactional receipts',
      'Optimized Core Web Vitals, asset compression, and technical SEO driving top organic search visibility'
    ],
    architecture: 'Built with modern full-stack web standards, CDN-cached media assets for instant audio sample streaming, secure payment webhooks, and structured schema markup for rich e-commerce Google search snippets.',
    technologies: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Tailwind CSS',
      'Payment Gateway',
      'Web Audio APIs',
      'SEO Architecture'
    ],
    links: {
      live: 'https://dhunmusicals.com/',
    },
    visualType: 'ecommerce-audio',
    tags: ['E-Commerce', 'Audio Web API', 'Full-Stack', 'Payments', 'Live Production']
  },
  {
    id: 'scalvicon',
    number: 'C2',
    title: 'Scalvicon',
    category: 'Digital Engineering & Web Solutions',
    tagline: 'Performance-focused web solutions & digital growth engines for SMEs and emerging brands',
    role: 'Frontend & SEO Engineer',
    outcome: 'Live digital agency platform (scalvicon.in) built with modular TypeScript & schema markup.',
    flagship: false,
    tier: 'client',
    description: 'A digital engineering agency platform delivering performance-focused, SEO-optimized web solutions for growing businesses and enterprises.',
    overview: 'Scalvicon is a live digital engineering platform providing bespoke software and web development services to SMEs, built around Core Web Vitals optimization, semantic SEO structure, and modular components.',
    problem: 'Emerging brands and SMEs frequently struggle with bloated, slow CMS sites that score poorly on Core Web Vitals and fail to convert visitors into qualified leads.',
    solution: 'Engineered a lightweight React + TypeScript + Tailwind architecture with strict asset optimization, accessible UI components, and technical SEO optimization.',
    keyFeatures: [
      'Core Web Vitals optimization with lightweight asset delivery and minimal bundle overhead',
      'Conversion-centered visual hierarchy and tailored service blueprints',
      'On-page and technical SEO with structured JSON-LD schemas',
      'Responsive, accessible UI adhering to semantic web standards across breakpoints',
      'Modular React + TypeScript component library supporting rapid client rollouts'
    ],
    myContribution: [
      'Engineered the core digital platform architecture and responsive UI/UX system',
      'Implemented strict bundle splitting and image compression optimizations',
      'Configured automated deployment pipelines and structured meta graph tags for social sharing',
      'Designed service offering blueprints and interactive lead inquiry flows'
    ],
    architecture: 'Built with modern component architectures, utility-first styling with Tailwind CSS, pre-rendered static assets, and edge deployment for worldwide low-latency delivery.',
    technologies: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'Technical SEO',
      'Performance Optimization'
    ],
    links: {
      live: 'https://scalvicon.in/',
    },
    visualType: 'web-solutions',
    tags: ['Web Architecture', 'SEO & Performance', 'React', 'TypeScript', 'Client Systems']
  },
  {
    id: 'lollipop',
    number: '04',
    title: 'Lollipop',
    category: 'Hyperlocal Social & Event Discovery',
    tagline: 'Hyperlocal social app connecting communities with real-time discovery and events',
    role: 'Flutter Mobile Engineer',
    outcome: 'Published production app on Google Play with Geoflutterfire proximity feeds & EN/DE locales.', // TODO: Add Play Store installs/rating from QUESTIONS.md
    flagship: true,
    tier: 'flagship',
    description: 'A cross-platform social application for discovering nearby events, participating in interest-based communities, and interacting with local creators.',
    overview: 'Lollipop helps users explore what is happening immediately around them through geospatial queries, community discussions, and real-time event ticketing.',
    problem: 'Social networks isolate users into global algorithmic feeds rather than facilitating real-world, proximate community connections and neighborhood gatherings.',
    solution: 'Built a fluid, responsive Flutter application connected to Firebase Cloud Functions and Geoflutterfire for sub-kilometer geospatial event feeds.',
    keyFeatures: [
      'Location-based event discovery within custom radius filters',
      'Interest-based community discussion groups and moderation tooling',
      'Real-time feed updates with optimistic UI updates and caching',
      'Multi-provider authentication (Google, Apple, Phone)',
      'Rich push notifications and deep linking directly into events',
      'Full localization supporting English and German'
    ],
    myContribution: [
      'Built production UI components with responsive layouts across iOS and Android devices',
      'Implemented Geoflutterfire queries and Google Maps clustering for smooth geospatial rendering',
      'Engineered multi-language support (English & German) with dynamic locale switching',
      'Published and maintained the production application on the Google Play Store'
    ],
    architecture: 'Flutter frontend with Clean Architecture principles. Firebase Cloud Firestore powers the real-time database with Geoflutterfire index hashes. Cloud Functions handle notifications and scheduled event status changes.',
    technologies: [
      'Flutter',
      'Dart',
      'Firebase Firestore',
      'Cloud Functions',
      'Google Maps API',
      'Geoflutterfire',
      'GetX'
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.lollipop.mobile&pli=1',
    },
    visualType: 'social-map',
    tags: ['Flutter', 'Google Play', 'Firebase', 'Geo-spatial', 'Clean Architecture']
  },
  {
    id: 'runmate',
    number: '05',
    title: 'Runmate',
    category: 'Social Running & Matchmaking',
    tagline: 'Fitness matchmaking application connecting runners through real-time geospatial pairing',
    role: 'Mobile & Node.js Backend Engineer',
    outcome: 'Published on Google Play pairing MongoDB $geoNear matching with Socket.IO live chat on AWS.', // TODO: Add active runner metric from QUESTIONS.md
    flagship: true,
    tier: 'flagship',
    description: 'A social fitness application connecting runners through location-based matching, scheduled workout sessions, and interactive group activities.',
    overview: 'Runmate bridges solitary running workouts with community accountability. Runners match based on pace preferences, geographical proximity, and training goals.',
    problem: 'Finding running partners with compatible schedules, fitness paces, and proximate routes is challenging without dedicated matchmaking algorithms.',
    solution: 'Developed a Flutter mobile application paired with a Node.js/Express backend, Socket.IO real-time chat, and MongoDB geospatial indexes.',
    keyFeatures: [
      'Location-based runner matching filtered by average pace and distance targets',
      'Workout route discovery and community running meetup scheduling',
      'One-to-one and group running sessions with RSVP tracking',
      'Real-time WebSocket chat using Socket.IO with typing indicators and read receipts',
      'JWT token refresh rotation for seamless authentication persistence',
      'In-app purchase workflows and fitness premium tier features'
    ],
    myContribution: [
      'Designed and developed the Flutter cross-platform client with clean state management',
      'Implemented Node.js and Express RESTful endpoints with MongoDB $geoNear aggregation queries',
      'Built persistent WebSocket messaging infrastructure with offline message queuing',
      'Handled deployment to AWS EC2 and Google Play Store submission'
    ],
    architecture: 'Flutter mobile client communicating over HTTPS REST and Socket.IO to an Express.js backend hosted on AWS. MongoDB with 2dsphere indexes handles geospatial radius calculations.',
    technologies: [
      'Flutter',
      'Dart',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'AWS',
      'Google Maps'
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.run.mate.app',
    },
    visualType: 'fitness-run',
    tags: ['Flutter', 'Node.js', 'Socket.IO', 'MongoDB', 'AWS', 'Google Play']
  },
  {
    id: 'lotew',
    number: '06',
    title: 'LOTEW',
    category: 'IoT & Biometric Monitoring',
    tagline: 'Wearable-integrated platform for real-time athlete biometric telemetry and HRV analytics',
    role: 'BLE & Telemetry Engineer',
    outcome: 'In active development — Polar BLE stream decoding synced to FastAPI & PostgreSQL.',
    flagship: true,
    tier: 'flagship',
    statusBadge: 'In development',
    description: 'A wearable-integrated platform for collecting, processing, and monitoring athlete biometric and motion data in high-performance environments.',
    overview: 'LOTEW connects directly to medical-grade Polar BLE sensors to monitor physiological stress, Heart Rate Variability (HRV), and training loads with low-latency visualization.',
    problem: 'Athletes and coaches need actionable physiological feedback during rigorous physical training, but generic fitness trackers lack real-time continuous raw telemetry and adaptive baseline computation.',
    solution: 'Engineered a specialized Flutter mobile client with Bluetooth Low Energy (BLE) drivers feeding telemetry into a high-throughput FastAPI and PostgreSQL backend.',
    keyFeatures: [
      'Real-time biometric telemetry streaming at sub-second frequency',
      'Polar wearable BLE integration with automated device reconnection protocols',
      'Sensor signal validation and outlier rejection filters',
      'Resilient offline batch synchronization ensuring zero data loss during connectivity drops',
      'Heart Rate Variability (HRV) processing and adaptive physiological baseline calculations',
      'Live coach dashboard for simultaneous multi-athlete session telemetry'
    ],
    myContribution: [
      'Engineered the BLE communication layer in Flutter handling Polar Verity Sense and H10 byte streams',
      'Created custom signal validation algorithms to discard movement artifacts and packet loss jitter',
      'Implemented resilient local cache queuing with automatic batch sync on network reconnection',
      'Built FastAPI endpoints and containerized the backend services with Docker'
    ],
    architecture: 'BLE streams from Polar wearable sensors are decoded on the Flutter mobile client, buffered locally during offline intervals, and synced over HTTPS to a FastAPI backend backed by PostgreSQL and containerized via Docker.',
    technologies: [
      'Flutter',
      'Python',
      'FastAPI',
      'Polar BLE SDK',
      'PostgreSQL',
      'Docker',
      'Time-Series Analytics'
    ],
    links: {
      // TODO: Add dedicated public GitHub repository or technical write-up URL once published (tracked in QUESTIONS.md)
    },
    visualType: 'iot-telemetry',
    tags: ['IoT', 'BLE', 'Python', 'FastAPI', 'Biometrics', 'Docker']
  }
];
