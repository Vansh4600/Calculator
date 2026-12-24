function appendToDisplay(value) {
  const display = document.getElementById('display');
  if (display.value === 'Error') display.value = '';
  display.value += value;
}

function clearDisplay() {
  document.getElementById('display').value = '';
}

function deleteLast() {
  let display = document.getElementById('display');
  display.value = display.value.slice(0, -1);
}

function evaluateExpression(expression) {
  const input = String(expression ?? '').trim();
  if (!input) throw new Error('Empty expression');

  let pos = 0;
  const peek = () => input[pos];
  const skipSpaces = () => {
    while (pos < input.length && /\s/.test(input[pos])) pos++;
  };

  function parseNumber() {
    skipSpaces();
    const start = pos;
    let hasDigit = false;
    while (pos < input.length && /[0-9]/.test(input[pos])) {
      pos++;
      hasDigit = true;
    }
    if (input[pos] === '.') {
      pos++;
      while (pos < input.length && /[0-9]/.test(input[pos])) {
        pos++;
        hasDigit = true;
      }
    }
    if (!hasDigit) throw new Error('Invalid number');
    const value = Number(input.slice(start, pos));
    if (!Number.isFinite(value)) throw new Error('Non-finite number');
    return value;
  }

  function parsePrimary() {
    skipSpaces();
    if (peek() === '(') {
      pos++;
      const value = parseExpression();
      skipSpaces();
      if (peek() !== ')') throw new Error('Missing closing parenthesis');
      pos++;
      return value;
    }
    return parseNumber();
  }

  function parseUnary() {
    skipSpaces();
    if (peek() === '+') {
      pos++;
      return parseUnary();
    }
    if (peek() === '-') {
      pos++;
      return -parseUnary();
    }
    return parsePrimary();
  }

  function parseTerm() {
    let value = parseUnary();
    while (true) {
      skipSpaces();
      const op = peek();
      if (op !== '*' && op !== '/') break;
      pos++;
      const right = parseUnary();
      if (op === '/') {
        if (right === 0) throw new Error('Division by zero');
        value /= right;
      } else {
        value *= right;
      }
      if (!Number.isFinite(value)) throw new Error('Non-finite result');
    }
    return value;
  }

  function parseExpression() {
    let value = parseTerm();
    while (true) {
      skipSpaces();
      const op = peek();
      if (op !== '+' && op !== '-') break;
      pos++;
      const right = parseTerm();
      value = op === '+' ? value + right : value - right;
      if (!Number.isFinite(value)) throw new Error('Non-finite result');
    }
    return value;
  }

  const result = parseExpression();
  skipSpaces();
  if (pos !== input.length) throw new Error('Unexpected token');
  if (!Number.isFinite(result)) throw new Error('Non-finite result');
  return result;
}

function calculateResult() {
  const display = document.getElementById('display');
  const expression = display.value;
  if (!expression.trim()) return;
  try {
    const result = evaluateExpression(expression);
    display.value = String(result);
  } catch (e) {
    display.value = 'Error';
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { evaluateExpression };
}
