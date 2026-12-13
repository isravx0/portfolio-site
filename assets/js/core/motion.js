import { $ } from './dom.js';
export let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
function motion() {
  document.body.classList.toggle('motion-off', paused);
  $('#motion').textContent = paused ? '▶' : 'Ⅱ';
  $('#motion').setAttribute('aria-label', paused ? 'Resume animations' : 'Pause animations');
  $('#motion').title = paused ? 'Resume animations' : 'Pause animations';
}
motion();
$('#motion').onclick = () => {
  paused = !paused;
  motion();
};
$('#year').textContent = new Date().getFullYear();
const focusItems = ['AI engineering', 'Computer science', 'Creative development', 'Better software design'];
const personalItems = ['Creative by nature', 'Always learning', 'Curious about the world', 'Making new things'];
let liveIndex = 0;
function updateLive() {
  if (paused || document.hidden || !$('#home').classList.contains('active')) {
    return;
  }
  liveIndex++;
  [['#live-focus', focusItems], ['#live-personal', personalItems]].forEach(([id, items]) => {
    const el = $(id);
    el.textContent = items[liveIndex % items.length];
    el.classList.remove('live-change');
    void el.offsetWidth;
    el.classList.add('live-change');
  });
}
setInterval(updateLive, 4200);
$('#back-top').onclick = () => window.scrollTo({ top: 0, behavior: paused ? 'instant' : 'smooth' });
let interest = 0;
setInterval(() => {
  if (!paused && !document.hidden) {
    $('#interest').textContent = ['Always learning.', 'Creative thinker.', 'Curious about AI.', 'Making new things.'][++interest % 4];
  }
}, 3000);
