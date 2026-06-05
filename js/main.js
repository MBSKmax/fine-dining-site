/* ══════════════════════════════════════════
   NOIR & GOLD — main.js
   Fine Dining · Dark · Elegant · Sophisticated
══════════════════════════════════════════ */

// ── Menu Data ──
const menus = {
  amuse: [
    { name: 'Truffle Velouté',    price: '—',   desc: 'Black Périgord truffle, crème fraîche, chive oil, micro herbs' },
    { name: 'Caviar Blini',       price: '—',   desc: 'Oscietra caviar, buckwheat blini, crème fraîche, lemon zest' },
    { name: 'Smoked Eel Tartlet', price: '—',   desc: 'Hampshire eel, apple gel, dill, crispy capers, horseradish snow' },
    { name: 'Foie Gras Mousse',   price: '—',   desc: 'Landes duck liver, Sauternes jelly, brioche, toasted hazelnut' },
  ],
  entree: [
    { name: 'Langoustine Bisque', price: '£48', desc: 'West coast langoustine, saffron bisque, fennel confit, gold leaf' },
    { name: 'Wagyu Tataki',       price: '£65', desc: 'A5 Japanese wagyu, yuzu ponzu, micro shiso, black sesame, wasabi' },
    { name: 'Burrata Royale',     price: '£38', desc: 'Stracciatella, heritage tomato, aged balsamic, Sicilian olive oil' },
    { name: 'Cèpe Risotto',       price: '£42', desc: 'Seasonal porcini, aged Parmigiano Reggiano, black truffle, chervil' },
  ],
  main: [
    { name: 'Dry-Aged Côte de Bœuf', price: '£145', desc: '40-day dry-aged prime rib, bone marrow jus, pommes Anna, sorrel' },
    { name: 'Turbot en Croûte',       price: '£95',  desc: 'Line-caught turbot, lobster bisque, seaweed butter, samphire, lemon' },
    { name: 'Rack of Lamb Vert',      price: '£88',  desc: "Pyrenean milk lamb, herb crust, aubergine caviar, jus d'agneau" },
    { name: 'Veal Sweetbread',        price: '£82',  desc: 'Pan-fried sweetbread, morels, fresh peas, tarragon, veal reduction' },
  ],
  dessert: [
    { name: 'Valrhona Chocolate Sphere', price: '£28', desc: '70% dark chocolate, passion fruit curd, salted caramel, gold dust' },
    { name: 'Soufflé Grand Marnier',     price: '£26', desc: 'Classic hot soufflé, crème anglaise, candied orange, 20 min wait' },
    { name: 'Cheese Trolley',            price: '£38', desc: 'Selection of 12 aged cheeses, artisan crackers, quince, honeycomb' },
    { name: 'Mignardises & Petits Fours',price: '£18', desc: "Chef's daily selection of chocolate truffles, macarons, and confections" },
  ],
};

// ── Render Menu Items ──
function renderMenu(cat) {
  const grid = document.getElementById('menu-items');
  grid.innerHTML = menus[cat].map((item, i) => `
    <div class="menu-item">
      <div class="menu-item-top">
        <span class="menu-item-name">${item.name}</span>
        <span class="menu-item-price">${item.price}</span>
      </div>
      <p class="menu-item-desc">${item.desc}</p>
    </div>
    ${i === 1 ? '<div class="menu-separator"></div>' : ''}
  `).join('');
}

// ── Switch Tab ──
function switchTab(btn, cat) {
  document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(cat);
}

// ── Nav Scroll Effect ──
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  renderMenu('amuse');
});
