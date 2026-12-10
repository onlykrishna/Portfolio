import React, { useEffect, useMemo, useState } from 'react';
import { Github, GitBranch, ExternalLink, RefreshCw, AlertCircle } from 'lucide-react';
import { MotionLevel } from '../../hooks/useTheme';
import { Reveal, SplitTextReveal, StaggerContainer, StaggerItem } from '../../components/Motion/MotionPrimitives';

interface GitHubSectionProps {
  motionLevel: MotionLevel;
}

interface RepoSummary {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  pushed_at: string;
  topics?: string[];
  stargazers_count: number;
  fork: boolean;
}

interface CachedPayload {
  timestamp: number;
  publicReposCount: number;
  followers: number;
  repos: RepoSummary[];
}

const CACHE_KEY = 'km-github-onlykrishna-v1';
const CACHE_TTL_MS = 30 * 60 * 1000;

const VERIFIED_FALLBACK_REPOS: RepoSummary[] = [
  { id: 1, name: 'local_llms', description: 'Offline-first Flutter AI assistant powered by Ollama & llama.cpp with three-tier RAG, ObjectBox embeddings, and Clean Architecture.', language: 'Dart', html_url: 'https://github.com/onlykrishna/local_llms', homepage: null, pushed_at: '2026-07-20T00:00:00Z', topics: ['flutter', 'dart', 'ollama', 'rag'], stargazers_count: 0, fork: false },
  { id: 2, name: 'AI-Based-Interview-Platform', description: 'Adaptive AI interview platform with Flutter mobile client, real-time voice pipeline, Socket.IO backend, and Python resume parser.', language: 'Dart', html_url: 'https://github.com/onlykrishna/AI-Based-Interview-Platform', homepage: null, pushed_at: '2026-04-25T00:00:00Z', topics: ['flutter', 'nodejs', 'socket-io', 'python'], stargazers_count: 0, fork: false },
  { id: 3, name: 'Flutter-AI-Chat-App', description: 'Cross-platform Flutter AI chat and PDF RAG app with Firebase Phone OTP auth, multi-provider LLMs, and document citations.', language: 'Dart', html_url: 'https://github.com/onlykrishna/Flutter-AI-Chat-App', homepage: null, pushed_at: '2026-06-02T00:00:00Z', topics: ['flutter', 'firebase', 'rag'], stargazers_count: 0, fork: false },
  { id: 4, name: 'aiModelAnonymousAuth', description: 'Offline-first Flutter AI model explorer with Clean Architecture, BLoC, GoRouter, Firebase Anonymous Auth, RTDB, and Groq chat.', language: 'Dart', html_url: 'https://github.com/onlykrishna/aiModelAnonymousAuth', homepage: null, pushed_at: '2026-04-22T00:00:00Z', topics: ['flutter', 'bloc', 'clean-architecture'], stargazers_count: 0, fork: false },
  { id: 5, name: 'rungs', description: 'Full-stack career networking, storytelling, and job-tracking web platform built with React, TypeScript, Zustand, dnd-kit, and Firebase.', language: 'TypeScript', html_url: 'https://github.com/onlykrishna/rungs', homepage: null, pushed_at: '2026-07-11T00:00:00Z', topics: ['react', 'typescript', 'firebase'], stargazers_count: 0, fork: false },
  { id: 6, name: 'Sharma-Dental-Clinic', description: 'Next.js and TypeScript dental clinic platform with online appointment booking, doctor profiles, FAQ/blog hubs, and admin gate.', language: 'TypeScript', html_url: 'https://github.com/onlykrishna/Sharma-Dental-Clinic', homepage: 'https://sharma-dental-clinic-official.vercel.app', pushed_at: '2026-03-26T00:00:00Z', topics: ['nextjs', 'typescript', 'firebase'], stargazers_count: 0, fork: false },
];

