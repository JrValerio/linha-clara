(function () {
var FOTO_LINHO_FRENTE = 'assets/vestido-linho-frente.webp';
var FOTO_LINHO_COSTAS = 'assets/vestido-linho-costas.webp';
var FOTO_MIDI_FRENTE = 'assets/vestido-midi-frente.webp';
var FOTO_MIDI_COSTAS = 'assets/vestido-midi-costas.webp';
var FOTO_OXFORD_FRENTE = 'assets/look-trabalho.webp';

var PRODUCTS = [
{
id: 'vestido-linho',
name: 'Vestido Linho Atibaia',
cat: 'vestidos',
price: 489,
fabric: 'Linho misto',
fit: 'Modelagem ampla, comprimento midi',
comp: '55% linho, 45% viscose',
measures: 'Busto 98 cm · Cintura 94 cm · Comprimento 118 cm',
defaultColor: 'Marfim',
colors: [
{ n: 'Marfim', c: '#F8F5EF' },
{ n: 'Oliva', c: '#4F5945' },
{ n: 'Areia', c: '#D9C8AE' }
],
sizes: ['P', 'M', 'G', 'GG'],
views: [
{ label: 'Frente', src: FOTO_LINHO_FRENTE, alt: 'Vestido Linho Atibaia em linho misto, vista frontal' },
{ label: 'Costas', src: FOTO_LINHO_COSTAS, alt: 'Vestido Linho Atibaia, vista de costas' }
]
},
{
id: 'vestido-midi',
name: 'Vestido Midi Cru',
cat: 'vestidos',
price: 419,
fabric: 'Crepe de viscose',
fit: 'Cintura ajustada, comprimento midi',
comp: '100% crepe de viscose',
measures: 'Busto 92 cm · Cintura 72 cm · Comprimento 122 cm',
defaultColor: 'Cru',
colors: [
{ n: 'Cru', c: '#EFE8D8' },
{ n: 'Grafite', c: '#242321' }
],
sizes: ['P', 'M', 'G', 'GG'],
views: [
{ label: 'Frente', src: FOTO_MIDI_FRENTE, alt: 'Vestido Midi Cru em crepe de viscose, vista frontal' },
{ label: 'Costas', src: FOTO_MIDI_COSTAS, alt: 'Vestido Midi Cru, vista de costas' }
]
},
{
id: 'camisa-oxford',
name: 'Camisa Oxford Marfim',
cat: 'camisas',
price: 259,
fabric: 'Algodão oxford',
fit: 'Modelagem reta e ampla',
comp: '100% algodão oxford penteado',
measures: 'Busto 106 cm · Comprimento 72 cm · Manga 60 cm',
defaultColor: 'Marfim',
colors: [
{ n: 'Marfim', c: '#F8F5EF' },
{ n: 'Areia', c: '#D9C8AE' },
{ n: 'Oliva', c: '#4F5945' }
],
sizes: ['P', 'M', 'G'],
views: [
{ label: 'Frente', src: FOTO_OXFORD_FRENTE, alt: 'Camisa Oxford Marfim em algodão, vista frontal' },
{ label: 'Detalhe', src: FOTO_OXFORD_FRENTE, alt: 'Detalhe do colarinho da Camisa Oxford Marfim', zoom: 'collar' }
]
},
{
id: 'calca-alfaiataria',
name: 'Calça Alfaiataria Areia',
cat: 'alfaiataria',
price: 379,
fabric: 'Alfaiataria com elastano',
fit: 'Cintura alta com pregas',
comp: '92% poliéster acetinado, 8% elastano',
measures: 'Cintura 72 cm · Quadril 102 cm · Comprimento 106 cm',
defaultColor: 'Areia',
colors: [
{ n: 'Areia', c: '#D9C8AE' },
{ n: 'Grafite', c: '#242321' },
{ n: 'Oliva', c: '#4F5945' }
],
sizes: ['P', 'M', 'G', 'GG'],
views: [
{ label: 'Frente', src: FOTO_OXFORD_FRENTE, alt: 'Calça Alfaiataria Areia, vista frontal no look' },
{ label: 'Detalhe', src: FOTO_OXFORD_FRENTE, alt: 'Detalhe do cós e caimento da Calça Alfaiataria Areia', zoom: 'waist' }
]
}
];

var LOOKS = [
{
id: 'trabalho',
title: 'Trabalho',
num: '01',
img: FOTO_OXFORD_FRENTE,
alt: 'Produção Trabalho com Camisa Oxford e Calça Alfaiataria Areia',
label: 'Look 01 — Trabalho',
total: 638,
note: 'Equilíbrio refinado para o escritório e reuniões externas.',
pieces: [
{ pid: 'camisa-oxford', name: 'Camisa Oxford Marfim', price: 259, defaultColor: 'Marfim' },
{ pid: 'calca-alfaiataria', name: 'Calça Alfaiataria Areia', price: 379, defaultColor: 'Areia' }
]
},
{
id: 'fim-de-semana',
title: 'Fim de semana',
num: '02',
img: FOTO_LINHO_FRENTE,
alt: 'Produção Fim de semana com Vestido Linho Atibaia',
label: 'Look 02 — Fim de semana',
total: 489,
note: 'Leveza pura do linho misto para tardes ensolaradas.',
pieces: [
{ pid: 'vestido-linho', name: 'Vestido Linho Atibaia', price: 489, defaultColor: 'Marfim' }
]
},
{
id: 'jantar',
title: 'Jantar',
num: '03',
img: FOTO_MIDI_FRENTE,
alt: 'Produção Jantar com Vestido Midi Cru',
label: 'Look 03 — Jantar',
total: 419,
note: 'Fluidez do crepe com silhueta marcada para a noite.',
pieces: [
{ pid: 'vestido-midi', name: 'Vestido Midi Cru', price: 419, defaultColor: 'Cru' }
]
}
];

var bag = [];
var STORAGE_KEY = 'linha-clara-bag';
var filterCat = 'todos';
var filterSize = 'todos';
var toastFallback = null;

function loadBag() {
try {
var raw = sessionStorage.getItem(STORAGE_KEY);
if (raw) {
var saved = JSON.parse(raw);
if (Array.isArray(saved)) bag = saved.filter(function (it) {
var p = it && findProduct(it.pid);
return p && p.sizes.includes(it.size) && p.colors.some(function(c){return c.n === it.color;})
&& Number.isInteger(it.qty) && it.qty >= 1 && it.qty <= 9;
}).slice(0,100);
}
} catch (e) { bag = []; }
}
function saveBag() {
try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(bag)); } catch (e) {}
}
function findProduct(id) {
for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
return null;
}

