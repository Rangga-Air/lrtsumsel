/* ================= LIVE CLOCK ================= */
(function(){
  const HARI = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  const BULAN3 = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const dateEl = document.getElementById('clockDate');
  const timeEl = document.getElementById('clockTime');
  function tick(){
    const now = new Date();
    if(dateEl) dateEl.textContent = `${HARI[now.getDay()]}, ${now.getDate()} ${BULAN3[now.getMonth()]} ${now.getFullYear()}`;
    if(timeEl){
      const p = n => String(n).padStart(2,'0');
      timeEl.textContent = `${p(now.getHours())}:${p(now.getMinutes())}:${p(now.getSeconds())} WIB`;
    }
  }
  tick();
  setInterval(tick, 1000);
})();

/* ================= FOOTER YEAR ================= */
(function(){
  const yearEl = document.getElementById('footerYear');
  if(yearEl) yearEl.textContent = new Date().getFullYear();
})();

/* ================= DATA ================= */
const STATIONS = ["BANDARA","ASRAMA HAJI","PUNTI KAYU","RSUD","GARUDA DEMPO","DEMANG","BUMI SRIWIJAYA","DISHUB","CINDE","AMPERA","POLRESTA","JAKABARING","DJKA"];

const MONTHS12 = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

const DATA = {
  2024: {
    months: MONTHS12,
    stations: {
      "BANDARA":        [26436,22602,19254,36395,26228,26091,27624,25021,24666,23804,23053,15157],
      "ASRAMA HAJI":     [58001,55240,55550,79455,65316,63316,70433,71604,78957,78957,75580,41856],
      "PUNTI KAYU":      [14214,14123,13292,16544,16062,14614,16879,16756,16793,16793,16516,9137],
      "RSUD":            [1116,10510,11046,12670,12730,12161,13219,14251,14251,14520,14334,7977],
      "GARUDA DEMPO":    [10651,9657,9122,11663,11129,9482,12215,14009,14009,13369,12143,6153],
      "DEMANG":          [17920,16140,15898,17176,19157,15986,21472,21613,21613,22382,21862,11949],
      "BUMI SRIWIJAYA":  [34912,34198,31207,48980,39607,36256,40868,38535,38535,44236,41953,23760],
      "DISHUB":          [5763,5770,6006,5897,5881,5328,6396,1032,1032,6986,6959,3436],
      "CINDE":           [15550,14924,13061,17017,16339,13174,16752,17429,17429,17680,17667,9559],
      "AMPERA":          [49102,42387,49315,69728,50164,53250,50871,62196,62196,52827,53847,33634],
      "POLRESTA":        [21893,21018,23568,27736,28242,24316,30446,25415,25877,35423,32572,20188],
      "JAKABARING":      [12893,9374,7437,12974,11934,14065,13261,13871,13623,11575,12523,7344],
      "DJKA":            [45488,39144,34844,67281,50323,49391,47959,52764,49558,50121,55846,28452]
    },
    totals:   [313885,295087,289600,423579,353112,337977,376200,371504,361877,388655,384692,218602],
    okupansi: [33,32,30,45,36,37,39,39,39,40,40,40]
  },
  2025: {
    months: MONTHS12,
    stations: null,
    totals:   [392423,328361,288953,452566,369690,395151,400951,373463,384793,403889,392086,444155],
    okupansi: null
  },
  2026: {
    months: MONTHS12.slice(0,6),
    stations: {
      "BANDARA":        [26556,18220,32392,22082,21177,23435],
      "ASRAMA HAJI":     [74113,60541,82044,69148,73681,75895],
      "PUNTI KAYU":      [16056,12575,15285,15491,16744,16107],
      "RSUD":            [14243,11693,12725,13549,13730,13965],
      "GARUDA DEMPO":    [11204,8510,9580,10439,10756,10453],
      "DEMANG":          [20524,16093,17378,20550,19579,19543],
      "BUMI SRIWIJAYA":  [43238,33620,49112,45183,42944,44829],
      "DISHUB":          [6305,5628,5562,6585,5895,6149],
      "CINDE":           [16592,14037,15927,17025,19007,17417],
      "AMPERA":          [59779,46119,75686,50209,58564,66882],
      "POLRESTA":        [25131,22947,26427,30762,28488,28100],
      "JAKABARING":      [12455,8006,9575,10206,13027,13636],
      "DJKA":            [52667,36530,59167,45598,50356,55068]
    },
    totals:   [378863,294519,410860,356827,373948,391479],
    okupansi: [39,34,42,38,38,41]
  }
};

