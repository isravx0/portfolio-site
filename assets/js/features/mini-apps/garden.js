import { $ } from '../../core/dom.js';

const GRID_SIZE = 5;
const START_POSITION = 12;
const CARROT_POSITIONS = [1, 8, 16, 23];
let bunnyPosition = START_POSITION;
let carrots = new Set(CARROT_POSITIONS);

export function renderGarden() {
  return `
    <span class="eyebrow">MINI GAME / DEMO</span>
    <h2>Mochi's little garden.</h2>
    <p>Move the bunny to neighbouring squares and collect the carrots. Use the arrow keys or tap a neighbouring tile.</p>
    <div class="garden-board" id="garden" tabindex="0" aria-label="Garden game board"></div>
    <div class="app-output" id="garden-score"></div>
    <button class="outline" id="garden-reset">↻ Reset garden</button>`;
}

export function isAdjacentTile(from, to, size = GRID_SIZE) {
  if (!Number.isInteger(to) || to < 0 || to >= size * size) return false;
  return Math.abs(to % size - from % size) + Math.abs(Math.floor(to / size) - Math.floor(from / size)) === 1;
}

function drawGarden() {
  const board = $('#garden');
  board.innerHTML = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
    const isBunny = index === bunnyPosition;
    const hasCarrot = carrots.has(index);
    const label = `Garden tile ${index + 1}${isBunny ? ', bunny' : hasCarrot ? ', carrot' : ''}`;
    const icon = isBunny ? '🐇' : hasCarrot ? '🥕' : index % 7 === 0 ? '✿' : '';
    return `<button type="button" data-tile="${index}" aria-label="${label}">${icon}</button>`;
  }).join('');
  const collected = CARROT_POSITIONS.length - carrots.size;
  $('#garden-score').textContent = `Carrots collected: ${collected} / ${CARROT_POSITIONS.length}${carrots.size === 0 ? ' — Garden cleared! ✦' : ''}`;
}

function moveBunny(to) {
  if (!isAdjacentTile(bunnyPosition, to)) return;
  bunnyPosition = to;
  carrots.delete(to);
  drawGarden();
}

export function bindGarden() {
  const board = $('#garden');
  drawGarden();
  board.addEventListener('click', (event) => {
    const tile = event.target.closest('[data-tile]');
    if (!tile) return;
    moveBunny(Number(tile.dataset.tile));
    board.focus();
  });
  board.addEventListener('keydown', (event) => {
    const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -GRID_SIZE, ArrowDown: GRID_SIZE }[event.key];
    if (offset === undefined) return;
    event.preventDefault();
    moveBunny(bunnyPosition + offset);
  });
  $('#garden-reset').addEventListener('click', () => {
    bunnyPosition = START_POSITION;
    carrots = new Set(CARROT_POSITIONS);
    drawGarden();
  });
}
