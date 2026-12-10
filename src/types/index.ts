export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  role?: string;
  outcome?: string;
  flagship: boolean;
  tier?: 'flagship' | 'client';
  statusBadge?: string;
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  myContribution: string[];
  architecture: string;
  technologies: string[];
  links: {
    live?: string;
    playStore?: string;
    appStore?: string;
    github?: string;
  };
  visualType: 'ai-assessment' | 'ai-proctoring' | 'on-device-ai' | 'social-map' | 'fitness-run' | 'iot-telemetry' | 'ecommerce-audio' | 'web-solutions';
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  isCurrent?: boolean;
  responsibilities: string[];
  technologies: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  skills: {
    name: string;
    highlight?: boolean;
    relatedProject?: string;
  }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  dateOrYear: string;
  description: string;
  badge: string;
  category: 'Certification' | 'Competition' | 'App Store' | 'Hackathon';
  link?: string;
}