const ALL_STASIUN = "__ALL__";
const fmt = n => n.toLocaleString('id-ID');

/* ================= ROUTE STRIP (signature decor) ================= */
(function drawRoute(){
  const g = document.getElementById('routeDots');
  const n = STATIONS.length;
  let html = '';
  for(let i=0;i<n;i++){
    const x = 10 + (980/(n-1))*i;
    const big = (i===0 || i===n-1);
    html += `<circle cx="${x}" cy="17" r="${big?5:3.4}" fill="${big?'#0F4C81':'#1E88E5'}" />`;
  }
  g.innerHTML = html;
})();

/* ================= POPULATE SELECTS ================= */
const tahunSel = document.getElementById('tahun');
const bulanSel = document.getElementById('bulan');
const stasiunSel = document.getElementById('stasiun');

Object.keys(DATA).forEach(y=>{
  const opt = document.createElement('option');
  opt.value = y; opt.textContent = y;
  tahunSel.appendChild(opt);
});

function populateBulan(){
  bulanSel.innerHTML = '';
  const optAll = document.createElement('option');
  optAll.value = 'ALL'; optAll.textContent = 'Semua Bulan (1 tahun)';
  bulanSel.appendChild(optAll);
  DATA[tahunSel.value].months.forEach((m,i)=>{
    const opt = document.createElement('option');
    opt.value = i; opt.textContent = m;
    bulanSel.appendChild(opt);
  });
}

function populateStasiun(){
  stasiunSel.innerHTML = '';
  const optAll = document.createElement('option');
  optAll.value = ALL_STASIUN; optAll.textContent = 'Total Semua Stasiun';
  stasiunSel.appendChild(optAll);
  const hasStations = !!DATA[tahunSel.value].stations;
  STATIONS.forEach(s=>{
    const opt = document.createElement('option');
    opt.value = s; opt.textContent = s.replace(/\w\S*/g, t => t.charAt(0)+t.substr(1).toLowerCase());
    if(!hasStations) opt.disabled = true;
    stasiunSel.appendChild(opt);
  });
}

tahunSel.addEventListener('change', ()=>{ populateBulan(); populateStasiun(); });
populateBulan();
populateStasiun();

/* ================= SEARCH LOGIC ================= */
document.getElementById('btnCari').addEventListener('click', renderResult);

function renderResult(){
  const year = tahunSel.value;
  const bulanVal = bulanSel.value;
  const stasiun = stasiunSel.value;
  const yd = DATA[year];

  document.getElementById('emptyState').style.display = 'none';
  const content = document.getElementById('resultContent');
  content.style.display = 'block';

  const noStationData = stasiun !== ALL_STASIUN && !yd.stations;
  const effectiveStasiun = noStationData ? ALL_STASIUN : stasiun;

  let series, label, okupansiSeries;
  if(effectiveStasiun === ALL_STASIUN){
    series = yd.totals;
    label = 'Total Semua Stasiun';
    okupansiSeries = yd.okupansi;
  } else {
    series = yd.stations[effectiveStasiun];
    label = titleCase(effectiveStasiun);
    okupansiSeries = null;
  }

  let html = '';
  html += `<div class="result-top"><div>
      <p class="result-label">${year} &middot; ${label}</p>
      <p class="result-station">${bulanVal==='ALL' ? 'Rekap 1 Tahun Penuh' : yd.months[bulanVal]+' '+year}</p>
    </div></div>`;

  if(noStationData){
    html += `<div class="note-box">Data rinci per stasiun untuk tahun ${year} belum tersedia dalam rekap sumber &mdash; hanya total keseluruhan penumpang per bulan yang ditampilkan.</div>`;
  }

  if(bulanVal === 'ALL'){
    // full year stats
    const total = series.reduce((a,b)=>a+b,0);
    const avg = Math.round(total/series.length);
    const maxIdx = series.indexOf(Math.max(...series));
    html += statRow([
      ['Total 1 Tahun', fmt(total)],
      ['Rata-rata / Bulan', fmt(avg)],
      ['Bulan Tertinggi', yd.months[maxIdx]]
    ]);
    html += monthTable(yd.months, series, okupansiSeries);
    html += trendChart(yd.months, series);
  } else {
    const idx = parseInt(bulanVal,10);
    const val = series[idx];
    const prevVal = idx>0 ? series[idx-1] : null;
    let deltaHtml = '&mdash;';
    if(prevVal !== null && prevVal !== 0){
      const delta = ((val-prevVal)/prevVal*100);
      const arrow = delta>=0 ? '&#9650;' : '&#9660;';
      const cls = delta>=0 ? 'up' : 'down';
      deltaHtml = `<span class="${cls}">${arrow} ${Math.abs(delta).toFixed(1)}%</span>`;
    }
    const stats = [
      ['Jumlah Penumpang', fmt(val)],
      ['vs Bulan Sebelumnya', '']
    ];
    html += `<div class="stat-row">
      <div class="stat"><p class="k">Jumlah Penumpang</p><div class="v">${fmt(val)}</div></div>
      <div class="stat"><p class="k">vs Bulan Sebelumnya</p><div class="v" style="font-size:20px;">${deltaHtml}</div></div>
      ${okupansiSeries ? `<div class="stat"><p class="k">Okupansi</p><div class="v">${okupansiSeries[idx]}<span>%</span></div></div>` : `<div class="stat"><p class="k">Rata-rata Tahun ${year}</p><div class="v" style="font-size:18px;">${fmt(Math.round(series.reduce((a,b)=>a+b,0)/series.length))}</div></div>`}
    </div>`;
    html += trendChart(yd.months, series, idx);
  }

  content.innerHTML = html;
}