function brlInt(v) { return 'R$ ' + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',00'; }

function toast(msg) {
var status = document.getElementById('siteStatus');
clearTimeout(toastFallback);
status.textContent = msg;
toastFallback = setTimeout(function(){status.textContent = '';}, 3500);
}

function el(tag, cls, text) {
var n = document.createElement(tag);
if (cls) n.className = cls;
if (text !== undefined) n.textContent = text;
return n;
}

function renderGrid() {
var grid = document.getElementById('productGrid');
grid.textContent = '';
var list = PRODUCTS.filter(function (p) {
var catOk = filterCat === 'todos' || p.cat === filterCat;
var sizeOk = filterSize === 'todos' || p.sizes.indexOf(filterSize) !== -1;
return catOk && sizeOk;
});
document.getElementById('resultCount').textContent = list.length + (list.length === 1 ? ' peça' : ' peças');
if (!list.length) {
var empty = el('p', 'empty-state', 'Nenhuma peça com esses filtros. Tente selecionar outra categoria ou tamanho.');
grid.appendChild(empty);
return;
}
list.forEach(function (p) { grid.appendChild(buildCard(p)); });
}

function buildCard(p) {
var card = el('article', 'card');
card.setAttribute('aria-labelledby', 'name-' + p.id);

var media = el('div', 'card-media');
media.id = 'media-' + p.id;

var viewEls = [];
p.views.forEach(function (vw, vIdx) {
var viewBox = el('div', 'card-view' + (vIdx === 0 ? ' active' : '') + (vw.zoom ? ' view-zoom view-' + vw.zoom : ''));
var img = el('img');
img.src = vw.src;
img.alt = vw.alt;
img.loading = 'lazy';
img.width = 600;
img.height = 750;
viewBox.appendChild(img);
media.appendChild(viewBox);
viewEls.push(viewBox);
});

var toggle = el('div', 'side-toggle');
toggle.setAttribute('role', 'group');
toggle.setAttribute('aria-label', 'Vistas da peça ' + p.name);
var toggleBtns = [];
p.views.forEach(function (vw, vIdx) {
var b = el('button', null, vw.label);
b.type = 'button';
b.setAttribute('aria-pressed', String(vIdx === 0));
b.setAttribute('aria-label', 'Ver ' + vw.label.toLowerCase() + ' de ' + p.name);
b.addEventListener('click', function () {
viewEls.forEach(function (ve, idx) { ve.classList.toggle('active', idx === vIdx); });
toggleBtns.forEach(function (btn, idx) { btn.setAttribute('aria-pressed', String(idx === vIdx)); });
});
toggle.appendChild(b);
toggleBtns.push(b);
});
media.appendChild(toggle);
card.appendChild(media);

var body = el('div', 'card-body');
var name = el('h3', 'card-name', p.name);
name.id = 'name-' + p.id;
body.appendChild(name);
body.appendChild(el('p', 'card-meta', p.fabric));
body.appendChild(el('p', 'card-price', brlInt(p.price)));

// Cor funcional
var selColor = p.defaultColor || p.colors[0].n;
var colorPicker = el('div', 'color-picker');
var colorLbl = el('div', 'color-label');
colorLbl.textContent = 'Cor: ';
var colorValue = el('strong', null, selColor);
colorLbl.appendChild(colorValue);
colorPicker.appendChild(colorLbl);

var swWrap = el('div', 'swatches');
swWrap.setAttribute('role', 'group');
swWrap.setAttribute('aria-label', 'Variações de cor para ' + p.name);
p.colors.forEach(function (col) {
var sw = el('button', 'swatch');
sw.type = 'button';
sw.style.background = col.c;
sw.setAttribute('aria-label', 'Selecionar cor ' + col.n);
sw.setAttribute('title', col.n);
var isDefault = col.n === selColor;
sw.setAttribute('aria-pressed', String(isDefault));
sw.addEventListener('click', function () {
swWrap.querySelectorAll('.swatch').forEach(function (s) { s.setAttribute('aria-pressed', 'false'); });
sw.setAttribute('aria-pressed', 'true');
selColor = col.n;
colorValue.textContent = col.n;
warn.classList.remove('show');
});
swWrap.appendChild(sw);
});
colorPicker.appendChild(swWrap);
body.appendChild(colorPicker);

// Tamanho
var sizePicker = el('div', 'size-picker');
var sizeWrap = el('div', 'size-select');
sizeWrap.setAttribute('role', 'group');
sizeWrap.setAttribute('aria-label', 'Selecione o tamanho');
var selSize = null;
p.sizes.forEach(function (s) {
var b = el('button', null, s);
b.type = 'button';
b.setAttribute('aria-pressed', 'false');
b.setAttribute('aria-label', 'Tamanho ' + s);
b.addEventListener('click', function () {
sizeWrap.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
b.setAttribute('aria-pressed', 'true');
selSize = s;
warn.classList.remove('show');
});
sizeWrap.appendChild(b);
});
sizePicker.appendChild(sizeWrap);
body.appendChild(sizePicker);

var warn = el('p', 'card-warn', 'Escolha um tamanho');
warn.setAttribute('role', 'alert');
body.appendChild(warn);

var actions = el('div', 'card-actions');
var medBtn = el('button', 'link-btn', 'Medidas');
medBtn.type = 'button';
medBtn.setAttribute('aria-expanded', 'false');
medBtn.setAttribute('aria-controls', 'det-' + p.id);
medBtn.setAttribute('aria-label', 'Ver composição, medidas e caimento de ' + p.name);
actions.appendChild(medBtn);
body.appendChild(actions);

var det = el('div', 'details-panel');
det.id = 'det-' + p.id;
var dl = el('dl');
[['Composição', p.comp], ['Medidas', p.measures], ['Caimento', p.fit]].forEach(function (row) {
dl.appendChild(el('dt', null, row[0]));
dl.appendChild(el('dd', null, row[1]));
});
det.appendChild(dl);
body.appendChild(det);
medBtn.addEventListener('click', function () {
var open = det.classList.toggle('open');
medBtn.setAttribute('aria-expanded', String(open));
});

var add = el('button', 'btn-olive add-btn', 'Adicionar à sacola');
add.type = 'button';
add.setAttribute('aria-label', 'Adicionar ' + p.name + ' à sacola');
add.addEventListener('click', function () {
if (!selColor || !selSize) {
warn.classList.add('show');
sizeWrap.querySelector('button').focus();
return;
}
addToBag(p.id, selColor, selSize, 1);
openDrawer();
});
body.appendChild(add);

card.appendChild(body);
return card;
}

