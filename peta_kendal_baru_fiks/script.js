const COLS = [['Perawat','Perawat'],['Bidan','Bidan'],['Tenaga_Kefarmasian','Farmasi'],['Tenaga_Gizi','Gizi'],['Dokter','Dokter'],['Jumlah_RumahSakit','RS'],['Jumlah_Puskesmas','Puskesmas'],['Jumlah_Posyandu','Posyandu']];
const NAKES = ['Perawat','Bidan','Tenaga_Kefarmasian','Tenaga_Gizi','Dokter'];
DATA.forEach(r => r.Total = NAKES.reduce((s,k) => s + r[k], 0));
const $ = id => document.getElementById(id);
const fmt = n => n.toLocaleString('id-ID');
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g,'');

// navigasi antar halaman
function show() {
  const p = (location.hash || '#beranda').slice(1);
  const page = ['beranda','peta','data','ketimpangan','tentang'].includes(p) ? p : 'beranda';
  document.querySelectorAll('.page').forEach(s => s.classList.toggle('on', s.id === page));
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.page === page));
}
window.addEventListener('hashchange', show);

// beranda
const sum = k => DATA.reduce((s,r) => s + r[k], 0);
$('stats').innerHTML = [['Kecamatan',DATA.length],['Tenaga kesehatan',sum('Total')],['Rumah sakit',sum('Jumlah_RumahSakit')],['Puskesmas',sum('Jumlah_Puskesmas')],['Posyandu',sum('Jumlah_Posyandu')]]
  .map(([a,b]) => `<div><dt>${a}</dt><dd>${fmt(b)}</dd></div>`).join('');
const tp = [...DATA].sort((a,b) => b.Total - a.Total), n = tp.length, noRS = DATA.filter(r => !r.Jumlah_RumahSakit).length;
$('finds').innerHTML = [`Tenaga kesehatan paling banyak ada di ${tp[0].Kecamatan} (${fmt(tp[0].Total)}), ${tp[1].Kecamatan} (${fmt(tp[1].Total)}), dan ${tp[2].Kecamatan} (${fmt(tp[2].Total)}).`,
 `Paling sedikit ada di ${tp[n-1].Kecamatan} (${fmt(tp[n-1].Total)}) dan ${tp[n-2].Kecamatan} (${fmt(tp[n-2].Total)}).`,
 `Hanya ${n-noRS} dari ${n} kecamatan yang memiliki rumah sakit; semua kecamatan memiliki Puskesmas.`].map(t => `<li>${t}</li>`).join('');

// data
let sortKey = 'Kecamatan', asc = true;
const HEAD = [['Kecamatan','Kecamatan'],...COLS,['Total','Total nakes']];
function renderTable() {
  const q = norm($('cari').value);
  const rows = DATA.filter(r => norm(r.Kecamatan).includes(q)).sort((a,b) => (a[sortKey] > b[sortKey] ? 1 : -1) * (asc ? 1 : -1));
  $('tabel').innerHTML = '<thead><tr>' + HEAD.map(([k,l]) => `<th data-k="${k}">${l}${k===sortKey ? (asc?' ▲':' ▼') : ''}</th>`).join('') + '</tr></thead><tbody>' +
    rows.map(r => '<tr>' + HEAD.map(([k]) => `<td>${k==='Kecamatan' ? r[k] : fmt(r[k])}</td>`).join('') + '</tr>').join('') + '</tbody>';
  $('tabel').querySelectorAll('th').forEach(th => th.onclick = () => { const k = th.dataset.k; asc = (k === sortKey) ? !asc : (k === 'Kecamatan'); sortKey = k; renderTable(); });
}
$('cari').addEventListener('input', renderTable);
renderTable();
const max = Math.max(...DATA.map(r => r.Total));
$('bars').innerHTML = tp.map(r => `<div class="bar"><span>${r.Kecamatan}</span><div style="width:${r.Total/max*100}%"></div><span>${fmt(r.Total)}</span></div>`).join('');

