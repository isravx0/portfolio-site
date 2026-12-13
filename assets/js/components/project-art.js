import { escapeHTML } from '../core/dom.js';
import { PROJECT_ART } from '../data/project-art.js';

const ART_VARIANTS = {
  mintly: 'p-mint',
  'movie-application': 'p-movie',
  'solar-simulator': 'p-solar',
  'daily-tasks': 'p-task'
};

export function art(project) {
  const variant = ART_VARIANTS[project.id] || '';
  return `
    <div class="project-top ${variant}" style="--glow:${project.color}55;--base:#241c30">
      <span class="project-num">${escapeHTML(project.category.toUpperCase())} / CONCEPT</span>
      ${PROJECT_ART[project.id] || ''}
    </div>`;
}
