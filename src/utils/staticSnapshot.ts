import { PORTFOLIO_PROFILE } from '../data/knowledgeBase';
import { projects } from '../data/projects';
import { experiences } from '../data/experience';
import { skillCategories } from '../data/skills';
import { achievements } from '../data/achievements';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function generateLlmsTxt(): string {
  const toAscii = (s: string) =>
    s.replace(/[—–]/g, '-').replace(/·/g, '|').replace(/[’‘]/g, "'");

  const lines: string[] = [
    `# ${PORTFOLIO_PROFILE.name}`,
    '',
    `> ${toAscii(PORTFOLIO_PROFILE.title)} - ${toAscii(PORTFOLIO_PROFILE.summary)}`,
    '',
    '## Core Details',
    `- Role: ${PORTFOLIO_PROFILE.title}`,
    `- Location: ${PORTFOLIO_PROFILE.location}`,
    `- [Portfolio Website](${PORTFOLIO_PROFILE.website})`,
    `- [GitHub (@onlykrishna)](${PORTFOLIO_PROFILE.github})`,
    `- [LinkedIn Profile](${PORTFOLIO_PROFILE.linkedin})`,
    `- [Email (${PORTFOLIO_PROFILE.email})](mailto:${PORTFOLIO_PROFILE.email})`,
    `- [Resume PDF](https://krishnamaurya.tech${PORTFOLIO_PROFILE.resumeUrl})`,
    '',
    '## Education',
    `- **${PORTFOLIO_PROFILE.education.degree}** - ${PORTFOLIO_PROFILE.education.institution} (${toAscii(PORTFOLIO_PROFILE.education.period)}) | ${PORTFOLIO_PROFILE.education.score}`,
    `- ${toAscii(PORTFOLIO_PROFILE.education.secondary)}`,
    '',
    '## Professional Experience',
    ...experiences.flatMap((exp) => [
      `### ${toAscii(exp.role)} - ${exp.company} (${toAscii(exp.period)})`,
      `- Location: ${exp.location} | Type: ${exp.type}`,
      `- Stack: ${exp.technologies.join(', ')}`,
      ...exp.responsibilities.map((r) => `- ${toAscii(r)}`),
      '',
    ]),
    '## Featured Projects',
    ...projects.flatMap((p) => {
      const link = p.links.playStore || p.links.live || p.links.github || '';
      const linkLabel = p.links.playStore
        ? 'Google Play Store'
        : p.links.live
        ? 'Live Platform'
        : 'GitHub Repository';
      return [
        `### ${p.number}. ${p.title} (${p.category})`,
        `- Summary: ${toAscii(p.description)}`,
        `- Architecture: ${toAscii(p.architecture)}`,
        `- Technologies: ${p.technologies.join(', ')}`,
        ...(link ? [`- [${linkLabel}](${link})`] : []),
        '',
      ];
    }),
    '## Technical Skills & Programming Languages',
    `- Languages: ${PORTFOLIO_PROFILE.languages.map(toAscii).join(' | ')}`,
    ...skillCategories.map(
      (cat) => `- **${cat.name}:** ${cat.skills.map((s) => toAscii(s.name)).join(', ')}`
    ),
    '',
    '## Honors & Certifications',
    ...achievements.map(
      (a) => `- **${toAscii(a.title)}** (${a.issuer}, ${toAscii(a.dateOrYear)}) - ${toAscii(a.description)}`
    ),
    '',
  ];

  return lines.join('\n');
}