function renderLooks() {
var wrap = document.getElementById('looksGrid');
wrap.textContent = '';
LOOKS.forEach(function (look, idx) {
var art = el('article', 'look' + (idx % 2 === 1 ? ' reverse' : ''));
var media = el('div', 'look-media');
var img = el('img', 'look-img');
img.src = look.img;
img.alt = look.alt;
img.loading = 'lazy';
img.width = 720;
img.height = 900;
media.appendChild(img);
media.appendChild(el('span', 'look-caption', look.label));
art.appendChild(media);

var info = el('div');
info.appendChild(el('p', 'look-num', look.num));
var h = el('h3', 'look-title serif', look.title);
info.appendChild(h);
info.appendChild(el('p', 'card-meta', look.note));

var ul = el('ul', 'look-list');
var pieceStates = [];

look.pieces.forEach(function (pc) {
var prod = findProduct(pc.pid);
var state = { color: pc.defaultColor || prod.defaultColor, size: 'M' };
pieceStates.push({ pc: pc, prod: prod, state: state });

var li = el('li');
var left = el('div', null);
left.appendChild(el('div', 'font-medium', pc.name));
var variants = el('div', 'look-variants card-meta');
function variant(label, key, values) {
  var field = el('label', null, label + ' ');
  var select = el('select');
  select.setAttribute('aria-label', label + ' de ' + pc.name);
  values.forEach(function (v) {
    var option = el('option', null, v);
    option.value = v;
    select.appendChild(option);
  });
  select.value = state[key];
  select.addEventListener('change', function(){state[key] = select.value;});
  field.appendChild(select);
  variants.appendChild(field);
}
variant('Cor', 'color', prod.colors.map(function(c){return c.n;}));
variant('Tam.', 'size', prod.sizes);
left.appendChild(variants);

var right = el('div', 'row gap-2', null);
right.appendChild(el('strong', null, brlInt(pc.price)));

var addBtn = el('button', 'btn-line', 'Adicionar');
addBtn.type = 'button';
addBtn.setAttribute('aria-label', 'Adicionar ' + pc.name + ' à sacola');
addBtn.addEventListener('click', function () {
addToBag(pc.pid, state.color, state.size, 1);
openDrawer();
});
right.appendChild(addBtn);

li.appendChild(left);
li.appendChild(right);
ul.appendChild(li);
});
info.appendChild(ul);

var tot = el('div', 'look-total');
var tl = el('div');
tl.appendChild(el('span', 'caps', 'Valor total do look'));
tl.appendChild(el('div', 'total-value', brlInt(look.total)));
tot.appendChild(tl);

var all = el('button', 'btn-olive', 'Adicionar look completo');
all.type = 'button';
all.setAttribute('aria-label', 'Adicionar o look ' + look.title + ' completo à sacola');
all.addEventListener('click', function () {
pieceStates.forEach(function (ps) {
addToBag(ps.pc.pid, ps.state.color, ps.state.size, 1, true);
});
renderBag();
openDrawer();
toast('Look ' + look.title + ' adicionado à sacola.', { type: 'success' });
});
tot.appendChild(all);
info.appendChild(tot);

art.appendChild(info);
wrap.appendChild(art);
});
}

