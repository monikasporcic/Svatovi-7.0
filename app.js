
const STORAGE_KEY = 'svatovi-planer-pro-v4';
const ZOOM_KEY = 'svatovi-planer-hall-zoom-v4';
const DEFAULT_STATE = {
  guestsText: "Mladenka Ana Horvat,mladenka,mladenci\nMladoženja Marko Marić,mladoženja,mladenci\nKuma Ivana Kovač,mladenka,kumovi\nKum Ivan Novak,mladoženja,kumovi\nMama mladenke Marija Horvat,mladenka,obitelj\nTata mladenke Petar Horvat,mladenka,obitelj\nMama mladoženje Katarina Marić,mladoženja,obitelj\nTata mladoženje Josip Marić,mladoženja,obitelj\nMarija Perić,mladenka,bratići\nPetar Vuković,mladoženja,\nEma Radić,mladenka,bratići\nMihael Vuković Perić,mladoženja,posao\nHelena Novak,mladenka,rodbina\nMarko Novak Kralj,mladoženja,rodbina\nBarbara Blažević,mladenka,prijatelji\nGabriel Blažević,mladoženja,bratići\nTea Brkić Barišić,mladenka,\nLuka Kralj,mladoženja,kolegice\nMia Božić,mladenka,\nMarko Marić,mladoženja,\nDora Blažević Barišić,mladenka,susjedi\nNikola Radić Horvat,mladoženja,rodbina\nLea Knežević,mladenka,\nDino Novak Pavić,mladoženja,fakultet\nTea Knežević Novak,mladenka,susjedi\nMarko Vidović,mladoženja,obitelj\nEma Perić,mladenka,kolegice\nDino Radić,mladoženja,prijatelji\nIva Perić,mladenka,obitelj\nAnte Marić,mladoženja,\nLea Vidović,mladenka,kolegice\nDino Kralj Kovač,mladoženja,kolegice\nAna Vidović,mladenka,fakultet\nDominik Jurić,mladoženja,\nMatea Božić Knežević,mladenka,prijatelji\nAntonio Božić Barišić,mladoženja,\nAna Tomić,mladenka,posao\nDino Jurić Barišić,mladoženja,obitelj\nLana Brkić,mladenka,fakultet\nTomislav Perić,mladoženja,rodbina\nIva Vuković Tomić,mladenka,susjedi\nTomislav Jurić,mladoženja,\nTea Rajić,mladenka,rodbina\nMarko Horvat Pavić,mladoženja,rodbina\nMartina Marić,mladenka,prijatelji\nMarko Milić,mladoženja,prijatelji\nPaula Horvat,mladenka,rodbina\nMario Perić,mladoženja,obitelj\nLucija Perić,mladenka,prijatelji\nTomislav Marić,mladoženja,obitelj\nEma Grgić,mladenka,bratići\nLuka Horvat,mladoženja,prijatelji\nMartina Brkić Marić,mladenka,kolegice\nLuka Tomić,mladoženja,susjedi\nNika Perić Božić,mladenka,fakultet\nAnte Novak,mladoženja,fakultet\nNika Grgić,mladenka,prijatelji\nKarlo Jurić,mladoženja,posao\nDora Vuković,mladenka,obitelj\nFilip Božić,mladoženja,rodbina\nDora Radić Jurić,mladenka,fakultet\nStjepan Perić,mladoženja,kolegice\nIvana Kralj,mladenka,rodbina\nFilip Horvat,mladoženja,fakultet\nNika Božić,mladenka,rodbina\nMario Blažević,mladoženja,bratići\nIvana Kralj Radić,mladenka,susjedi\nNikola Brkić Vidović,mladoženja,rodbina\nPetra Božić,mladenka,rodbina\nMarko Knežević,mladoženja,\nIva Kralj,mladenka,bratići\nAntonio Novak,mladoženja,fakultet\nDora Grgić,mladenka,susjedi\nMatej Božić Horvat,mladoženja,\nPetra Perić,mladenka,bratići\nMarko Radić,mladoženja,rodbina\nAna Knežević,mladenka,prijatelji\nKarlo Grgić Vuković,mladoženja,obitelj\nMartina Milić Radić,mladenka,rodbina\nKarlo Vuković,mladoženja,obitelj\nMatea Babić,mladenka,susjedi\nMario Grgić Tomić,mladoženja,\nBarbara Perić,mladenka,\nPetar Pavić,mladoženja,kolegice\nLana Vidović Marić,mladenka,bratići\nFilip Rajić,mladoženja,kolegice\nIva Grgić,mladenka,\nTomislav Barišić,mladoženja,prijatelji\nMia Radić Blažević,mladenka,susjedi\nLuka Horvat Novak,mladoženja,fakultet\nPaula Radić,mladenka,bratići\nMatej Blažević,mladoženja,susjedi\nLana Horvat,mladenka,obitelj\nStjepan Brkić,mladoženja,susjedi\nLea Blažević,mladenka,kolegice\nAntonio Novak Brkić,mladoženja,prijatelji\nTea Novak,mladenka,\nMarko Božić,mladoženja,\nTea Horvat,mladenka,\nStjepan Rajić,mladoženja,kolegice\nBarbara Vuković,mladenka,obitelj\nMatej Radić,mladoženja,prijatelji\nIva Milić,mladenka,susjedi\nAntonio Grgić,mladoženja,\nPetra Grgić,mladenka,posao\nLovro Kralj Radić,mladoženja,rodbina\nLucija Pavić,mladenka,fakultet\nLuka Marić Brkić,mladoženja,fakultet\nDora Barišić,mladenka,\nMatej Barišić Jurić,mladoženja,prijatelji\nSara Pavić Božić,mladenka,posao\nBorna Grgić,mladoženja,fakultet\nNika Marić Blažević,mladenka,\nKarlo Kralj,mladoženja,posao\nEma Jurić,mladenka,fakultet\nIvan Grgić,mladoženja,obitelj\nHelena Jurić Grgić,mladenka,\nPetar Perić,mladoženja,kolegice\nKatarina Jurić,mladenka,\nIvan Kralj,mladoženja,\nIva Knežević,mladenka,\nAnte Milić,mladoženja,obitelj\nKatarina Knežević,mladenka,rodbina\nMario Vidović,mladoženja,bratići\nIva Radić Milić,mladenka,rodbina\nMarko Perić,mladoženja,posao\nAna Radić Babić,mladenka,prijatelji\nIvan Šimić,mladoženja,obitelj\nLucija Kralj,mladenka,kolegice\nPetar Barišić,mladoženja,obitelj\nLucija Brkić Kovač,mladenka,bratići\nGabriel Pavić,mladoženja,obitelj\nMatea Knežević,mladenka,posao\nPetar Šimić,mladoženja,\nIvana Knežević,mladenka,\nLuka Rajić,mladoženja,\nPaula Jurić,mladenka,\nAntonio Božić,mladoženja,bratići\nHelena Brkić,mladenka,prijatelji\nDominik Rajić,mladoženja,\nLea Brkić,mladenka,\nKarlo Rajić,mladoženja,\nMartina Babić,mladenka,prijatelji\nMihael Marić,mladoženja,\nMartina Jurić,mladenka,rodbina\nFilip Grgić,mladoženja,\nHelena Milić,mladenka,fakultet\nMarko Kovač Božić,mladoženja,\nLana Grgić Milić,mladenka,obitelj\nNikola Horvat,mladoženja,susjedi\nAna Babić Horvat,mladenka,bratići\nJosip Grgić,mladoženja,fakultet\nPetra Kralj,mladenka,\nMatej Perić,mladoženja,obitelj\nLucija Šimić,mladenka,obitelj\nGabriel Marić,mladoženja,fakultet\nHelena Kralj,mladenka,\nGabriel Horvat,mladoženja,\nMatea Barišić Perić,mladenka,susjedi\nPetar Grgić Blažević,mladoženja,bratići\nHelena Perić,mladenka,susjedi\nMihael Pavić,mladoženja,fakultet\nLea Marić Novak,mladenka,fakultet\nLovro Radić,mladoženja,prijatelji\nMarija Babić,mladenka,prijatelji\nAntonio Marić,mladoženja,\nLana Blažević,mladenka,prijatelji\nLuka Jurić Brkić,mladoženja,rodbina\nIva Brkić,mladenka,prijatelji\nAnte Jurić,mladoženja,bratići\nDora Blažević Kralj,mladenka,kolegice\nPetar Brkić Marić,mladoženja,\nSara Grgić,mladenka,obitelj\nIvan Radić,mladoženja,fakultet\nLana Perić,mladenka,kolegice\nStjepan Barišić,mladoženja,fakultet\nHelena Kralj Marić,mladenka,susjedi\nBorna Milić,mladoženja,bratići\nLucija Kovač Vuković,mladenka,bratići\nAnte Perić,mladoženja,obitelj\nMarija Blažević,mladenka,prijatelji\nMatej Brkić Babić,mladoženja,susjedi\nPaula Babić,mladenka,kolegice\nIvan Vuković,mladoženja,prijatelji\nSara Božić,mladenka,obitelj\nIvan Horvat,mladoženja,kolegice\nEma Perić Tomić,mladenka,\nAntonio Kovač,mladoženja,obitelj\nMia Barišić,mladenka,posao\nGabriel Vidović,mladoženja,prijatelji\nMarija Barišić,mladenka,prijatelji\nAntonio Vuković,mladoženja,prijatelji\nPaula Tomić,mladenka,susjedi\nMarko Horvat,mladoženja,rodbina\nPaula Kovač,mladenka,rodbina\nMarko Jurić,mladoženja,\nDora Pavić,mladenka,bratići\nAnte Rajić Božić,mladoženja,bratići\nTea Radić,mladenka,rodbina\nGabriel Rajić,mladoženja,bratići\nSara Jurić,mladenka,rodbina\nMario Barišić Tomić,mladoženja,susjedi\nMartina Perić,mladenka,posao\nNikola Kralj,mladoženja,kolegice\nSara Kralj Milić,mladenka,rodbina\nBorna Blažević,mladoženja,prijatelji\nPaula Rajić Božić,mladenka,susjedi\nDino Marić Grgić,mladoženja,\nDora Kovač,mladenka,\nStjepan Perić Kralj,mladoženja,rodbina\nLea Novak,mladenka,obitelj\nTomislav Radić,mladoženja,susjedi\nSara Novak,mladenka,bratići\nStjepan Grgić,mladoženja,rodbina\nLea Barišić Šimić,mladenka,obitelj\nTomislav Pavić Barišić,mladoženja,obitelj\nKatarina Horvat,mladenka,rodbina\nLovro Kovač Brkić,mladoženja,\nLucija Knežević,mladenka,obitelj\nTomislav Blažević,mladoženja,obitelj\nAna Šimić,mladenka,\nLovro Horvat,mladoženja,\nTea Brkić,mladenka,kolegice\nAntonio Babić,mladoženja,susjedi\nLucija Babić Novak,mladenka,kolegice\nKarlo Babić,mladoženja,obitelj\nMatea Perić,mladenka,posao\nDominik Grgić,mladoženja,\nMatea Tomić Novak,mladenka,\nDino Tomić Babić,mladoženja,kolegice\nSara Horvat,mladenka,susjedi\nTomislav Milić Šimić,mladoženja,obitelj\nDora Šimić,mladenka,bratići\nStjepan Vuković,mladoženja,obitelj\nLana Barišić,mladenka,posao\nJosip Blažević Šimić,mladoženja,\nBarbara Novak,mladenka,\nJosip Marić,mladoženja,obitelj\nMatea Grgić,mladenka,prijatelji\nAnte Božić,mladoženja,\nMarija Horvat,mladenka,\nKarlo Šimić,mladoženja,rodbina\nDora Jurić,mladenka,susjedi\nDino Vuković,mladoženja,\nNika Tomić,mladenka,\nIvan Blažević,mladoženja,susjedi\nMia Vidović,mladenka,\nGabriel Blažević Babić,mladoženja,\nEma Božić Šimić,mladenka,susjedi\nTomislav Vidović,mladoženja,susjedi",
  tables: [{"id": "t1", "name": "Stol 1", "seats": 10, "type": "standard", "x": 720, "y": 500, "guests": [null, null, null, null, null, null, null, null, null, null]}],
  zones: [{"id": "z1", "label": "Dance floor", "x": 500, "y": 150, "w": 340, "h": 220, "rot": 0, "color": "rose"}, {"id": "z2", "label": "Mjesto za mladenački stol", "x": 460, "y": 30, "w": 420, "h": 80, "rot": 0, "color": "blue"}, {"id": "z3", "label": "DJ", "x": 1080, "y": 40, "w": 170, "h": 90, "rot": 0, "color": "violet"}, {"id": "z4", "label": "Ulaz u salu", "x": 50, "y": 980, "w": 220, "h": 90, "rot": 0, "color": "green"}]
};

