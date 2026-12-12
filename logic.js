// Mild/deformed steel density 7850 kg/m3. Weight per metre = pi/4 * d^2 * 7850 (d in m).
const DENSITY = 7850;
const kgPerM = d_mm => Math.PI / 4 * Math.pow(d_mm / 1000, 2) * DENSITY;
const barWeight = (d_mm, length_m, count = 1) => kgPerM(d_mm) * length_m * count;
// Stirrup/ring: rectangle b x h (outer, mm), cover c (mm each side) -> cut length with two 135-degree hooks (hook length each in bar diameters)
function stirrupLength(b, h, cover, d, hookDia = 10) {
  const bi = b - 2 * cover, hi = h - 2 * cover; if (bi <= 0 || hi <= 0) throw new Error('Cover too large for section');
  return (2 * (bi + hi) + 2 * hookDia * d) / 1000; // metres: perimeter of bar centre-line approximated by out-to-out of stirrup + hooks
}
const stirrupCount = (span_m, spacing_mm) => Math.floor(span_m * 1000 / spacing_mm) + 1;
if (typeof module !== 'undefined') module.exports = { kgPerM, barWeight, stirrupLength, stirrupCount, DENSITY };
