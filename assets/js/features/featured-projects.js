import { $, escapeHTML } from '../core/dom.js';
import { paused } from '../core/motion.js';
import { PROJECTS } from '../data/projects.js';
import { art } from '../components/project-art.js';
let slidePaused = false;
$('#featured').innerHTML = PROJECTS.slice(0, 4).map((p, i) => `<a class="project" href="#projects/${p.id}">${art(p)}<div class="project-info"><span class="mono">0${i + 1} / ${escapeHTML(p.category)}</span><span class="arrow">↗</span><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.stack.slice(0, 3).join(' · '))}</p></div></a>`).join('');
const track = $('#featured');
function step(d) {
  const w = track.children[0].getBoundingClientRect().width + 15, max = track.scrollWidth - track.clientWidth;
  let next = track.scrollLeft + d * w;
  if (next > max + 5) {
    next = 0;
  }
  if (next < 0) {
    next = max;
  }
  track.scrollTo({ left: next, behavior: paused ? 'auto' : 'smooth' });
}
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);
$('#play').onclick = () => {
  slidePaused = !slidePaused;
  $('#play').textContent = slidePaused ? '▶' : 'Ⅱ';
  $('#play').setAttribute('aria-label', slidePaused ? 'Resume project carousel' : 'Pause project carousel');
};
track.addEventListener('scroll', () => {
  $('#count').textContent = String(Math.min(4, Math.round(track.scrollLeft / (track.children[0].getBoundingClientRect().width + 15)) + 1)).padStart(2, '0') + ' / 04';
}, { passive: true });
let visible = false;
new IntersectionObserver(es => visible = es[0].isIntersecting, { threshold: .25 }).observe(track);
setInterval(() => {
  if (visible && !paused && !slidePaused && !track.matches(':hover') && !track.contains(document.activeElement) && !document.hidden) {
    step(1);
  }
}, 4000);
track.onkeydown = e => {
  if (e.target === track && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault();
    step(e.key === 'ArrowRight' ? 1 : -1);
  }
};
