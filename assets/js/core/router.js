import { $, $$ } from './dom.js';
import { paused } from './motion.js';
import { PROJECTS } from '../data/projects.js';
import { selected, openProject } from '../features/project-inventory.js';
let lastPage = '';
function route() {
  let [page, sub] = location.hash.slice(1).split('/');
  if (!['home', 'about', 'projects', 'blog', 'contact'].includes(page)) {
    page = 'home';
  }
  $$('.view').forEach(v => v.classList.toggle('active', v.id === page));
  $$('nav a').forEach(a => {
    const active = a.getAttribute('href') === '#' + page;
    a.classList.toggle('active', active);
    if (active) {
      a.setAttribute('aria-current', 'page');
    }
    else {
      a.removeAttribute('aria-current');
    }
  });
  if (page === 'projects') {
    const i = PROJECTS.findIndex(p => p.id === sub);
    openProject(i < 0 ? selected : i);
  }
  if (page !== lastPage || !sub) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  if (page === 'home' && sub === 'selected') {
    requestAnimationFrame(() => $('#selected').scrollIntoView({ behavior: paused ? 'instant' : 'smooth' }));
  }
  lastPage = page;
  document.title = (page === 'home' ? 'Israa Almahmoud — Full-Stack Developer' : page[0].toUpperCase() + page.slice(1) + ' — Israa Almahmoud');
}
window.addEventListener('hashchange', route);
route();
