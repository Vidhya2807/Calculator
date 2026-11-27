const display = document.getElementById('display');
const history = document.getElementById('history');

let current = '0';
let previous = '';
let operator = null;
let justEvaluated = false;

function update() {
  display.textContent = current;
  history.textContent = previous && operator ? `${previous} ${operator}` : '';
}

function inputNumber(n) {
  if (current === 'Error' || justEvaluated) { current = '0'; justEvaluated = false; }
  if (n === '.' && current.includes('.')) return;
  current = (current === '0' && n !== '.') ? n : current + n;
}

function chooseOperator(op) {
  if (current === 'Error') return;
  if (operator && !justEvaluated && current !== '') calculate();
  if (current === 'Error') return;
  previous = current;
  operator = op;
  current = '0';
  justEvaluated = false;
}

function calculate() {
  if (!operator) return;
  const a = parseFloat(previous);
  const b = parseFloat(current);
  let result;

  switch (operator) {
    case '+': result = a + b; break;
    case '−': result = a - b; break;
    case '×': result = a * b; break;
    case '÷':
      if (b === 0) {
        current = 'Error';
        previous = ''; operator = null;
        return;
      }
      result = a / b; break;
  }
  history.textContent = `${previous} ${operator} ${current} =`;
  current = String(parseFloat(result.toFixed(10)));
  previous = ''; operator = null;
  justEvaluated = true;
}

function clearAll() {
  current = '0'; previous = ''; operator = null; justEvaluated = false;
}

function del() {
  if (current === 'Error') return clearAll();
  current = current.length > 1 ? current.slice(0, -1) : '0';
}

document.querySelector('.buttons').addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const { num, op, action } = btn.dataset;

  if (num !== undefined) inputNumber(num);
  else if (op) chooseOperator(op);
  else if (action === 'clear') clearAll();
  else if (action === 'delete') del();
  else if (action === 'equals') {
    calculate();
    display.textContent = current;
    return;
  }
  update();
});