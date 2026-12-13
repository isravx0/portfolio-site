import { $ } from '../core/dom.js';
import { renderWorkout, bindWorkout } from './mini-apps/workout.js';
import { renderTasks, bindTasks } from './mini-apps/tasks.js';
import { renderBudget, bindBudget } from './mini-apps/budget.js';
import { renderGarden, bindGarden } from './mini-apps/garden.js';
import { renderTerminal, bindTerminal } from './mini-apps/terminal.js';

// Mini apps have independent local sample data. This module owns only their window.
const APPS = {
  vyro: { title: 'vyro.app', project: 'vyro', render: renderWorkout, bind: bindWorkout },
  mochi: { title: 'mochi-garden.exe', project: 'mochi-garden', render: renderGarden, bind: bindGarden },
  nexora: { title: 'nexora.workspace', project: 'nexora', render: renderTasks, bind: bindTasks },
  monvex: { title: 'monvex.finance', project: 'monvex', render: renderBudget, bind: bindBudget },
  terminal: { title: 'terminal.exe', project: null, render: renderTerminal, bind: bindTerminal }
};

const startButton = $('#start-toggle');
const startMenu = $('#start-menu');
const modal = $('#os-modal');
const content = $('#app-content');

function closeStart() {
  startMenu.hidden = true;
  startButton.setAttribute('aria-expanded', 'false');
}

function renderApp(app) {
  const link = app.project
    ? `<a href="#projects/${app.project}" data-app-route>View project ↗</a>`
    : '<a href="#about" data-app-route>About me ↗</a>';
  content.innerHTML = `${app.render()}<div class="app-footer"><span>Interactive concept · sample data</span>${link}</div>`;
  app.bind(() => renderApp(app));
}

function showApp(name) {
  if (!Object.hasOwn(APPS, name)) return;
  const app = APPS[name];
  closeStart();
  $('#app-title').textContent = `✳ ${app.title}`;
  if (!modal.open) modal.showModal();
  renderApp(app);
}

startButton.addEventListener('click', () => {
  startMenu.hidden = !startMenu.hidden;
  startButton.setAttribute('aria-expanded', String(!startMenu.hidden));
});
startMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeStart();
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('#start-menu, #start-toggle')) closeStart();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeStart();
});
$('#app-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', (event) => {
  if (event.target === modal || event.target.closest('[data-app-route]')) modal.close();
});
document.querySelectorAll('[data-app]').forEach((button) => {
  button.addEventListener('click', () => showApp(button.dataset.app));
});
