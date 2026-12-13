import { $ } from '../core/dom.js';
import { POSTS } from '../data/posts.js';
$('#posts').innerHTML = POSTS.map((p, i) => `<button class="post" data-post="${i}"><div class="post-art"><span class="mono">JOURNAL / 0${i + 1}</span><strong>${p.coverTitle}</strong><span class="mono">DRAFT CONCEPT</span></div><div class="post-body"><span class="mono">In preparation ↗</span><h3>${p.title}</h3><p>${p.description}</p></div></button>`).join('');
$('#posts').onclick = e => {
  const b = e.target.closest('[data-post]');
  if (!b) {
    return;
  }
  const p = POSTS[+b.dataset.post];
  $('#post-title').textContent = p.title;
  $('#post-desc').textContent = p.description;
  $('#post-dialog').showModal();
};
$('#close-post').onclick = () => $('#post-dialog').close();