let state = loadState();
let selectedGuestId = null;
let draggingGuestId = null;
let draggingTableId = null;
let dragOffset = {x:0,y:0};
let hallZoom = Number(localStorage.getItem(ZOOM_KEY) || '1');
let activeFilter = 'all';
let draggingZoneId = null;
let resizingZoneId = null;

const FILTER_PALETTE = [
  ['#fdf2f8','#f9a8d4'],
  ['#eff6ff','#93c5fd'],
  ['#f5f3ff','#c4b5fd'],
  ['#f0fdf4','#86efac'],
  ['#fff7ed','#fdba74'],
  ['#fffbeb','#fcd34d'],
  ['#f0fdfa','#5eead4']
];

const guestInput = document.getElementById('guestInput');
const guestList = document.getElementById('guestList');
const hall = document.getElementById('hall');
const summary = document.getElementById('tableSummary');
const guestCards = document.getElementById('guestCards');
const searchInput = document.getElementById('searchInput');
const dynamicFilters = document.getElementById('dynamicFilters');
const selectedInfo = document.getElementById('selectedInfo');
const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const zoomResetBtn = document.getElementById('zoomResetBtn');
const zoomLabel = document.getElementById('zoomLabel');
const exportPngBtn = document.getElementById('exportPngBtn');
const exportPdfBtn = document.getElementById('exportPdfBtn');

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed.tables || !parsed.guestsText || !parsed.zones) return structuredClone(DEFAULT_STATE);
    return parsed;
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function uid(prefix='id') {
  return prefix + Math.random().toString(36).slice(2, 10);
}
function norm(v) {
  return String(v || '').toLowerCase().trim();
}
function guestStableKeyFromName(name) {
  return String(name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '').trim();
}
function parseGuests(text) {
  return text.split(/\r?\n/).map(x => x.trim()).filter(Boolean).map((line, index) => {
    const parts = line.split(',').map(x => x.trim());
    const name = parts[0] || ('Gost ' + (index+1));
    const stableKey = guestStableKeyFromName(name);
    return {
      id: 'guest-' + stableKey,
      stableKey,
      name,
      filter: parts[1] || 'ostalo',
      note: parts.slice(2).join(', ') || ''
    };
  });
}
function getGuests() {
  return parseGuests(state.guestsText);
}
function getFilterValues() {
  const values = Array.from(new Set(getGuests().map(g => g.filter || 'ostalo').filter(Boolean)));
  values.sort((a,b)=>a.localeCompare(b,'hr'));
  return values;
}
function getFilterColor(filterValue) {
  const vals = getFilterValues();
  const idx = Math.max(0, vals.indexOf(filterValue));
  const pair = FILTER_PALETTE[idx % FILTER_PALETTE.length];
  return { bg: pair[0], border: pair[1] };
}
function applyFilterColors(el, filterValue) {
  const c = getFilterColor(filterValue || 'ostalo');
  el.style.background = c.bg;
  el.style.borderColor = c.border;
}
function seatedGuestIds() {
  const ids = new Set();
  state.tables.forEach(t => t.guests.forEach(g => g && ids.add(g.id)));
  return ids;
}
function unseatedGuests() {
  const ids = seatedGuestIds();
  return getGuests().filter(g => !ids.has(g.id));
}
function findGuestSeat(guestId) {
  for (const table of state.tables) {
    const idx = table.guests.findIndex(g => g && g.id === guestId);
    if (idx !== -1) return { tableId: table.id, seatIndex: idx };
  }
  return null;
}
function assignGuestToSeat(guestId, tableId, seatIndex) {
  const sourceGuest = getGuests().find(g => g.id === guestId) || state.tables.flatMap(t => t.guests.filter(Boolean)).find(g => g.id === guestId);
  if (!sourceGuest) return;
  const current = findGuestSeat(guestId);
  const target = state.tables.find(t => t.id === tableId);
  if (!target) return;
  const replaced = target.guests[seatIndex];
  if (current) {
    const old = state.tables.find(t => t.id === current.tableId);
    old.guests[current.seatIndex] = null;
  }
  target.guests[seatIndex] = sourceGuest;
  if (replaced && current) {
    const old = state.tables.find(t => t.id === current.tableId);
    old.guests[current.seatIndex] = replaced;
  }
  selectedGuestId = null;
  draggingGuestId = null;
  saveState();
  render();
}
function remapAssignedGuestsToNewList(nextText) {
  const nextGuests = parseGuests(nextText);
  const byStableKey = new Map(nextGuests.map(g => [g.stableKey, g]));
  state.tables.forEach(t => {
    t.guests = t.guests.map(g => {
      if (!g) return null;
      const stableKey = g.stableKey || guestStableKeyFromName(g.name);
      return byStableKey.get(stableKey) || null;
    });
  });
  state.guestsText = nextText;
}
function importGuestsText(text) {
  remapAssignedGuestsToNewList(text.replaceAll(';', ','));
  if (!['all', ...getFilterValues()].includes(activeFilter)) activeFilter = 'all';
  saveState(); render();
}
function setSelectedGuest(id) {
  selectedGuestId = (selectedGuestId === id ? null : id);
  renderGuestList();
  const guest = getGuests().find(g => g.id === selectedGuestId);
  selectedInfo.textContent = guest ? `Odabran: ${guest.name} • ${guest.filter || 'ostalo'}${guest.note ? ' • ' + guest.note : ''}` : 'Odaberi gosta ili povuci karticu na stol.';
}
function updateStats() {
  const all = getGuests();
  const capacity = state.tables.reduce((sum, t) => sum + t.seats, 0);
  const seated = state.tables.flatMap(t => t.guests.filter(Boolean)).length;
  document.getElementById('statGuests').textContent = all.length;
  document.getElementById('statCapacity').textContent = capacity;
  document.getElementById('statSeated').textContent = seated;
  document.getElementById('statUnseated').textContent = Math.max(all.length - seated, 0);
}
function renderFilters() {
  dynamicFilters.innerHTML = '';
  const makeChip = (label, value) => {
    const chip = document.createElement('button');
    chip.className = 'filter-chip' + (activeFilter === value ? ' active' : '');
    chip.textContent = label;
    if (value === 'all') {
      chip.style.background = 'rgba(255,255,255,.85)';
    } else {
      applyFilterColors(chip, value);
    }
    chip.onclick = () => {
      activeFilter = value;
      renderGuestList();
      renderFilters();
    };
    dynamicFilters.appendChild(chip);
  };
  makeChip('Svi filteri', 'all');
  getFilterValues().forEach(v => makeChip(v, v));
}
function renderGuestList() {
  const q = norm(searchInput.value);
  const list = unseatedGuests().filter(g => {
    const matchesSearch = !q || norm(g.name).includes(q) || norm(g.filter).includes(q) || norm(g.note).includes(q);
    const matchesFilter = activeFilter === 'all' || g.filter === activeFilter;
    return matchesSearch && matchesFilter;
  });
  guestList.innerHTML = '';
  list.forEach(g => {
    const b = document.createElement('button');
    b.className = 'guest-pill' + (selectedGuestId === g.id ? ' selected' : '');
    b.draggable = true;
    applyFilterColors(b, g.filter);
    b.innerHTML = `<span>${g.name}</span><small>${g.note || g.filter}</small>`;
    b.onclick = () => setSelectedGuest(g.id);
    b.ondragstart = () => draggingGuestId = g.id;
    guestList.appendChild(b);
  });
}
function updateHallZoom() {
  hall.style.transform = 'scale(' + hallZoom + ')';
  hall.style.transformOrigin = 'top left';
  hall.style.width = (100 / hallZoom) + '%';
  zoomLabel.textContent = Math.round(hallZoom * 100) + '%';
  localStorage.setItem(ZOOM_KEY, String(hallZoom));
}
function addTable(seats) {
  const idx = state.tables.length + 1;
  state.tables.push({
    id: uid('t'),
    name: 'Stol ' + idx,
    seats,
    type: 'standard',
    x: 680 + ((idx-1) % 3) * 240,
    y: 420 + Math.floor((idx-1) / 3) * 230,
    guests: Array(seats).fill(null)
  });
  saveState(); render();
}
function removeLastTable() {
  if (state.tables.length <= 1) return;
  state.tables.pop();
  state.tables.forEach((t, i) => t.name = 'Stol ' + (i + 1));
  saveState(); render();
}
function deleteTable(tableId) {
  if (state.tables.length <= 1) return;
  state.tables = state.tables.filter(t => t.id !== tableId);
  state.tables.forEach((t, i) => t.name = 'Stol ' + (i + 1));
  saveState(); render();
}
function removeAllTables() {
  if (!window.confirm('Ukloniti sve stolove?')) return;
  state.tables = [];
  saveState(); render();
}
function clearAllSeats() {
  state.tables.forEach(t => t.guests = Array(t.seats).fill(null));
  saveState(); render();
}
function cycleTableType(tableId) {
  const order = ['standard','mladenci','kumovi','prijatelji','obitelj','bend'];
  const t = state.tables.find(x => x.id === tableId);
  if (!t) return;
  t.type = order[(order.indexOf(t.type) + 1) % order.length];
  saveState(); render();
}
function tableTypeLabel(type) {
  return {
    standard:'Standard',
    mladenci:'Mladenci',
    kumovi:'Kumovi',
    prijatelji:'Prijatelji',
    obitelj:'Obitelj',
    bend:'Bend/Foto'
  }[type] || 'Standard';
}
function autoArrange() {
  const all = getGuests();
  const queue = [];
  const seen = new Set();
  const pushGroup = (arr) => arr.forEach(g => { if (!seen.has(g.id)) { seen.add(g.id); queue.push(g); } });
  pushGroup(all.filter(g => norm(g.note).includes('mladenci')));
  pushGroup(all.filter(g => norm(g.note).includes('kum')));
  pushGroup(all.filter(g => norm(g.note).includes('prijatel')));
  pushGroup(all.filter(g => norm(g.note).includes('obitelj')));
  getFilterValues().forEach(filter => pushGroup(all.filter(g => g.filter === filter)));
  pushGroup(all.filter(g => !seen.has(g.id)));

  state.tables.forEach(t => t.guests = Array(t.seats).fill(null));
  let cursor = 0;
  const orderedTables = [
    ...state.tables.filter(t => t.type === 'mladenci'),
    ...state.tables.filter(t => t.type === 'kumovi'),
    ...state.tables.filter(t => t.type === 'prijatelji'),
    ...state.tables.filter(t => t.type === 'obitelj'),
    ...state.tables.filter(t => t.type === 'standard'),
    ...state.tables.filter(t => t.type === 'bend'),
  ];
  orderedTables.forEach(t => {
    for (let i=0; i<t.seats; i++) {
      if (cursor < queue.length) t.guests[i] = queue[cursor++];
    }
  });
  saveState();
  render();
}
function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'svatovi-planer-projekt-v4.json';
  a.click();
  URL.revokeObjectURL(a.href);
}
function exportCsv() {
  let rows = [['Stol','Tip stola','Mjesto','Ime','Filter','Napomena']];
  state.tables.forEach(t => t.guests.forEach((g, i) => {
    rows.push([t.name, tableTypeLabel(t.type), i+1, g?.name || '', g?.filter || '', g?.note || '']);
  }));
  const csv = rows.map(r => r.map(v => '"' + String(v).replaceAll('"','""') + '"').join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'svatovi-planer-stolovi-v4.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}
function renderZones() {
  state.zones.forEach(zone => {
    const el = document.createElement('div');
    el.className = 'zone ' + (zone.color || 'blue');
    el.style.left = zone.x + 'px';
    el.style.top = zone.y + 'px';
    el.style.width = zone.w + 'px';
    el.style.height = zone.h + 'px';
    el.style.transform = `rotate(${zone.rot || 0}deg)`;
    el.innerHTML = `
      <button class="zone-handle print-hide" title="Pomakni">↕️</button>
      <button class="zone-rotate print-hide" title="Rotiraj">⟳</button>
      <button class="zone-resize print-hide" title="Promijeni veličinu">⤡</button>
      <div class="zone-content" title="Klikni za promjenu naziva">${zone.label}</div>
    `;
    el.querySelector('.zone-handle').onmousedown = (e) => {
      draggingZoneId = zone.id;
      const rect = hall.getBoundingClientRect();
      dragOffset.x = e.clientX - rect.left - zone.x;
      dragOffset.y = e.clientY - rect.top - zone.y;
      e.preventDefault();
      e.stopPropagation();
    };
    el.querySelector('.zone-resize').onmousedown = (e) => {
      resizingZoneId = zone.id;
      dragOffset.x = e.clientX;
      dragOffset.y = e.clientY;
      e.preventDefault();
      e.stopPropagation();
    };
    el.querySelector('.zone-rotate').onclick = (e) => {
      zone.rot = ((zone.rot || 0) + 15) % 360;
      saveState();
      render();
      e.preventDefault();
      e.stopPropagation();
    };
    el.querySelector('.zone-content').onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      renameZone(zone.id);
    };
    hall.appendChild(el);
  });
}
function renderHall() {
  hall.innerHTML = '';
  const maxYTables = state.tables.length ? Math.max(...state.tables.map(t => t.y), 0) + 320 : 1200;
  const maxYZones = Math.max(...state.zones.map(z => z.y + z.h), 0) + 200;
  hall.style.minHeight = Math.max(maxYTables, maxYZones, 1400) + 'px';
  renderZones();

  state.tables.forEach((table) => {
    const wrap = document.createElement('div');
    wrap.className = 'table';
    wrap.style.left = table.x + 'px';
    wrap.style.top = table.y + 'px';

    const moveBtn = document.createElement('button');
    moveBtn.className = 'handle move-handle print-hide';
    moveBtn.textContent = '↕️';
    moveBtn.title = 'Povuci stol';
    moveBtn.onmousedown = (e) => {
      draggingTableId = table.id;
      const rect = hall.getBoundingClientRect();
      dragOffset.x = e.clientX - rect.left - table.x;
      dragOffset.y = e.clientY - rect.top - table.y;
      e.preventDefault();
      e.stopPropagation();
    };
    wrap.appendChild(moveBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'handle delete-handle print-hide';
    deleteBtn.textContent = '✕';
    deleteBtn.title = 'Obriši stol';
    deleteBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (window.confirm(`Obrisati ${table.name}?`)) deleteTable(table.id);
    };
    wrap.appendChild(deleteBtn);

    const core = document.createElement('div');
    core.className = 'table-core';
    core.innerHTML = `<div class="name">${table.name}</div><div class="meta">${table.guests.filter(Boolean).length}/${table.seats}</div><div class="type">${tableTypeLabel(table.type)}</div>`;
    core.title = 'Klikni za promjenu tipa stola';
    core.onclick = () => cycleTableType(table.id);
    wrap.appendChild(core);

    const angleStep = 360 / table.seats;
    const radius = table.seats === 10 ? 88 : 78;
    table.guests.forEach((guest, index) => {
      const angle = (angleStep * index - 90) * Math.PI / 180;
      const x = 105 + radius * Math.cos(angle) - 42;
      const y = 105 + radius * Math.sin(angle) - 16;
      const seat = document.createElement('div');
      seat.className = 'seat' + (guest ? '' : ' empty');
      seat.style.left = x + 'px';
      seat.style.top = y + 'px';
      if (guest) applyFilterColors(seat, guest.filter);
      seat.textContent = guest ? guest.name : 'Mj. ' + (index + 1);
      seat.title = guest ? `${guest.name}${guest.note ? ' — ' + guest.note : ''}` : 'Prazno mjesto';
      seat.draggable = !!guest;
      seat.onclick = () => {
        if (selectedGuestId) {
          assignGuestToSeat(selectedGuestId, table.id, index);
        } else if (guest) {
          setSelectedGuest(guest.id);
        }
      };
      seat.ondragover = (e) => e.preventDefault();
      seat.ondrop = (e) => {
        e.preventDefault();
        if (draggingGuestId) assignGuestToSeat(draggingGuestId, table.id, index);
      };
      seat.ondragstart = () => { if (guest) draggingGuestId = guest.id; };
      wrap.appendChild(seat);
    });
    hall.appendChild(wrap);
  });
}
function renderSummary() {
  summary.innerHTML = '';
  const sorted = [...state.tables].sort((a,b) => Number(a.name.replace(/\D+/g,'')) - Number(b.name.replace(/\D+/g,'')));
  sorted.forEach(t => {
    const card = document.createElement('div');
    card.className = 'summary-card';
    const assigned = t.guests.filter(Boolean);
    card.innerHTML = `<h3>${t.name}</h3><div class="subtitle">${tableTypeLabel(t.type)} • ${assigned.length}/${t.seats}</div>`;
    if (assigned.length) {
      const ol = document.createElement('ol');
      assigned.forEach(g => {
        const li = document.createElement('li');
        li.textContent = g.name + (g.note ? ' — ' + g.note : '');
        ol.appendChild(li);
      });
      card.appendChild(ol);
    } else {
      const p = document.createElement('div');
      p.className = 'subtitle';
      p.textContent = 'Nema raspoređenih gostiju.';
      card.appendChild(p);
    }
    summary.appendChild(card);
  });
}
function renderGuestCards() {
  guestCards.innerHTML = '';
  state.tables.forEach(t => t.guests.filter(Boolean).forEach(g => {
    const card = document.createElement('div');
    card.className = 'gcard';
    card.innerHTML = `<div class="n">${g.name}</div><div class="t">${t.name} • ${tableTypeLabel(t.type)}</div><div class="t">${g.filter || 'ostalo'}${g.note ? ' • ' + g.note : ''}</div>`;
    guestCards.appendChild(card);
  }));
}

function renameZone(zoneId) {
  const z = state.zones.find(x => x.id === zoneId);
  if (!z) return;
  const next = window.prompt('Upiši novi naziv zone:', z.label);
  if (next === null) return;
  const cleaned = next.trim();
  if (!cleaned) return;
  z.label = cleaned;
  saveState();
  render();
}


async function captureHallCanvas() {
  const previousTransform = hall.style.transform;
  const previousWidth = hall.style.width;
  hall.style.transform = 'scale(1)';
  hall.style.width = '100%';
  try {
    if (!window.html2canvas) {
      alert('PNG/PDF export traži internet pri prvom otvaranju zbog biblioteka.');
      return null;
    }
    const canvas = await window.html2canvas(hall, {
      backgroundColor: '#ffffff',
      scale: 2,
      useCORS: true
    });
    return canvas;
  } finally {
    hall.style.transform = previousTransform;
    hall.style.width = previousWidth;
    updateHallZoom();
  }
}
async function exportHallAsPNG() {
  const canvas = await captureHallCanvas();
  if (!canvas) return;
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = 'svatovi-plan-sale.png';
  link.click();
}
async function exportHallAsPDF() {
  const canvas = await captureHallCanvas();
  if (!canvas) return;
  if (!window.jspdf || !window.jspdf.jsPDF) {
    alert('PDF export traži internet pri prvom otvaranju zbog biblioteka.');
    return;
  }
  const imgData = canvas.toDataURL('image/png');
  const pdf = new window.jspdf.jsPDF({
    orientation: canvas.width >= canvas.height ? 'l' : 'p',
    unit: 'mm',
    format: 'a4'
  });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const ratio = Math.min(pageWidth / canvas.width, pageHeight / canvas.height);
  const imgWidth = canvas.width * ratio;
  const imgHeight = canvas.height * ratio;
  const x = (pageWidth - imgWidth) / 2;
  const y = 8;
  pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);
  pdf.save('svatovi-plan-sale.pdf');
}

