const $ = id => document.getElementById(id), D = [8, 10, 12, 16, 20, 22, 25, 28, 32, 36];
const opts = D.map(d => `<option value="${d}">${d} mm</option>`).join('');
$('d').innerHTML = opts; $('sd').innerHTML = opts; $('d').value = 12; $('sd').value = 10;
const f = (x, p = 2) => x.toLocaleString('en-US', { maximumFractionDigits: p });
function wt() {
  const d = +$('d').value, L = +$('len').value, n = +$('n').value, r = +$('rate').value;
  if (!(L > 0 && n > 0)) { $('w').textContent = ''; return; }
  const kg = barWeight(d, L, n);
  $('w').innerHTML = `<div class="big">${f(kg)} kg</div>${f(kg / 1000, 4)} টন · ${f(kgPerM(d), 3)} kg/m · মোট ${f(L * n)} m` + (r > 0 ? `<br>আনুমানিক খরচ: ৳ ${f(kg * r, 0)}` : '');
}
function st() {
  try {
    const b = +$('sb').value, h = +$('sh').value, c = +$('sc').value, d = +$('sd').value, sp = +$('sp').value, span = +$('ss').value;
    const l = stirrupLength(b, h, c, d), cnt = stirrupCount(span, sp);
    $('s').innerHTML = `প্রতিটি রিং ≈ <b style="display:inline">${f(l, 3)} m</b> · ${cnt} টি রিং · মোট ${f(l * cnt)} m · ওজন ≈ ${f(l * cnt * kgPerM(d))} kg`;
  } catch (e) { $('s').textContent = e.message; }
}
$('tbl').innerHTML = '<tr><th>ব্যাস (mm)</th><th>kg/m</th><th>m/ton</th><th>12 m রড (kg)</th></tr>' + D.map(d => `<tr><td>${d}</td><td>${f(kgPerM(d), 3)}</td><td>${f(1000 / kgPerM(d), 1)}</td><td>${f(kgPerM(d) * 12, 2)}</td></tr>`).join('');
document.querySelectorAll('input,select').forEach(e => e.addEventListener('input', () => { wt(); st(); })); wt(); st();
