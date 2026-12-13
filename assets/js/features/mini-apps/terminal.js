import { $ } from '../../core/dom.js';
import { PROJECTS } from '../../data/projects.js';

const COMMANDS = new Map([
  ['help', 'Commands: whoami, skills, projects, about, clear'],
  ['whoami', 'Israa Almahmoud — full-stack developer, creative thinker, student.'],
  ['skills', 'Vue · React · PHP · Laravel · CodeIgniter · C# · MySQL · Ionic · Python'],
  ['projects', PROJECTS.map((project) => project.title).join(' / ')],
  ['about', 'Developer at SBA. Studying Computer Science at Hogeschool Rotterdam. Think → Build → Refine.']
]);

export function renderTerminal() {
  return `
    <span class="eyebrow">COMMAND LINE / SANDBOX</span>
    <h2>Hello, developer.</h2>
    <p>Try <code>help</code>, <code>whoami</code>, <code>skills</code>, <code>projects</code> or <code>clear</code>.</p>
    <div class="term-output" id="term-output" role="log">israa.os [interactive portfolio]\nType help to get started.\n</div>
    <form class="term-form" id="term-form">
      <span>guest@ia:~$</span><input id="term-input" autocomplete="off" aria-label="Terminal command" required><button>Run</button>
    </form>`;
}

export function bindTerminal() {
  $('#term-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = $('#term-input');
    const output = $('#term-output');
    const command = input.value.trim().toLowerCase();
    output.textContent = command === 'clear' ? '' : `${output.textContent}\n$ ${command}\n${COMMANDS.get(command) || 'Unknown command. Try help.'}\n`;
    input.value = '';
    output.scrollTop = output.scrollHeight;
    input.focus();
  });
}
