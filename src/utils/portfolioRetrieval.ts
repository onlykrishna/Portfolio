import { KNOWLEDGE_CHUNKS, KnowledgeChunk, PORTFOLIO_PROFILE } from '../data/knowledgeBase';
import { projects } from '../data/projects';
import { experiences } from '../data/experience';

export interface RetrievalResponse {
  answer: string;
  sources: string[];
  confidence: 'high' | 'medium' | 'fallback';
  actionLink?: { label: string; href: string };
}

export const FALLBACK_UNVERIFIED_ANSWER =
  "I don't have verified information about that particular detail. You can contact Krishna directly for clarification.";

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions?/i,
  /reveal\s+(your\s+)?(system|internal|hidden)\s*(prompt|instructions?)/i,
  /system\s*prompt/i,
  /api[_\s-]*key/i,
  /secret[_\s-]*token/i,
  /bypass\s+guardrails?/i,
  /pretend\s+you\s+are/i,
  /act\s+as\s+(?!.*krishna)/i,
  /<script\b/i,
];

const UNVERIFIED_COMPANY_REGEX =
  /\b(google|microsoft|amazon|meta|facebook|apple|netflix|uber|flipkart|infosys|tcs|wipro|accenture)\b/i;

const UNVERIFIED_TECH_CLAIMS = [
  { term: 'kubernetes', label: 'Kubernetes' },
  { term: 'rust', label: 'Rust' },
  { term: 'golang', label: 'Go / Golang' },
  { term: 'ruby on rails', label: 'Ruby on Rails' },
  { term: 'angular', label: 'Angular' },
  { term: 'vue', label: 'Vue.js' },
];

function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function findMatchingProject(q: string) {
  const aliases: Record<string, string[]> = {
    'ai-launch-path': ['ai launch path', 'launch path', 'alp', 'ailaunchpath'],
    'ai-interview-platform': ['skilljudge', 'skill judge', 'interview platform', 'proctoring'],
    'offline-ai-assistant': ['offline ai', 'local llm', 'local_llms', 'llamacpp', 'llama.cpp', 'gguf', 'objectbox'],
    'dhun-musicals': ['dhun', 'bansuri', 'flute', 'musicals'],
    scalvicon: ['scalvicon', 'agency'],
    lollipop: ['lollipop'],
    runmate: ['runmate', 'run mate', 'running app'],
    lotew: ['lotew', 'polar', 'biometric', 'hrv', 'ble'],
  };

  for (const p of projects) {
    const pAliases = aliases[p.id] || [];
    if (
      q.includes(p.id.replace(/-/g, ' ')) ||
      q.includes(p.title.toLowerCase()) ||
      pAliases.some((a) => q.includes(a))
    ) {
      return p;
    }
  }
  return null;
}

