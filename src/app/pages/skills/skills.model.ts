export interface Skill {
  name: string;
  icon: string; // Devicon class name (e.g., 'devicon-angular-plain')
  color?: string; // Optional custom color
  category: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  description: string;
  skills: Skill[];
}

export interface SkillsConfig {
  pageTitle: string;
  pageDescription: string;
  categories: SkillCategory[];
}