function titleCase(s){
  return s.replace(/\w\S*/g, t => t.charAt(0)+t.substr(1).toLowerCase());
}

function statRow(items){
  return `<div class="stat-row">` + items.map(([k,v])=>`<div class="stat"><p class="k">${k}</p><div class="v">${v}</div></div>`).join('') + `</div>`;
}

function monthTable(months, series, okupansi){
  const total = series.reduce((a,b)=>a+b,0);
  let rows = months.map((m,i)=>`<tr><td>${m}</td><td>${fmt(series[i])}</td>${okupansi?`<td>${okupansi[i]}%</td>`:''}</tr>`).join('');
  rows += `<tr class="total-row"><td>Total</td><td>${fmt(total)}</td>${okupansi?'<td>&mdash;</td>':''}</tr>`;
  return `<table><thead><tr><th>Bulan</th><th>Jumlah Penumpang</th>${okupansi?'<th>Okupansi</th>':''}</tr></thead><tbody>${rows}</tbody></table>`;
}

function trendChart(months, series, highlightIdx){
  const w = 620, h = 150, padL = 6, padR = 6, padT = 14, padB = 26;
  const max = Math.max(...series), min = Math.min(...series);
  const range = (max-min) || 1;
  const innerW = w - padL - padR;
  const stepX = innerW/(series.length-1 || 1);
  const pts = series.map((v,i)=>{
    const x = padL + stepX*i;
    const y = padT + (h-padT-padB) * (1 - (v-min)/range);
    return [x,y];
  });
  const pathD = pts.map((p,i)=> (i===0?'M':'L') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');

  let dots = pts.map((p,i)=>{
    const isHi = highlightIdx===i;
    return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${isHi?5:3}" fill="${isHi?'#0F4C81':'#1E88E5'}" stroke="#fff" stroke-width="1.2"/>`;
  }).join('');

  let labels = months.map((m,i)=>{
    const short = m.slice(0,3);
    return `<text x="${pts[i][0].toFixed(1)}" y="${h-6}" font-size="9.5" fill="#5B6B82" text-anchor="middle">${short}</text>`;
  }).join('');

  return `<div class="chart-box">
    <p class="k">Tren Bulanan</p>
    <svg class="trend" viewBox="0 0 ${w} ${h}" width="100%" height="${h}">
      <path d="${pathD}" fill="none" stroke="#1E88E5" stroke-width="2"/>
      <path d="${pathD} L ${pts[pts.length-1][0].toFixed(1)} ${h-padB} L ${pts[0][0].toFixed(1)} ${h-padB} Z" fill="#1E88E5" opacity="0.07"/>
      ${dots}
      ${labels}
    </svg>
  </div>`;
}
