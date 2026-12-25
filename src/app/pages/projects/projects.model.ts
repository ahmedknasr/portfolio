export interface Project {
  name: string;
  description: string;
  technologies: string[];
  repositoryUrl: string;
  liveUrl?: string;
}

export interface ProjectsConfig {
  pageTitle: string;
  pageDescription: string;
  projects: Project[];
}
