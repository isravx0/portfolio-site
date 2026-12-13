import { $, escapeHTML } from '../core/dom.js';
import { PROJECTS } from '../data/projects.js';
import { art } from '../components/project-art.js';
export let selected = 0;
let openTabs = [0];
let codeOpen = false;
function tree() {
  const q = $('#search').value.toLowerCase().trim();
  const match = PROJECTS.map((p, i) => [p, i]).filter(([p]) => [p.id, p.title, p.category, ...p.stack].join(' ').toLowerCase().includes(q));
  $('#tree').innerHTML = '<div class="tree-folder">⌄ &nbsp; PROJECTS / ' + match.length + '</div>' + match.map(([p, i]) => `<button class="file ${i === selected ? 'active' : ''}" data-id="${i}" style="--project-color:${p.color}"><span class="file-icon">◈</span><span>${escapeHTML(p.id)}.md</span></button>`).join('') + (match.length ? '' : '<p class="muted" style="padding:8px">No matching projects.</p>');
}
export function openProject(i) {
  selected = i;
  if (!openTabs.includes(i)) {
    openTabs.push(i);
  }
  if (openTabs.length > 6) {
    openTabs.shift();
  }
  const p = PROJECTS[i];
  tree();
  $('#tabs').innerHTML = openTabs.map(j => `<div class="editor-tab ${j === i ? 'active' : ''}"><a href="#projects/${PROJECTS[j].id}">◈ ${escapeHTML(PROJECTS[j].id)}.md</a><button class="x" data-close="${j}" aria-label="Close ${escapeHTML(PROJECTS[j].title)} tab">×</button></div>`).join('');
  $('#crumb').textContent = 'projects / ' + p.id + ' / README.md';
  $('#detail').innerHTML = `<div class="eyebrow" style="color:${p.color}">${escapeHTML(p.category)} / PROJECT ${String(i + 1).padStart(2, '0')}</div><h2>${escapeHTML(p.title)}<span style="color:${p.color}">.</span></h2><p>${escapeHTML(p.description)}</p><div class="tags">${p.stack.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('')}</div><div class="editor-art">${art(p)}</div><div class="editor-meta"><span class="mono muted">Interface concept · not an app screenshot</span><div class="actions" style="margin:0">${p.repository ? `<a class="outline" target="_blank" rel="noopener" href="${p.repository}">View repository ↗</a>` : '<a class="outline" href="https://github.com/isravx0" target="_blank" rel="noopener">GitHub profile ↗</a>'}${p.id === 'mintly' ? '<a class="outline" target="_blank" rel="noopener" href="https://github.com/isravx0/Personal-finance-tracker-backend">Backend ↗</a>' : ''}<button class="outline" id="metadata">${codeOpen ? 'Hide' : 'Show'} metadata &lt;/&gt;</button></div></div><pre class="editor-code ${codeOpen ? 'open' : ''}" id="metadata-code"></pre>`;
  $('#metadata-code').textContent = JSON.stringify({ name: p.id, category: p.category, stack: p.stack, repository: p.repository || null }, null, 2);
  $('#metadata').onclick = toggleCode;
  $('#status-count').textContent = PROJECTS.length;
}
function toggleCode() {
  codeOpen = !codeOpen;
  $('#metadata-code').classList.toggle('open', codeOpen);
  $('#metadata').textContent = (codeOpen ? 'Hide' : 'Show') + ' metadata </>';
}
$('#code-btn').onclick = toggleCode;
$('#search-btn').onclick = () => $('#search').focus();
$('#explore-btn').onclick = () => {
  $('#search').value = '';
  tree();
  $('#search').focus();
};
$('#search').oninput = tree;
$('#tree').onclick = e => {
  const b = e.target.closest('[data-id]');
  if (b) {
    location.hash = 'projects/' + PROJECTS[+b.dataset.id].id;
  }
};
$('#tabs').onclick = e => {
  const b = e.target.closest('[data-close]');
  if (!b) {
    return;
  }
  const i = +b.dataset.close;
  openTabs = openTabs.filter(x => x !== i);
  if (i === selected) {
    const j = openTabs.at(-1) ?? 0;
    if (j === selected) {
      openProject(j);
    }
    else {
      location.hash = 'projects/' + PROJECTS[j].id;
    }
  }
  else {
    openProject(selected);
  }
};
