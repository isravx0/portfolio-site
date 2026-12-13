import { $, escapeHTML } from '../../core/dom.js';

const SAMPLE_BUDGET = 120;
const expenses = [];

export function renderBudget() {
  const remaining = SAMPLE_BUDGET - expenses.reduce((total, expense) => total + expense.amount, 0);
  const history = expenses.map(({ label, amount }) => `<br>${escapeHTML(label)}: €${amount.toFixed(2)}`).join('');
  return `
    <span class="eyebrow">FINANCE / DEMO</span>
    <h2>Make room for what matters.</h2>
    <p>Try adding expenses to a sample €120 budget.</p>
    <form id="expense-form">
      <div class="app-fields">
        <label>EXPENSE<input name="label" maxlength="40" placeholder="Coffee" required></label>
        <label>AMOUNT / EUR<input name="amount" type="number" min="0.01" max="10000" step="0.01" placeholder="3.50" required></label>
      </div>
      <button class="cta" type="submit">+ Add expense</button>
    </form>
    <div class="app-output">Remaining: €${remaining.toFixed(2)}${history}</div>`;
}

export function bindBudget(refresh) {
  $('#expense-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    expenses.push({ label: String(form.get('label')), amount: Number(form.get('amount')) });
    refresh();
  });
}
