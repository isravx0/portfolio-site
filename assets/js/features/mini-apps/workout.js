import { $ } from '../../core/dom.js';

const sets = [];

export function renderWorkout() {
  const history = sets.map(({ weight, reps }, index) =>
    `SET ${index + 1} &nbsp; ${weight} kg × ${reps} reps`
  ).join('<br>');

  return `
    <span class="eyebrow">WORKOUT / DEMO</span>
    <h2>Log your next set.</h2>
    <p>Try a sample bench press session.</p>
    <form id="set-form">
      <div class="app-fields">
        <label>WEIGHT / KG<input name="kg" type="number" min="0" max="1000" value="40" required></label>
        <label>REPS<input name="reps" type="number" min="1" max="100" value="10" required></label>
      </div>
      <button class="cta" type="submit">+ Log set</button>
    </form>
    <div class="app-output" id="set-list">${history || 'No sets logged yet.'}</div>`;
}

export function bindWorkout(refresh) {
  $('#set-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    sets.push({ weight: Number(form.get('kg')), reps: Number(form.get('reps')) });
    refresh();
  });
}
