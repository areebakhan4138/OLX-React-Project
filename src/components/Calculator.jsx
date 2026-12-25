import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Calculator.css';
import { evaluateExpression } from '../utils/calcEngine';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [resetNext, setResetNext] = useState(false);

  // Animations & polish states
  const [theme, setTheme] = useState('dark');
  const [copied, setCopied] = useState(false);
  const [activeKey, setActiveKey] = useState('');
  const [resultTick, setResultTick] = useState(0);
  const [errorShake, setErrorShake] = useState(false);
  const keyTimerRef = useRef(null);

  const flashKey = useCallback((label) => {
    setActiveKey(label);
    if (keyTimerRef.current) clearTimeout(keyTimerRef.current);
    keyTimerRef.current = setTimeout(() => setActiveKey(''), 150);
  }, []);

  const triggerErrorShake = useCallback(() => {
    setErrorShake(true);
    setTimeout(() => setErrorShake(false), 420);
  }, []);

  const handleNumber = useCallback(
    (num) => {
      flashKey(num);
      if (resetNext || display === '0' || display === 'Error') {
        setDisplay(num);
        setResetNext(false);
      } else {
        setDisplay((prev) => prev + num);
      }
    },
    [display, flashKey, resetNext]
  );

  const handleDecimal = useCallback(() => {
    flashKey('.');
    if (resetNext || display === 'Error') {
      setDisplay('0.');
      setResetNext(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay((prev) => prev + '.');
    }
  }, [display, flashKey, resetNext]);

  const handleOperator = useCallback(
    (op) => {
      if (display === 'Error') return;
      flashKey(op);
      setExpression(display + ' ' + op + ' ');
      setResetNext(true);
    },
    [display, flashKey]
  );

  const handleClear = useCallback(() => {
    flashKey('AC');
    setDisplay('0');
    setExpression('');
    setResetNext(false);
  }, [flashKey]);

  const handleBackspace = useCallback(() => {
    if (resetNext || display === 'Error') return;
    flashKey('⌫');
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  }, [display, flashKey, resetNext]);

  const handleEquals = useCallback(() => {
    if (!expression || display === 'Error') return;
    flashKey('=');

    const parts = expression.trim().split(' ');
    const num1 = parseFloat(parts[0]);
    const operator = parts[1];
    const num2 = parseFloat(display);

    let result = 0;

    if (operator === '+') {
      result = num1 + num2;
    } else if (operator === '-') {
      result = num1 - num2;
    } else if (operator === '×') {
      result = num1 * num2;
    } else if (operator === '÷') {
      if (num2 === 0) {
        setDisplay('Error');
        setExpression('');
        setResetNext(true);
        setResultTick((t) => t + 1);
        triggerErrorShake();
        return;
      }
      result = num1 / num2;
    }

    const cleanResult = Number.isInteger(result)
      ? result.toString()
      : parseFloat(result.toFixed(6)).toString();

    setExpression(`${num1} ${operator} ${num2} =`);
    setDisplay(cleanResult);
    setResetNext(true);
    setResultTick((t) => t + 1);
  }, [display, expression, flashKey, triggerErrorShake]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(display);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') handleNumber(e.key);
      else if (e.key === '.') handleDecimal();
      else if (e.key === '+') handleOperator('+');
      else if (e.key === '-') handleOperator('-');
      else if (e.key === '*') handleOperator('×');
      else if (e.key === '/') {
        e.preventDefault();
        handleOperator('÷');
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        handleEquals();
      } else if (e.key === 'Backspace') handleBackspace();
      else if (e.key === 'Escape') handleClear();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleNumber,
    handleDecimal,
    handleOperator,
    handleEquals,
    handleBackspace,
    handleClear,
  ]);

  const pressed = (label) => (activeKey === label ? 'is-pressed' : '');

  return (
    <div className={`calc-page theme-${theme}`}>
      <div className="calc-orb orb-one" aria-hidden="true" />
      <div className="calc-orb orb-two" aria-hidden="true" />

      {/* Top Bar */}
      <div className="calc-top-bar">
        <Link to="/" className="calc-back-link">
          ← Back to OLX Home
        </Link>

        <button
          type="button"
          className="calc-theme-btn"
          onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        >
          {theme === 'dark' ? '☀ Ivory Light' : '☾ Dark Glass'}
        </button>
      </div>

      {/* Calculator Card */}
      <div className={`calc-card ${errorShake ? 'is-shaking' : ''}`}>
        <div className="calc-header">
          <h2>Calculator</h2>
          <button type="button" className="calc-copy-btn" onClick={handleCopy}>
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>

        <div className="calc-screen">
          <div className="calc-expression">{expression || '\u00A0'}</div>
          <div key={resultTick} className="calc-display calc-display-pop">
            {display}
          </div>
        </div>

        <div className="calc-buttons">
          <button type="button" className={`btn btn-clear ${pressed('AC')}`} onClick={handleClear}>
            AC
          </button>
          <button type="button" className={`btn btn-util ${pressed('⌫')}`} onClick={handleBackspace}>
            ⌫
          </button>
          <button type="button" className={`btn btn-op ${pressed('÷')}`} onClick={() => handleOperator('÷')}>
            ÷
          </button>
          <button type="button" className={`btn btn-op ${pressed('×')}`} onClick={() => handleOperator('×')}>
            ×
          </button>

          <button type="button" className={`btn ${pressed('7')}`} onClick={() => handleNumber('7')}>7</button>
          <button type="button" className={`btn ${pressed('8')}`} onClick={() => handleNumber('8')}>8</button>
          <button type="button" className={`btn ${pressed('9')}`} onClick={() => handleNumber('9')}>9</button>
          <button type="button" className={`btn btn-op ${pressed('-')}`} onClick={() => handleOperator('-')}>
            −
          </button>

          <button type="button" className={`btn ${pressed('4')}`} onClick={() => handleNumber('4')}>4</button>
          <button type="button" className={`btn ${pressed('5')}`} onClick={() => handleNumber('5')}>5</button>
          <button type="button" className={`btn ${pressed('6')}`} onClick={() => handleNumber('6')}>6</button>
          <button type="button" className={`btn btn-op ${pressed('+')}`} onClick={() => handleOperator('+')}>
            +
          </button>

          <button type="button" className={`btn ${pressed('1')}`} onClick={() => handleNumber('1')}>1</button>
          <button type="button" className={`btn ${pressed('2')}`} onClick={() => handleNumber('2')}>2</button>
          <button type="button" className={`btn ${pressed('3')}`} onClick={() => handleNumber('3')}>3</button>
          <button type="button" className={`btn btn-equals ${pressed('=')}`} onClick={handleEquals}>
            =
          </button>

          <button type="button" className={`btn btn-zero ${pressed('0')}`} onClick={() => handleNumber('0')}>
            0
          </button>
          <button type="button" className={`btn ${pressed('.')}`} onClick={handleDecimal}>
            .
          </button>
        </div>
      </div>
    </div>
  );
}