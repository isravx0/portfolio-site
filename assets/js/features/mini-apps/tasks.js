import { $ } from '../../core/dom.js';

const tasks = ['Plan the next release', 'Review dashboard layout', 'Connect your calendar']
  .map((title) => ({ title, completed: false }));

function progressText() {
  const completed = tasks.filter((task) => task.completed).length;
  return `${completed} / ${tasks.length} tasks completed${completed === tasks.length ? ' — Nice work!' : ''}`;
}

export function renderTasks() {
  const items = tasks.map((task, index) => `
    <label><input type="checkbox" data-task="${index}" ${task.completed ? 'checked' : ''}>${task.title}</label>`).join('');
  return `
    <span class="eyebrow">PRODUCTIVITY / DEMO</span>
    <h2>Your day, organised.</h2>
    <p>Check off the tasks in your sample workspace.</p>
    <div class="task-list">${items}</div>
    <div class="app-output" id="task-progress">${progressText()}</div>`;
}

export function bindTasks() {
  $('.task-list').addEventListener('change', (event) => {
    const input = event.target.closest('[data-task]');
    if (!input) return;
    tasks[Number(input.dataset.task)].completed = input.checked;
    $('#task-progress').textContent = progressText();
  });
}