export const GitHubSection: React.FC<GitHubSectionProps> = ({ motionLevel }) => {
  const [repos, setRepos] = useState<RepoSummary[]>([]);
  const [publicCount, setPublicCount] = useState<number>(17);
  const [loading, setLoading] = useState<boolean>(true);
  const [statusNote, setStatusNote] = useState<'live' | 'cached' | 'fallback'>('live');
  const [langFilter, setLangFilter] = useState<string>('All');

  const fetchGitHubData = async (bypassCache = false) => {
    setLoading(true);
    try {
      if (!bypassCache) {
        const raw = window.localStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as CachedPayload;
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.repos.length > 0) {
            setRepos(parsed.repos);
            setPublicCount(parsed.publicReposCount);
            setStatusNote('cached');
            setLoading(false);
            return;
          }
        }
      }

      const [userResp, reposResp] = await Promise.all([
        fetch('https://api.github.com/users/onlykrishna', { headers: { Accept: 'application/vnd.github+json' } }),
        fetch('https://api.github.com/users/onlykrishna/repos?per_page=100&sort=pushed', { headers: { Accept: 'application/vnd.github+json' } }),
      ]);

      if (!userResp.ok || !reposResp.ok) {
        throw new Error(`GitHub API ${userResp.status}/${reposResp.status}`);
      }

      const userJson = await userResp.json();
      const reposJson = (await reposResp.json()) as RepoSummary[];
      const curated = reposJson
        .filter((r) => !r.fork && r.name !== 'onlykrishna')
        .slice(0, 9);

      const payload: CachedPayload = {
        timestamp: Date.now(),
        publicReposCount: userJson.public_repos ?? curated.length,
        followers: userJson.followers ?? 0,
        repos: curated,
      };
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
      setRepos(curated);
      setPublicCount(payload.publicReposCount);
      setStatusNote('live');
    } catch {
      setRepos(VERIFIED_FALLBACK_REPOS);
      setStatusNote('fallback');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHubData(false);
  }, []);

  const languages = useMemo(() => {
    const set = new Set<string>(['All']);
    repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return Array.from(set);
  }, [repos]);

  const filtered = useMemo(
    () => (langFilter === 'All' ? repos : repos.filter((r) => r.language === langFilter)),
    [repos, langFilter]
  );

  return (
    <section
      id="github"
      className="py-20 sm:py-28 bg-[var(--bg-primary)]/82 relative border-t border-[var(--border-subtle)] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal motionLevel={motionLevel} className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              04 // Open Source
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
              <SplitTextReveal text="Open Source & GitHub." motionLevel={motionLevel} />
            </h2>
            <p className="text-base text-[var(--text-secondary)] max-w-2xl">
              Synced from <code className="font-mono text-xs text-[var(--accent-ink)]">api.github.com/users/onlykrishna</code> with 30-minute client caching and rate-limit fallback.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1.5 rounded-xl glass-surface border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)]">
              {publicCount} Public Repos ·{' '}
              <span className="text-[var(--accent-ink)] font-semibold">
                {statusNote === 'live' ? 'Live API' : statusNote === 'cached' ? 'Cached (30m)' : 'Verified Snapshot'}
              </span>
            </span>

            <button
              type="button"
              onClick={() => fetchGitHubData(true)}
              aria-label="Sync GitHub repositories"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] text-xs font-mono text-[var(--text-primary)] transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[var(--accent-ink)] ${loading ? 'animate-spin' : ''}`} />
              <span>Sync</span>
            </button>

            <a
              href="https://github.com/onlykrishna"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold transition-all"
            >
              <Github className="w-3.5 h-3.5" />
              <span>@onlykrishna</span>
            </a>
          </div>
        </Reveal>

        {statusNote === 'fallback' && (
          <div className="mb-6 p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] flex items-center gap-2.5 text-xs font-mono text-[var(--text-secondary)]">
            <AlertCircle className="w-4 h-4 text-[var(--accent-ink)] shrink-0" />
            <span>GitHub API rate limit or offline mode detected — showing verified repository snapshot.</span>
          </div>
        )}

        {/* Language Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 mb-8">
          {languages.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLangFilter(lang)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                langFilter === lang
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                  : 'bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Repository Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-44 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-5 animate-pulse space-y-3"
              >
                <div className="h-4 w-1/2 rounded bg-[var(--bg-secondary)]" />
                <div className="h-3 w-full rounded bg-[var(--bg-secondary)]" />
                <div className="h-3 w-4/5 rounded bg-[var(--bg-secondary)]" />
              </div>
            ))}
          </div>
        ) : (
          <StaggerContainer
            key={langFilter}
            motionLevel={motionLevel}
            staggerDelay={0.05}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.slice(0, 6).map((repo) => (
              <StaggerItem key={repo.id}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="GITHUB"
                  className="h-full p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all flex flex-col justify-between gap-4 group glow-card"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors truncate">
                        <GitBranch className="w-3.5 h-3.5 text-[var(--accent-ink)] shrink-0" />
                        {repo.name}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-ink)] shrink-0" />
                    </div>

                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                      {repo.description || 'Software engineering project repository.'}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {repo.topics && repo.topics.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {repo.topics.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] text-[10px] font-mono text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                      <span className="text-[var(--accent-ink)] font-semibold">
                        {repo.language || 'Code'}
                      </span>
                      <span>Updated {new Date(repo.pushed_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                    </div>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </section>
  );
};
