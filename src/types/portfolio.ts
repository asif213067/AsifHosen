export type SkillCategory = "Languages" | "Frontend" | "Backend" | "Databases" |
"Payment" | "Tools";

export interface Skill {
  name: string;
  category: SkillCategory;
  /** Optional path to the technology logo, e.g. "/images/skills/react.svg". */
  logo?: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  /** Present in article data but intentionally not rendered in the UI. */
  image?: string;
  imageAlt?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  coverImage: string;
  coverImageAlt: string;
  tags: string[];
  content: ArticleSection[];
}

export type CodingProfileId =
  | "leetcode"
  | "codeforces"
  | "codechef"
  | "codelab";

export interface CodingProfile {
  id: CodingProfileId;
  name: string;
  url: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  companyLogo?: string;
  startDate: string;
  endDate: string | null;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface Skill {
  name: string;
  category: SkillCategory;
}

export interface ExperienceProject {
  name: string;
  description: string;
  technologies: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  startDate: string;
  endDate: string | null;
  summary: string;
  highlights: string[];
  technologies: string[];
  projects?: ExperienceProject[];
}

export interface Project {
  id: string;
  title: string;
  kind: string;
  short: string;
  description: string[];
  logo?: string;
  screenshots?: string[];
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  institutionUrl?: string;
  startYear: number;
  endYear: number | null;
  description: string;
  coursework: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issuedAt: string;
  description: string;
  image?: string;
  credentialUrl?: string;
  skills: string[];
}

export interface DsaStats {
  platform: string;
  profileUrl: string;
  maxRating: number;
  level: string;
  globalRanking: number;
  contestsAttended: number;
  solved: {
    total: number;
    easy: number;
    medium: number;
    hard: number;
  };
  submissionsPastYear: number;
  activeDays: number;
  maxStreak: number;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  role: string;
  roles: string[];
  bio: string;
  intro: string;
  about: string[];
  photo: {
    src: string;
    alt: string;
  };
  resumeUrl: string;
  email: string;
  location: string;
  availability: string;
  /** Optional path to a logo under /public, e.g. "/images/logo.png". */
  logo?: string;
  socials: SocialLink[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  institutionUrl?: string;
  startYear: number;
  endYear: number | null;
  description: string;
  coursework: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issuedAt: string;
  description: string;
  image?: string;
  credentialUrl?: string;
  skills: string[];
}

export interface DsaStats {
  platform: string;
  profileUrl: string;
  maxRating: number;
  level: string;
  globalRanking: number;
  contestsAttended: number;
  solved: {
    total: number;
    easy: number;
    medium: number;
    hard: number;
  };
  submissionsPastYear: number;
  activeDays: number;
  maxStreak: number;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  role: string;
  roles: string[];
  bio: string;
  intro: string;
  about: string[];
  photo: {
    src: string;
    alt: string;
  };
  resumeUrl: string;
  email: string;
  location: string;
  availability: string;
  /** Optional path to a logo under /public, e.g. "/images/logo.png". */
  logo?: string;
  socials: SocialLink[];
}