function addToBag(pid, color, size, qty, silent) {
var found = null;
for (var i = 0; i < bag.length; i++) {
if (bag[i].pid === pid && bag[i].color === color && bag[i].size === size) { found = bag[i]; break; }
}
if (found && found.qty >= 9) { toast("Limite de 9 unidades por variação."); return; }
if (found) found.qty = Math.min(9, found.qty + qty);
else bag.push({ pid: pid, color: color, size: size, qty: qty });
saveBag();
renderBag();
if (!silent) {
var p = findProduct(pid);
toast(p.name + ' (' + color + ', ' + size + ') adicionado à sacola.', { type: 'success' });
}
}

function bagCount() {
return bag.reduce(function (s, it) { return s + it.qty; }, 0);
}
function bagSubtotal() {
return bag.reduce(function (s, it) { return s + findProduct(it.pid).price * it.qty; }, 0);
}

function renderBag() {
var count = bagCount();
var badge = document.getElementById('bagCount');
badge.textContent = String(count);
document.getElementById('bagOpen').setAttribute('aria-label', 'Abrir sacola, ' + count + (count === 1 ? ' item' : ' itens'));
document.getElementById('drawerSub').textContent = count === 0 ? 'Nenhum item' : count + (count === 1 ? ' item' : ' itens');
document.getElementById('subtotal').textContent = brlInt(bagSubtotal());
document.getElementById('checkoutSubtotal').textContent = brlInt(bagSubtotal());
var checkoutStatus = document.getElementById('checkoutMsg');
checkoutStatus.textContent = ''; checkoutStatus.classList.remove('show');

var body = document.getElementById('drawerBody');
body.textContent = '';
if (!bag.length) {
body.appendChild(el('p', 'bag-empty', 'Sua sacola está vazia. Escolha uma peça na coleção para começar.'));
return;
}
bag.forEach(function (it, idx) {
var p = findProduct(it.pid);
var row = el('div', 'bag-item');

var img = el('img', 'bag-thumb');
img.src = p.views[0].src;
img.alt = p.name;
row.appendChild(img);

var info = el('div');
info.appendChild(el('p', 'bag-name', p.name));

var colorObj = p.colors.find(function(c) { return c.n === it.color; }) || p.colors[0];
var metaP = el('p', 'bag-meta');
var dot = el('span', 'color-dot');
dot.style.background = colorObj.c;
metaP.appendChild(dot);
metaP.appendChild(document.createTextNode(it.color + ' · Tam: ' + it.size));
info.appendChild(metaP);

var q = el('div', 'qty');
q.setAttribute('role', 'group');
q.setAttribute('aria-label', 'Quantidade de ' + p.name);
var minus = el('button', null, '−');
minus.type = 'button';
minus.setAttribute('aria-label', 'Diminuir quantidade de ' + p.name);
var num = el('span', null, String(it.qty));
num.setAttribute('aria-live', 'polite');
var plus = el('button', null, '+');
plus.type = 'button';
plus.setAttribute('aria-label', 'Aumentar quantidade de ' + p.name);
minus.addEventListener('click', function () {
if (it.qty > 1) { it.qty--; saveBag(); renderBag(); restoreBagFocus(idx, 0); }
});
plus.addEventListener('click', function () {
if (it.qty < 9) { it.qty++; saveBag(); renderBag(); restoreBagFocus(idx, 1); }
});
q.appendChild(minus);
q.appendChild(num);
q.appendChild(plus);
info.appendChild(q);

var rm = el('button', 'remove-btn', 'Remover');
rm.type = 'button';
rm.setAttribute('aria-label', 'Remover ' + p.name + ' da sacola');
rm.addEventListener('click', function () {
bag.splice(idx, 1);
saveBag();
renderBag();
restoreBagFocus(idx, 2); toast('Item removido da sacola.');
});
info.appendChild(rm);
row.appendChild(info);

row.appendChild(el('span', 'bag-price', brlInt(p.price * it.qty)));
body.appendChild(row);
});
}

