import content from './portfolio.json';

export const visibleProjects = content.projects.filter(
  (project) => !('hidden' in project && project.hidden),
);
