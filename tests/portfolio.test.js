import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { PROJECTS } from '../assets/js/data/projects.js';
import { PROJECT_ART } from '../assets/js/data/project-art.js';
import { art } from '../assets/js/components/project-art.js';
import { escapeHTML } from '../assets/js/core/dom.js';
import { isAdjacentTile } from '../assets/js/features/mini-apps/garden.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const html = readFileSync(join(root, 'index.html'), 'utf8');

function filesIn(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesIn(path) : [path];
  });
}

test('all project records have unique IDs, required metadata and artwork', () => {
  assert.equal(PROJECTS.length, 10);
  assert.equal(new Set(PROJECTS.map((project) => project.id)).size, PROJECTS.length);
  for (const project of PROJECTS) {
    assert.match(project.id, /^[a-z0-9-]+$/);
    assert.ok(project.title && project.description && project.category && project.stack.length);
    assert.ok(PROJECT_ART[project.id]);
    assert.ok(art(project).includes('project-top'));
  }
});

test('untrusted text is escaped before HTML interpolation', () => {
  assert.equal(escapeHTML('<script>"&\'</script>'), '&lt;script&gt;&quot;&amp;&#39;&lt;/script&gt;');
});

test('garden movement permits neighbours but not diagonals or row wrap', () => {
  assert.equal(isAdjacentTile(12, 7), true);
  assert.equal(isAdjacentTile(12, 13), true);
  assert.equal(isAdjacentTile(12, 8), false);
  assert.equal(isAdjacentTile(4, 5), false);
  assert.equal(isAdjacentTile(0, -1), false);
  assert.equal(isAdjacentTile(24, 25), false);
});

test('all five hash views and local entry assets exist', () => {
  for (const view of ['home', 'about', 'projects', 'blog', 'contact']) {
    assert.ok(html.includes(`id="${view}"`));
    assert.ok(html.includes(`href="#${view}"`));
  }
  for (const [, path] of html.matchAll(/(?:src|href)="(assets\/[^"#]+)"/g)) {
    assert.ok(existsSync(join(root, path)), `Missing asset ${path}`);
  }
  assert.ok(html.includes('type="module"'));
});

test('Formspree endpoint, POST method and original form fields remain intact', () => {
  const form = html.match(/<form[^>]*id="contact-form"[^>]*>[\s\S]*?<\/form>/)?.[0];
  assert.ok(form);
  assert.ok(form.includes('action="https://formspree.io/f/mnngnoqn"'));
  assert.ok(form.includes('method="POST"'));
  for (const name of ['name', 'email', 'subject', 'message', '_subject']) {
    assert.ok(form.includes(`name="${name}"`));
  }
  assert.ok(form.includes('New message from portfolio site'));
  assert.ok(!form.includes('mailto:'));
});

test('all JavaScript modules parse and all local module imports resolve', () => {
  for (const path of filesIn(join(root, 'assets/js')).filter((file) => file.endsWith('.js'))) {
    execFileSync(process.execPath, ['--check', path]);
    const source = readFileSync(path, 'utf8');
    for (const [, specifier] of source.matchAll(/(?:from\s+|import\s+)['"](\.[^'"]+)['"]/g)) {
      assert.ok(existsSync(join(dirname(path), specifier)), `Missing import: ${specifier} in ${path}`);
    }
  }
});

test('all CSS imports resolve and the garden preview and game have separate selectors', () => {
  const css = join(root, 'assets/css');
  const entry = readFileSync(join(css, 'main.css'), 'utf8');
  for (const [, file] of entry.matchAll(/@import url\("([^"]+)"\)/g)) {
    assert.ok(existsSync(join(css, file)));
  }
  assert.ok(readFileSync(join(css, 'project-art.css'), 'utf8').includes('.garden-preview {'));
  assert.ok(readFileSync(join(css, 'mini-apps.css'), 'utf8').includes('.garden-board {'));
  assert.ok(PROJECT_ART['mochi-garden'].includes('garden-preview'));
});