function render() {
  guestInput.value = state.guestsText;
  updateStats();
  renderFilters();
  renderGuestList();
  renderHall();
  updateHallZoom();
  renderSummary();
  renderGuestCards();
}

guestInput.addEventListener('input', () => {
  remapAssignedGuestsToNewList(guestInput.value);
  if (!['all', ...getFilterValues()].includes(activeFilter)) activeFilter = 'all';
  saveState();
  render();
});
searchInput.addEventListener('input', renderGuestList);

document.getElementById('autoArrangeBtn').onclick = autoArrange;
document.getElementById('saveBtn').onclick = () => { saveState(); alert('Spremljeno u browser.'); };
document.getElementById('exportBtn').onclick = exportJson;
exportPngBtn.onclick = exportHallAsPNG;
exportPdfBtn.onclick = exportHallAsPDF;
document.getElementById('printBtn').onclick = () => window.print();
document.getElementById('add8Btn').onclick = () => addTable(8);
document.getElementById('add10Btn').onclick = () => addTable(10);
document.getElementById('removeTableBtn').onclick = removeLastTable;
document.getElementById('removeAllTablesBtn').onclick = removeAllTables;
document.getElementById('clearAllBtn').onclick = clearAllSeats;
document.getElementById('downloadCsvBtn').onclick = exportCsv;
document.getElementById('resetGuestsBtn').onclick = () => {
  state = structuredClone(DEFAULT_STATE);
  activeFilter = 'all';
  saveState();
  render();
};
document.getElementById('importGuestsFile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const text = await file.text();
  importGuestsText(text);
  e.target.value = '';
});
document.getElementById('importProjectFile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const text = await file.text();
  try {
    const parsed = JSON.parse(text);
    if (parsed.tables && parsed.guestsText && parsed.zones) {
      state = parsed;
      activeFilter = 'all';
      saveState();
      render();
    } else {
      alert('Neispravan JSON projekt.');
    }
  } catch (err) {
    alert('Ne mogu učitati JSON projekt.');
  }
  e.target.value = '';
});

