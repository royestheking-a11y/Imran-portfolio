import type { Project } from './types';

export const projectPath = (project: Project) => `/projects/${encodeURIComponent(project.slug || project.id)}`;

export const projectMetadata = (project: Project): [string, string] => [
  `${project.title} | Imran Hossain`,
  project.tagline || project.objective,
];