// ketimpangan fasilitas vs tenaga kesehatan
(function () {
  const rows = DATA.map(r => ({ k: r.Kecamatan, n: r.Total, f: r.Jumlah_RumahSakit + r.Jumlah_Puskesmas }));
  const sn = rows.reduce((s, r) => s + r.n, 0), sf = rows.reduce((s, r) => s + r.f, 0);
  rows.forEach(r => { r.pn = r.n / sn * 100; r.pf = r.f / sf * 100; r.sel = r.pn - r.pf; r.rasio = r.n / r.f; });
  const gini = a => { const x = [...a].sort((p, q) => p - q), m = x.length, t = x.reduce((s, v) => s + v, 0); return 2 * x.reduce((s, v, i) => s + (i + 1) * v, 0) / (m * t) - (m + 1) / m; };
  const dis = rows.reduce((s, r) => s + Math.abs(r.sel), 0) / 2;
  const f = (v, d = 1, sign = false) => (sign && v > 0 ? '+' : '') + v.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
  $('kstats').innerHTML = [['Tenaga per fasilitas (rata-rata)', f(sn / sf)], ['Gini tenaga kesehatan', f(gini(rows.map(r => r.n)), 2)], ['Gini fasilitas', f(gini(rows.map(r => r.f)), 2)], ['Indeks dissimilaritas', f(dis) + '%']]
    .map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  const byS = [...rows].sort((a, b) => b.sel - a.sel), byR = [...rows].sort((a, b) => b.rasio - a.rasio);
  const top = byS.slice(0, 2), low = byS.slice(-3).reverse();
  $('kfinds').innerHTML = [
    `Tenaga kesehatan lebih banyak daripada porsi fasilitasnya di ${top[0].k} (${f(top[0].sel, 1, true)} poin) dan ${top[1].k} (${f(top[1].sel, 1, true)} poin).`,
    `Fasilitas relatif kurang terisi tenaga di ${low[0].k} (${f(low[0].sel, 1, true)} poin), ${low[1].k} (${f(low[1].sel, 1, true)}), dan ${low[2].k} (${f(low[2].sel, 1, true)}).`,
    `Beban tenaga per fasilitas berkisar ${f(byR[byR.length - 1].rasio, 0)} (${byR[byR.length - 1].k}) sampai ${f(byR[0].rasio, 0)} (${byR[0].k}). Sebaran tenaga (Gini ${f(gini(rows.map(r => r.n)), 2)}) lebih timpang daripada sebaran fasilitas (Gini ${f(gini(rows.map(r => r.f)), 2)}).`
  ].map(t => `<li>${t}</li>`).join('');
  const mx = Math.max(...rows.map(r => Math.abs(r.sel)));
  $('kbars').innerHTML = byS.map(r => `<div class="drow"><span>${r.k}</span><div class="dtrack"><div class="dfill ${r.sel >= 0 ? 'pos' : 'neg'}" style="width:${Math.abs(r.sel) / mx * 50}%"></div></div><span>${f(r.sel, 1, true)}</span></div>`).join('');
  const H = ['Kecamatan', 'Tenaga', 'Fasilitas', 'Tenaga/fasilitas', 'Pangsa tenaga (%)', 'Pangsa fasilitas (%)', 'Selisih (poin)'];
  $('ktabel').innerHTML = '<thead><tr>' + H.map(h => `<th>${h}</th>`).join('') + '</tr></thead><tbody>' +
    byS.map(r => `<tr><td>${r.k}</td><td>${fmt(r.n)}</td><td>${r.f}</td><td>${f(r.rasio)}</td><td>${f(r.pn, 2)}</td><td>${f(r.pf, 2)}</td><td>${f(r.sel, 2, true)}</td></tr>`).join('') + '</tbody>';
})();

show();