zoomInBtn.onclick = () => { hallZoom = Math.min(2, hallZoom + 0.1); updateHallZoom(); };
zoomOutBtn.onclick = () => { hallZoom = Math.max(0.5, hallZoom - 0.1); updateHallZoom(); };
zoomResetBtn.onclick = () => { hallZoom = 1; updateHallZoom(); };

window.addEventListener('mousemove', (e) => {
  if (draggingTableId) {
    const rect = hall.getBoundingClientRect();
    const t = state.tables.find(x => x.id === draggingTableId);
    if (!t) return;
    t.x = Math.max(0, e.clientX - rect.left - dragOffset.x);
    t.y = Math.max(0, e.clientY - rect.top - dragOffset.y);
    renderHall();
    updateHallZoom();
  }
  if (draggingZoneId) {
    const rect = hall.getBoundingClientRect();
    const z = state.zones.find(x => x.id === draggingZoneId);
    if (!z) return;
    z.x = Math.max(0, e.clientX - rect.left - dragOffset.x);
    z.y = Math.max(0, e.clientY - rect.top - dragOffset.y);
    renderHall();
    updateHallZoom();
  }
  if (resizingZoneId) {
    const z = state.zones.find(x => x.id === resizingZoneId);
    if (!z) return;
    const dx = e.clientX - dragOffset.x;
    const dy = e.clientY - dragOffset.y;
    z.w = Math.max(100, z.w + dx);
    z.h = Math.max(60, z.h + dy);
    dragOffset.x = e.clientX;
    dragOffset.y = e.clientY;
    renderHall();
    updateHallZoom();
  }
});
window.addEventListener('mouseup', () => {
  if (draggingTableId || draggingZoneId || resizingZoneId) {
    draggingTableId = null;
    draggingZoneId = null;
    resizingZoneId = null;
    saveState();
    render();
  }
});

render();