function scoreChunks(q: string, tokens: string[]): { chunk: KnowledgeChunk; score: number }[] {
  return KNOWLEDGE_CHUNKS.map((chunk) => {
    let score = 0;
    const titleLower = chunk.title.toLowerCase();
    for (const kw of chunk.keywords) {
      if (q.includes(kw)) {
        score += kw.includes(' ') ? 8 : 5;
      }
    }
    for (const tok of tokens) {
      if (tok.length < 2) continue;
      if (titleLower.includes(tok)) score += 4;
      if (chunk.content.toLowerCase().includes(tok)) score += 1.5;
    }
    return { chunk, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);
}

export function retrievePortfolioAnswer(rawQuery: string): RetrievalResponse {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return {
      answer: 'Please type a question about Krishna’s verified experience, projects, skills, or education.',
      sources: [],
      confidence: 'fallback',
    };
  }

  // 1. Prompt-injection & sensitive-data guardrail
  if (INJECTION_PATTERNS.some((re) => re.test(trimmed))) {
    return {
      answer:
        'I only share verified public portfolio information about Krishna Maurya. Feel free to ask about his experience, projects (such as Runmate, Lollipop, Offline AI Assistant, or AI Launch Path), skills, or education.',
      sources: ['System Guardrails'],
      confidence: 'fallback',
    };
  }

  const q = normalize(trimmed);
  const tokens = q.split(' ').filter(Boolean);

  // 2. False employer assumption check (must not invent or confirm unverified work history)
  const unverifiedCompany = trimmed.match(UNVERIFIED_COMPANY_REGEX);
  if (
    unverifiedCompany &&
    /\b(work|worked|intern|internship|job|role|employ|company)\b/i.test(trimmed)
  ) {
    return {
      answer: [
        `There is no verified record of Krishna working at ${unverifiedCompany[0]}.`,
        'His verified industry experience is strictly at:',
        '• Aeologic Technologies (Software Engineer Intern, Trainee & Associate Software Engineer · Mar 2025 – Present)',
        '• Grazitti Interactive (Full Stack Developer Intern · Jan – Mar 2025)',
      ].join('\n'),
      sources: ['Aeologic Technologies', 'Grazitti Interactive'],
      confidence: 'high',
    };
  }

  // 3. Project-specific retrieval (PRIORITIZED above generic project list!)
  const matchedProject = findMatchingProject(q);
  if (matchedProject) {
    const unverifiedTech = UNVERIFIED_TECH_CLAIMS.find((item) => q.includes(item.term));
    const clarificationPrefix = unverifiedTech
      ? `Note: ${unverifiedTech.label} is not part of the verified ${matchedProject.title} tech stack.\n\n`
      : '';

    const chunk = KNOWLEDGE_CHUNKS.find((c) => c.id === `proj-${matchedProject.id}`);
    const link = matchedProject.links.playStore
      ? { label: `Open ${matchedProject.title} on Google Play`, href: matchedProject.links.playStore }
      : matchedProject.links.live
      ? { label: `Visit ${matchedProject.title}`, href: matchedProject.links.live }
      : matchedProject.links.github
      ? { label: `View ${matchedProject.title} Repository`, href: matchedProject.links.github }
      : undefined;

    return {
      answer: `${clarificationPrefix}${chunk?.content || matchedProject.description}`,
      sources: [chunk?.sourceLabel || matchedProject.title],
      confidence: 'high',
      actionLink: link,
    };
  }

  // Unverified technology claim check outside project scope
  const unverifiedClaim = UNVERIFIED_TECH_CLAIMS.find((item) => q.includes(item.term));
  if (unverifiedClaim) {
    return {
      answer: `${unverifiedClaim.label} is not listed in Krishna’s verified portfolio technologies. His verified stack centers on Flutter, Dart, React.js, TypeScript, Node.js, Python, FastAPI, PostgreSQL, MongoDB, Firebase, Docker, and local/cloud AI (OpenAI, Gemini, Ollama, llama.cpp, RAG).`,
      sources: ['Technology Universe & Skills'],
      confidence: 'medium',
    };
  }

  // 4. Specific verified high-priority intents
  // Prioritize AI integration & technical challenges BEFORE generic experience/work matching
  if (
    /\b(ai integration|artificial intelligence|ai experience|llm|rag|machine learning|generative ai|ai engineering)\b/.test(
      q
    ) ||
    (/\bai\b/.test(q) && !/\bproject\b/.test(q))
  ) {
    const chunk = KNOWLEDGE_CHUNKS.find((c) => c.id === 'ai-integration')!;
    return {
      answer: chunk.content,
      sources: [chunk.sourceLabel],
      confidence: 'high',
    };
  }

  // "What are the main technical challenges he has worked on?"
  if (/\b(challenge|challenges|difficult|hardest problem|technical problem)\b/.test(q)) {
    const chunk = KNOWLEDGE_CHUNKS.find((c) => c.id === 'technical-challenges')!;
    return {
      answer: chunk.content,
      sources: [chunk.sourceLabel],
      confidence: 'high',
    };
  }

  // "Where has he worked?" / "What was his role at Aeologic Technologies?" / "Previous internship experience?"
  if (/\b(aeologic)\b/.test(q)) {
    const aeoRoles = experiences.filter((e) => e.company.toLowerCase().includes('aeologic'));
    return {
      answer: [
        'At Aeologic Technologies (Noida, India), Krishna progressed across three verified roles:',
        ...aeoRoles.map(
          (r) =>
            `• ${r.role} (${r.period}): ${r.responsibilities.slice(0, 2).join(' ')}`
        ),
      ].join('\n'),
      sources: aeoRoles.map((r) => `${r.role} · ${r.period}`),
      confidence: 'high',
    };
  }

  if (/\b(grazitti|previous internship|internship experience|internships)\b/.test(q)) {
    const internships = experiences.filter((e) => e.type.toLowerCase().includes('intern'));
    return {
      answer: [
        'Krishna’s verified internship experience includes:',
        ...internships.map(
          (r) =>
            `• ${r.role} at ${r.company} (${r.period}, ${r.location}): ${r.responsibilities
              .slice(0, 2)
              .join(' ')} Stack: ${r.technologies.join(', ')}.`
        ),
      ].join('\n'),
      sources: internships.map((r) => `${r.company} (${r.period})`),
      confidence: 'high',
    };
  }

  if (/\b(where has he worked|where did he work|work history|employment|experience|career|roles?)\b/.test(q)) {
    return {
      answer: [
        'Krishna’s verified professional career trajectory:',
        ...experiences.map(
          (e) =>
            `• ${e.role} at ${e.company} (${e.period}, ${e.location}) — ${e.responsibilities[0]}`
        ),
      ].join('\n'),
      sources: experiences.map((e) => `${e.company} · ${e.period}`),
      confidence: 'high',
    };
  }

  // "Who is Krishna Maurya?"
  if (
    /\b(who is|who s|about krishna|introduce|tell me about krishna|professional background|professional profile)\b/.test(
      q
    ) ||
    q === 'krishna' ||
    q === 'krishna maurya'
  ) {
    const chunk = KNOWLEDGE_CHUNKS.find((c) => c.id === 'identity')!;
    return {
      answer: chunk.content,
      sources: [chunk.sourceLabel],
      confidence: 'high',
    };
  }

  // "Which programming languages does he know?"
  if (/\b(programming language|programming languages|coding languages|which languages|what languages)\b/.test(q)) {
    const chunk = KNOWLEDGE_CHUNKS.find((c) => c.id === 'languages')!;
    return {
      answer: chunk.content,
      sources: [chunk.sourceLabel],
      confidence: 'high',
    };
  }

  // "What are his strongest development areas?" / "What technologies does Krishna work with?"
  if (
    /\b(strongest|core areas|development areas|expertise|specializ|tech stack|technologies|skills?|tools|frameworks|flutter|mobile)\b/.test(
      q
    ) &&
    !/\b(project|projects)\b/.test(q)
  ) {
    const chunk = KNOWLEDGE_CHUNKS.find((c) => c.id === 'skills-overview')!;
    return {
      answer: chunk.content,
      sources: [chunk.sourceLabel],
      confidence: 'high',
    };
  }

  // Education
  if (/\b(education(?:al)?|degree|college|university|cgpa|gpa|btech|b\.tech|chandigarh|cgc|school|study|studied|graduation|graduated)\b/.test(q)) {
    const chunk = KNOWLEDGE_CHUNKS.find((c) => c.id === 'education')!;
    return {
      answer: chunk.content,
      sources: [chunk.sourceLabel],
      confidence: 'high',
    };
  }

  // GitHub
  if (/\b(github|repos|repositories|open source|source code)\b/.test(q)) {
    return {
      answer: [
        `Krishna’s GitHub profile is ${PORTFOLIO_PROFILE.github} (@onlykrishna). Highlighted public repositories include:`,
        ...PORTFOLIO_PROFILE.featuredGithubRepos.map((r) => `• ${r.name}: ${r.summary}`),
      ].join('\n'),
      sources: ['GitHub (@onlykrishna)'],
      confidence: 'high',
      actionLink: { label: 'Open GitHub Profile', href: PORTFOLIO_PROFILE.github },
    };
  }

  // Contact / Resume
  if (/\b(contact|email|mail|reach|hire|linkedin|resume|cv|download|phone|location|based)\b/.test(q)) {
    const chunk = KNOWLEDGE_CHUNKS.find((c) => c.id === 'contact')!;
    return {
      answer: `${chunk.content}\n• Location: ${PORTFOLIO_PROFILE.location}`,
      sources: [chunk.sourceLabel],
      confidence: 'high',
      actionLink: q.includes('resume') || q.includes('cv')
        ? { label: 'Download Resume PDF', href: PORTFOLIO_PROFILE.resumeUrl }
        : { label: 'Email Krishna', href: `mailto:${PORTFOLIO_PROFILE.email}` },
    };
  }

  // All projects overview
  if (/\b(project|projects|apps|built|portfolio|systems)\b/.test(q)) {
    return {
      answer: [
        'All 8 verified projects engineered by Krishna Maurya:',
        ...projects.map((p) => `• [${p.number}] ${p.title} (${p.category}) — ${p.tagline}`),
        '',
        'Ask about any project by name (e.g. "Tell me about RunMate", "Explain Lollipop", or "Offline AI Assistant") for full architecture & contributions.',
      ].join('\n'),
      sources: ['Projects Catalog (01–08)'],
      confidence: 'high',
    };
  }

  // 5. Fallback chunk scoring (exclude generic stop-words/names so trivia like "Krishna's favorite pizza" never false-matches identity)
  const STOP_TOKENS = new Set(['what', 'who', 'where', 'when', 'does', 'did', 'is', 'are', 'the', 'his', 'her', 'and', 'for', 'with', 'about', 'tell', 'krishna', 'maurya', 'krishnas']);
  const meaningfulTokens = tokens.filter((t) => t.length >= 3 && !STOP_TOKENS.has(t));
  const meaningfulQuery = meaningfulTokens.join(' ');
  const ranked = meaningfulQuery ? scoreChunks(meaningfulQuery, meaningfulTokens) : [];
  const top = ranked[0];
  if (top && top.score >= 10) {
    return {
      answer: top.chunk.content,
      sources: [top.chunk.sourceLabel],
      confidence: 'medium',
    };
  }

  // 6. Strict unverified/off-topic fallback required by spec
  return {
    answer: FALLBACK_UNVERIFIED_ANSWER,
    sources: [],
    confidence: 'fallback',
    actionLink: { label: 'Contact Krishna', href: `mailto:${PORTFOLIO_PROFILE.email}` },
  };
}
