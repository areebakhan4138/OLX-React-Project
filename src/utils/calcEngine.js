const normalizeExpression = (raw) =>
  raw
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\s+/g, '');

const tokenize = (expr) => {
  const tokens = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    if (/[0-9.]/.test(ch)) {
      let num = '';
      while (i < expr.length && /[0-9.]/.test(expr[i])) {
        num += expr[i++];
      }
      if ((num.match(/\./g) || []).length > 1) {
        throw new Error('Invalid number');
      }
      tokens.push({ type: 'num', value: parseFloat(num) });
      continue;
    }

    if ('+-*/()'.includes(ch)) {
      // Unary minus support: e.g. -5 + 3 or 10 * -2
      const prev = tokens[tokens.length - 1];
      const isUnaryMinus =
        ch === '-' && (!prev || prev.type === 'op' || prev.value === '(');

      if (isUnaryMinus) {
        tokens.push({ type: 'num', value: 0 });
      }
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }

    throw new Error('Invalid character');
  }

  return tokens;
};

const toRpn = (tokens) => {
  const output = [];
  const stack = [];
  const prec = { '+': 1, '-': 1, '*': 2, '/': 2 };

  for (const t of tokens) {
    if (t.type === 'num') {
      output.push(t);
    } else if (t.value === '(') {
      stack.push(t.value);
    } else if (t.value === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        output.push({ type: 'op', value: stack.pop() });
      }
      if (!stack.length) throw new Error('Mismatched parentheses');
      stack.pop();
    } else {
      while (
        stack.length &&
        stack[stack.length - 1] !== '(' &&
        prec[stack[stack.length - 1]] >= prec[t.value]
      ) {
        output.push({ type: 'op', value: stack.pop() });
      }
      stack.push(t.value);
    }
  }

  while (stack.length) {
    const op = stack.pop();
    if (op === '(') throw new Error('Mismatched parentheses');
    output.push({ type: 'op', value: op });
  }

  return output;
};

export function evaluateExpression(rawExpr) {
  const cleaned = normalizeExpression(rawExpr);
  if (!cleaned) return '';

  // Trailing operator ho to remove karke evaluate karo (live preview ke liye)
  const trimmed = cleaned.replace(/[+\-*/(]+$/, '');
  if (!trimmed) return '';

  const rpn = toRpn(tokenize(trimmed));
  const stack = [];

  for (const t of rpn) {
    if (t.type === 'num') {
      stack.push(t.value);
    } else {
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) throw new Error('Invalid expression');

      let res;
      if (t.value === '+') res = a + b;
      if (t.value === '-') res = a - b;
      if (t.value === '*') res = a * b;
      if (t.value === '/') {
        if (b === 0) throw new Error('Division by zero');
        res = a / b;
      }
      stack.push(res);
    }
  }

  const finalVal = stack[0];
  if (!Number.isFinite(finalVal)) throw new Error('Math error');
  return Number(finalVal.toFixed(10)).toString();
}