export function generateStaticRootHtml(): string {
  const experienceHtml = experiences
    .map(
      (exp) => `
      <article class="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-2">
        <h3 class="text-lg font-bold">${escapeHtml(exp.role)} — ${escapeHtml(exp.company)}</h3>
        <p class="text-xs font-mono text-[var(--accent-ink)]">${escapeHtml(exp.period)} · ${escapeHtml(exp.location)} (${escapeHtml(exp.type)})</p>
        <ul class="list-disc pl-5 text-sm text-[var(--text-secondary)] space-y-1">
          ${exp.responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
        </ul>
        <p class="text-xs font-mono text-[var(--text-muted)]">Technologies: ${escapeHtml(exp.technologies.join(', '))}</p>
      </article>`
    )
    .join('\n');

  const projectsHtml = projects
    .map((p) => {
      const linkHtml = [
        p.links.live ? `<a href="${escapeHtml(p.links.live)}">Live Platform</a>` : '',
        p.links.playStore ? `<a href="${escapeHtml(p.links.playStore)}">Google Play Store</a>` : '',
        p.links.github ? `<a href="${escapeHtml(p.links.github)}">GitHub Repository</a>` : '',
      ]
        .filter(Boolean)
        .join(' · ');

      return `
      <article class="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-2">
        <h3 class="text-lg font-bold">${escapeHtml(p.number)}. ${escapeHtml(p.title)} — ${escapeHtml(p.category)}</h3>
        <p class="text-sm text-[var(--text-secondary)]">${escapeHtml(p.description)}</p>
        <p class="text-xs text-[var(--text-muted)]">${escapeHtml(p.architecture)}</p>
        <p class="text-xs font-mono text-[var(--accent-ink)]">Stack: ${escapeHtml(p.technologies.join(', '))}</p>
        ${linkHtml ? `<p class="text-xs font-mono underline">${linkHtml}</p>` : ''}
      </article>`;
    })
    .join('\n');

  const skillsHtml = skillCategories
    .map(
      (cat) => `
      <div class="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
        <h3 class="text-sm font-bold">${escapeHtml(cat.name)}</h3>
        <p class="text-xs text-[var(--text-secondary)] mt-1">${escapeHtml(cat.skills.map((s) => s.name).join(', '))}</p>
      </div>`
    )
    .join('\n');

  const achievementsHtml = achievements
    .map(
      (a) =>
        `<li><strong>${escapeHtml(a.title)}</strong> (${escapeHtml(a.issuer)}, ${escapeHtml(a.dateOrYear)}): ${escapeHtml(a.description)}</li>`
    )
    .join('\n');

  return `
<div class="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
  <header class="py-4 border-b border-[var(--border-subtle)]">
    <div class="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      <a href="#home" class="font-display font-bold text-sm">${escapeHtml(PORTFOLIO_PROFILE.name)} — krishnamaurya.tech</a>
      <nav aria-label="Primary navigation" class="flex flex-wrap gap-4 text-xs font-mono">
        <a href="#projects">Work</a>
        <a href="#how-i-build">How I Build</a>
        <a href="#experience">Experience</a>
        <a href="#github">Open Source</a>
        <a href="#contact">Contact</a>
        <a href="${escapeHtml(PORTFOLIO_PROFILE.resumeUrl)}">Resume PDF</a>
      </nav>
    </div>
  </header>

  <main class="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
    <section id="home" class="min-h-screen pt-24 sm:pt-28 pb-12 flex items-center">
      <div class="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 space-y-5">
          <p class="text-xs font-mono uppercase tracking-widest text-[var(--accent-ink)]">${escapeHtml(PORTFOLIO_PROFILE.title)}</p>
          <h1 class="font-display text-4xl sm:text-6xl font-bold tracking-tight">${escapeHtml(PORTFOLIO_PROFILE.name)}</h1>
          <p class="text-base text-[var(--text-secondary)] max-w-xl">${escapeHtml(PORTFOLIO_PROFILE.summary)}</p>
          <div class="flex flex-wrap gap-3 text-sm font-mono">
            <a href="#projects" class="px-5 py-3 rounded-2xl bg-[var(--accent)] text-[var(--accent-contrast)] font-bold">View Work</a>
            <a href="${escapeHtml(PORTFOLIO_PROFILE.resumeUrl)}" class="px-5 py-3 rounded-2xl border border-[var(--border-subtle)]">Download Resume</a>
          </div>
        </div>
        <div class="lg:col-span-5 flex justify-center">
          <div class="w-full max-w-[340px] rounded-3xl p-3 border border-[var(--border-accent)] bg-[var(--bg-card)]">
            <div class="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--bg-secondary)]">
              <picture>
                <source type="image/webp" srcset="/krishna_portrait.webp" />
                <img src="/krishna_portrait.jpg" alt="Krishna Maurya — AI & Software Engineer" width="320" height="400" fetchpriority="high" class="w-full h-full object-cover object-center" />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="space-y-4">
      <h2 class="text-2xl font-bold">Selected Work (Flagship &amp; Client Systems)</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${projectsHtml}
      </div>
    </section>

    <section id="how-i-build" class="space-y-4">
      <h2 class="text-2xl font-bold">How I Build &amp; Core Stack</h2>
      <p class="text-base text-[var(--text-secondary)]">${escapeHtml(PORTFOLIO_PROFILE.summary)}</p>
      <p class="text-sm text-[var(--text-secondary)]">Languages: ${escapeHtml(PORTFOLIO_PROFILE.languages.join(' · '))}</p>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        ${skillsHtml}
      </div>
    </section>

    <section id="experience" class="space-y-4">
      <h2 class="text-2xl font-bold">Experience, Education &amp; Honors</h2>
      <div class="space-y-4">
        ${experienceHtml}
      </div>
      <ul class="list-disc pl-5 text-sm text-[var(--text-secondary)] space-y-1">
        <li><strong>${escapeHtml(PORTFOLIO_PROFILE.education.degree)}</strong> — ${escapeHtml(PORTFOLIO_PROFILE.education.institution)} (${escapeHtml(PORTFOLIO_PROFILE.education.period)}), ${escapeHtml(PORTFOLIO_PROFILE.education.score)}</li>
        <li>${escapeHtml(PORTFOLIO_PROFILE.education.secondary)}</li>
        <li>Location: ${escapeHtml(PORTFOLIO_PROFILE.location)}</li>
      </ul>
      <ul class="list-disc pl-5 text-sm text-[var(--text-secondary)] space-y-1.5">
        ${achievementsHtml}
      </ul>
    </section>

    <section id="github" class="space-y-3">
      <h2 class="text-2xl font-bold">Open Source &amp; GitHub (@onlykrishna)</h2>
      <ul class="list-disc pl-5 text-sm text-[var(--text-secondary)] space-y-1.5">
        ${PORTFOLIO_PROFILE.featuredGithubRepos
          .map(
            (repo) =>
              `<li><a href="${escapeHtml(repo.url)}">${escapeHtml(repo.name)}</a> — ${escapeHtml(repo.summary)}</li>`
          )
          .join('\n')}
      </ul>
    </section>

    <section id="contact" class="space-y-3">
      <h2 class="text-2xl font-bold">Contact &amp; Links</h2>
      <ul class="space-y-1 text-sm font-mono">
        <li>Email: <span aria-label="Direct contact email">krishnamaurya2204 [at] gmail [dot] com</span></li>
        <li>GitHub: <a href="${escapeHtml(PORTFOLIO_PROFILE.github)}">${escapeHtml(PORTFOLIO_PROFILE.github)}</a></li>
        <li>LinkedIn: <a href="${escapeHtml(PORTFOLIO_PROFILE.linkedin)}">${escapeHtml(PORTFOLIO_PROFILE.linkedin)}</a></li>
        <li>Website: <a href="${escapeHtml(PORTFOLIO_PROFILE.website)}">${escapeHtml(PORTFOLIO_PROFILE.website)}</a></li>
      </ul>
    </section>
  </main>

  <footer class="py-8 border-t border-[var(--border-subtle)] text-center text-xs font-mono text-[var(--text-secondary)]">
    &copy; ${new Date().getFullYear()} ${escapeHtml(PORTFOLIO_PROFILE.name)} · krishnamaurya.tech
  </footer>
</div>`.trim();
}
