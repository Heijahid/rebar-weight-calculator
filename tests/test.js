const assert = require('assert'); const R = require('../logic.js');
const near = (a, b, t) => assert.ok(Math.abs(a - b) < t, a + ' vs ' + b);
// Widely quoted values: d^2/162.2 kg/m
near(R.kgPerM(10), 0.6165, 1e-3); near(R.kgPerM(12), 0.8878, 1e-3); near(R.kgPerM(16), 1.578, 1e-3);
near(R.kgPerM(20), 2.466, 1e-3); near(R.kgPerM(25), 3.853, 1e-3);
for (const d of [8, 10, 12, 16, 20, 22, 25, 28, 32, 36]) near(R.kgPerM(d), d * d / 162.2, 0.003 * d * d / 162.2 + 1e-6);
near(R.barWeight(12, 12, 10), 0.8878 * 120, 0.2);
near(R.stirrupLength(300, 450, 40, 10), (2 * (220 + 370) + 200) / 1000, 1e-9);
assert.strictEqual(R.stirrupCount(3, 150), 21);
assert.throws(() => R.stirrupLength(60, 60, 40, 8));
console.log('rebar tests passed');
