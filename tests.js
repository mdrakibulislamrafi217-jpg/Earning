/**
 * CalcPro Automated Unit Test Suite
 * Extracts and tests the exact CalcEngine & ProgEngine embedded in index.html.
 * Run with: node tests.js
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const htmlPath = path.join(__dirname, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

const match = html.match(/\/\* BEGIN_ENGINE \*\/([\s\S]*?)\/\* END_ENGINE \*\//);
assert.ok(match, 'Could not locate CalcEngine/ProgEngine block inside index.html');

// Load engines in an isolated VM context
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(match[1] + '\nthis.CalcEngine = CalcEngine; this.ProgEngine = ProgEngine;', sandbox);

const { CalcEngine, ProgEngine } = sandbox;
assert.ok(CalcEngine && ProgEngine, 'Engines failed to initialize');

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  PASS  ${name}`);
  } catch (err) {
    console.error(`  FAIL  ${name}`);
    console.error('       ', err.message);
    process.exitCode = 1;
  }
}

console.log('\nCalcPro Unit Tests\n==================');

// 1. Basic arithmetic & precedence
test('Basic arithmetic (+, -, *, /)', () => {
  assert.equal(CalcEngine.evaluate('12 + 8'), 20);
  assert.equal(CalcEngine.evaluate('50 − 17'), 33);
  assert.equal(CalcEngine.evaluate('7 × 6'), 42);
  assert.equal(CalcEngine.evaluate('144 ÷ 12'), 12);
});

test('Operator precedence & parentheses', () => {
  assert.equal(CalcEngine.evaluate('2 + 3 × 4'), 14);
  assert.equal(CalcEngine.evaluate('(2 + 3) × 4'), 20);
  assert.equal(CalcEngine.evaluate('10 - 2^3 + 4 / 2'), 4);
  assert.equal(CalcEngine.evaluate('((1 + 2) * (3 + 4)) / 7'), 3);
});

test('Auto-close trailing parentheses', () => {
  assert.equal(CalcEngine.evaluate('sin(30', { angleMode: 'DEG' }), 0.5);
  assert.equal(CalcEngine.evaluate('2 * (3 + (4 * 5'), 46);
});

test('Floating-point precision cleanup (no IEEE-754 noise)', () => {
  assert.equal(CalcEngine.evaluate('0.1 + 0.2'), 0.3);
  assert.equal(CalcEngine.evaluate('0.3 - 0.1'), 0.2);
  assert.equal(CalcEngine.evaluate('1.005 * 100'), 100.5);
  assert.equal(CalcEngine.evaluate('0.14 * 100'), 14);
  // Preserves legitimate tiny scientific values
  assert.equal(CalcEngine.evaluate('1e-20'), 1e-20);
  assert.equal(CalcEngine.evaluate('1.5E-6 * 2'), 3e-6);
});

test('Right-associative powers & unary minus', () => {
  assert.equal(CalcEngine.evaluate('2^3^2'), 512);
  assert.equal(CalcEngine.evaluate('-3^2'), -9);
  assert.equal(CalcEngine.evaluate('(-3)^2'), 9);
  assert.equal(CalcEngine.evaluate('2^-3'), 0.125);
  assert.equal(CalcEngine.evaluate('--5'), 5);
});

test('Implicit multiplication', () => {
  assert.equal(CalcEngine.evaluate('2(3+4)'), 14);
  assert.equal(CalcEngine.evaluate('(2+3)(4+5)'), 45);
  assert.ok(Math.abs(CalcEngine.evaluate('2π') - 2 * Math.PI) < 1e-12);
  assert.ok(Math.abs(CalcEngine.evaluate('π2') - 2 * Math.PI) < 1e-12);
  assert.equal(CalcEngine.evaluate('2sqrt(9)'), 6);
  assert.equal(CalcEngine.evaluate('2sin(30)', { angleMode: 'DEG' }), 1);
  assert.equal(CalcEngine.evaluate('3Ans', { ans: 15 }), 45);
  assert.equal(CalcEngine.evaluate('Ans2', { ans: 15 }), 30);
  assert.ok(Math.abs(CalcEngine.evaluate('pi2') - 2 * Math.PI) < 1e-12);
  assert.ok(Math.abs(CalcEngine.evaluate('e2') - 2 * Math.E) < 1e-12);
  assert.equal(CalcEngine.evaluate('sin30', { angleMode: 'DEG' }), 0.5);
  assert.equal(CalcEngine.evaluate('log100'), 2);
  // Distinguish 2e3 (scientific notation) from 2e (2 * Euler's number)
  assert.equal(CalcEngine.evaluate('2e3'), 2000);
  assert.ok(Math.abs(CalcEngine.evaluate('2e') - 2 * Math.E) < 1e-12);
});

test('Smart calculator percentages', () => {
  assert.equal(CalcEngine.evaluate('50%'), 0.5);
  assert.equal(CalcEngine.evaluate('200 × 15%'), 30);
  assert.equal(CalcEngine.evaluate('200 + 10%'), 220);
  assert.equal(CalcEngine.evaluate('200 - 15%'), 170);
  assert.equal(CalcEngine.evaluate('200 + 10% + 5%'), 231);
  assert.equal(CalcEngine.evaluate('50% + 25%'), 0.75);
});

test('Trigonometry in DEG, RAD, GRAD with exact poles/zeros', () => {
  assert.equal(CalcEngine.evaluate('sin(0)', { angleMode: 'DEG' }), 0);
  assert.equal(CalcEngine.evaluate('sin(30)', { angleMode: 'DEG' }), 0.5);
  assert.equal(CalcEngine.evaluate('sin(180)', { angleMode: 'DEG' }), 0);
  assert.equal(CalcEngine.evaluate('cos(90)', { angleMode: 'DEG' }), 0);
  assert.equal(CalcEngine.evaluate('cos(60)', { angleMode: 'DEG' }), 0.5);
  assert.equal(CalcEngine.evaluate('tan(45)', { angleMode: 'DEG' }), 1);
  assert.equal(CalcEngine.evaluate('asin(0.5)', { angleMode: 'DEG' }), 30);
  assert.equal(CalcEngine.evaluate('acos(0.5)', { angleMode: 'DEG' }), 60);
  assert.equal(CalcEngine.evaluate('atan(1)', { angleMode: 'DEG' }), 45);

  assert.equal(CalcEngine.evaluate('sin(π)', { angleMode: 'RAD' }), 0);
  assert.equal(CalcEngine.evaluate('cos(π/2)', { angleMode: 'RAD' }), 0);

  assert.equal(CalcEngine.evaluate('sin(100)', { angleMode: 'GRAD' }), 1);
  assert.equal(CalcEngine.evaluate('sin(200)', { angleMode: 'GRAD' }), 0);
  assert.equal(CalcEngine.evaluate('tan(50)', { angleMode: 'GRAD' }), 1);
  assert.equal(CalcEngine.evaluate('atan(1)', { angleMode: 'GRAD' }), 50);
});

test('Logs, roots, factorial, modulo, reciprocal, hyperbolic', () => {
  assert.equal(CalcEngine.evaluate('log(1000)'), 3);
  assert.equal(CalcEngine.evaluate('ln(e)'), 1);
  assert.equal(CalcEngine.evaluate('log2(1024)'), 10);
  assert.equal(CalcEngine.evaluate('√(81)'), 9);
  assert.equal(CalcEngine.evaluate('∛(27)'), 3);
  assert.equal(CalcEngine.evaluate('pow10(4)'), 10000);
  assert.equal(CalcEngine.evaluate('pow2(8)'), 256);
  assert.equal(CalcEngine.evaluate('inv(4)'), 0.25);
  assert.equal(CalcEngine.evaluate('0!'), 1);
  assert.equal(CalcEngine.evaluate('5!'), 120);
  assert.equal(CalcEngine.evaluate('17 mod 5'), 2);
  assert.equal(CalcEngine.evaluate('abs(-42.5)'), 42.5);
  assert.equal(CalcEngine.evaluate('cosh(0)'), 1);
  assert.equal(CalcEngine.evaluate('sinh(0)'), 0);
});

test('Domain, overflow, and division-by-zero errors', () => {
  assert.throws(() => CalcEngine.evaluate('5 / 0'), /divide by 0/i);
  assert.throws(() => CalcEngine.evaluate('5 mod 0'), /divide by 0/i);
  assert.throws(() => CalcEngine.evaluate('inv(0)'), /divide by 0/i);
  assert.throws(() => CalcEngine.evaluate('tan(90)', { angleMode: 'DEG' }), /Undefined/);
  assert.throws(() => CalcEngine.evaluate('tan(270)', { angleMode: 'DEG' }), /Undefined/);
  assert.throws(() => CalcEngine.evaluate('tan(π/2)', { angleMode: 'RAD' }), /Undefined/);
  assert.throws(() => CalcEngine.evaluate('tan(100)', { angleMode: 'GRAD' }), /Undefined/);
  assert.throws(() => CalcEngine.evaluate('sqrt(-4)'), /Domain error/);
  assert.throws(() => CalcEngine.evaluate('log(0)'), /Domain error/);
  assert.throws(() => CalcEngine.evaluate('ln(-1)'), /Domain error/);
  assert.throws(() => CalcEngine.evaluate('asin(1.5)'), /Domain error/);
  assert.throws(() => CalcEngine.evaluate('(-3)!'), /Domain error/);
  assert.throws(() => CalcEngine.evaluate('2.5!'), /Domain error/);
  assert.throws(() => CalcEngine.evaluate('171!'), /Overflow/);
  assert.throws(() => CalcEngine.evaluate('10^400'), /Overflow/);
  assert.throws(() => CalcEngine.evaluate('2 + * 3'), /Syntax error/);
});

test('Bengali digit input parsing & output formatting', () => {
  assert.equal(CalcEngine.evaluate('১২৩ + ৭৭'), 200);
  assert.equal(CalcEngine.formatNumber(1234567.89, 'AUTO', false), '1,234,567.89');
  assert.equal(CalcEngine.formatNumber(1234.5, 'FIX2', false), '1,234.50');
  assert.equal(CalcEngine.formatNumber(1234.5, 'FIX4', false), '1,234.5000');
  assert.equal(CalcEngine.formatNumber(2500, 'SCI', false), '2.5e+3');
  assert.equal(CalcEngine.formatNumber(1234.5, 'FIX2', true), '১,২৩৪.৫০');
});

test('Programmer mode: exact 64-bit BigInt & two\'s complement', () => {
  // 8-bit wrap and signed interpretation
  assert.equal(ProgEngine.toSigned(0xFFn, 8), -1n);
  assert.equal(ProgEngine.toSigned(0x80n, 8), -128n);
  assert.equal(ProgEngine.applyBinary('ADD', 127n, 1n, 8), 0x80n);
  assert.equal(ProgEngine.toSigned(ProgEngine.applyBinary('ADD', 127n, 1n, 8), 8), -128n);

  // Bitwise ops
  assert.equal(ProgEngine.applyBinary('AND', 0b1100n, 0b1010n, 8), 0b1000n);
  assert.equal(ProgEngine.applyBinary('OR',  0b1100n, 0b1010n, 8), 0b1110n);
  assert.equal(ProgEngine.applyBinary('XOR', 0b1100n, 0b1010n, 8), 0b0110n);
  assert.equal(ProgEngine.applyUnary('NOT',  0b00001111n, 8), 0b11110000n);
  assert.equal(ProgEngine.applyUnary('NEG',  5n, 8), 251n);

  // Shifts & rotates
  assert.equal(ProgEngine.applyBinary('LSH', 1n, 4n, 8), 16n);
  assert.equal(ProgEngine.applyBinary('LSH', 1n, 8n, 8), 0n);
  assert.equal(ProgEngine.applyBinary('RSH', 0x80n, 1n, 8), 0xC0n); // arithmetic sign extend
  assert.equal(ProgEngine.applyUnary('ROL', 0x81n, 8), 0x03n);
  assert.equal(ProgEngine.applyUnary('ROR', 0x81n, 8), 0xC0n);

  // Full 64-bit precision (beyond JS Number.MAX_SAFE_INTEGER)
  const bigA = 0x7FFFFFFFFFFFFFFEn;
  const bigB = 1n;
  assert.equal(ProgEngine.applyBinary('ADD', bigA, bigB, 64), 0x7FFFFFFFFFFFFFFFn);
  assert.equal(ProgEngine.formatBase(0xDEADBEEFn, 16, 32), 'DEAD BEEF');
  assert.equal(ProgEngine.formatBase(0b10110n, 2, 8), '0001 0110');
  assert.throws(() => ProgEngine.applyBinary('DIV', 10n, 0n, 32), /divide by 0/i);
});

test('Static safety check: zero eval() or new Function() in index.html', () => {
  assert.ok(!/\beval\s*\(/.test(html), 'Found eval() in index.html');
  assert.ok(!/\bnew\s+Function\s*\(/.test(html), 'Found new Function() in index.html');
  assert.ok(!/https?:\/\/[^\s'"]+\.(js|css)/i.test(html), 'Found external JS/CSS dependency');
});

console.log(`\nResult: ${passed} test groups passed.\n`);