var drawer = document.getElementById('drawer');
var opener = null;
function restoreBagFocus(idx, button) {
var rows = drawer.querySelectorAll('.bag-item');
if (rows.length) rows[Math.min(rows.length-1, idx)].querySelectorAll('button')[button].focus();
else document.getElementById('drawerClose').focus();
}
function openDrawer() {
if (drawer.open) return;
opener = document.activeElement;
drawer.showModal();
document.getElementById('bagOpen').setAttribute('aria-expanded', 'true');
document.getElementById('drawerClose').focus();
}
function closeDrawer() { if (drawer.open) drawer.close(); }
drawer.addEventListener('close', function () {
document.getElementById('bagOpen').setAttribute('aria-expanded', 'false');
if (opener && opener.isConnected) opener.focus({preventScroll:true});
opener = null;
});

function bindFilters() {
document.querySelectorAll('[data-cat]').forEach(function (b) {
b.addEventListener('click', function () {
filterCat = b.dataset.cat;
document.querySelectorAll('[data-cat]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
renderGrid();
});
});
document.querySelectorAll('[data-size-filter]').forEach(function (b) {
b.addEventListener('click', function () {
filterSize = b.dataset.sizeFilter;
document.querySelectorAll('[data-size-filter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
renderGrid();
});
});
}

function bindDrawer() {
document.getElementById('bagOpen').addEventListener('click', openDrawer);
document.getElementById('bagOpenInline').addEventListener('click', openDrawer);
document.getElementById('drawerClose').addEventListener('click', closeDrawer);
drawer.addEventListener('click', function (e) {
if (e.target !== drawer) return;
var r = drawer.getBoundingClientRect();
if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDrawer();
});
document.getElementById('clearBag').addEventListener('click', function () {
if (!bag.length) { toast('A sacola já está vazia.'); return; }
bag = [];
saveBag();
renderBag();
toast('Sacola esvaziada.', { type: 'success' });
});
document.getElementById('drawerCheckout').addEventListener('click', function () {
opener = null;
closeDrawer();
document.getElementById('checkoutBtn').focus();
});
}

function bindCheckout() {
var msg = document.getElementById('checkoutMsg');
document.getElementById('checkoutBtn').addEventListener('click', function () {
msg.textContent = bag.length
  ? 'Compra simulada. Nenhum pedido foi enviado e nenhum valor foi cobrado.'
  : 'Sua sacola está vazia. Adicione uma peça antes de simular a compra.';
msg.classList.add('show');
});
}

document.addEventListener('DOMContentLoaded', function () {
loadBag();
renderGrid();
renderLooks();
bindFilters();
bindDrawer();
bindCheckout();
renderBag();
});
})();
