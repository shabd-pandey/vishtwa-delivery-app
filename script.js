/* ==========================================================
   Vishtwa — food & groceries (vanilla JavaScript)
   ========================================================== */
(function () {
  'use strict';

  /* ---------- Icons ---------- */
  var PATHS = {
    home: 'm3 10 9-7 9 7v11h-7v-7h-4v7H3Z',
    pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    bell: 'M18 8a6 6 0 0 0-12 0c0 8-3 8-3 10h18c0-2-3-2-3-10M9 21h6',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
    mic: 'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3',
    heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',
    gift: 'M3 10h18v11H3ZM2 6h20v4H2ZM12 6v15M12 6C4 7 4 0 8 2l4 4Zm0 0c8 1 8-6 4-4l-4 4Z',
    fire: 'M13 2s1 6-3 8c0-3-2-4-2-4s-6 7-4 12c3 7 15 6 16-2 1-5-3-8-3-8s0 4-2 5c1-6-2-11-2-11Z',
    reorder: 'M4 9a9 9 0 1 1 0 8M4 3v6h6',
    user: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 22v-2a8 8 0 0 1 16 0v2',
    bag: 'M4 7h16l1 15H3ZM8 8V5a4 4 0 0 1 8 0v3',
    back: 'm15 4-8 8 8 8',
    close: 'm6 6 12 12M6 18 18 6',
    arrow: 'M3 12h18m-6-6 6 6-6 6'
  };

  function icon(name, opts) {
    opts = opts || {};
    var cls = 'icon' + (opts.cls ? ' ' + opts.cls : '');
    var base = '<svg viewBox="0 0 ' + (name === 'eggs' ? '28 28' : '24 24') + '" class="' + cls + '" ';
    if (name === 'eggs') {
      return base + 'fill="var(--champagne)" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M14 2C9 2 5 13 5 18a9 9 0 0 0 18 0c0-5-4-16-9-16Z"/><path d="M9 17c0-2 .5-4 1.5-6" stroke="var(--ivory)" stroke-width="2"/></svg>';
    }
    if (name === 'reels') {
      return base + 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8h18M7 3l3 5m5-5 3 5"/><path d="m10 11 6 4-6 4Z" fill="currentColor" stroke="none"/></svg>';
    }
    return base + 'fill="' + (opts.filled ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + PATHS[name] + '"/></svg>';
  }

  /* ---------- Data ---------- */
  function photo(id, w) {
    return 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=' + (w || 600) + '&q=85';
  }

  var IMG = {
    croissant: photo('photo-1555507036-ab1f4038808a'),
    fries: photo('photo-1573080496219-bb080dd4f877'),
    combo: photo('photo-1561758033-d89a9ad46330'),
    burger: photo('photo-1568901346375-23c9450c58cd'),
    pizza: photo('photo-1513104890138-7c749659a591'),
    noodles: photo('photo-1569718212165-3a8278d5f624'),
    chai: photo('photo-1544787219-7f47ccb76574'),
    dessert: photo('photo-1578985545062-69928b1d9587'),
    thali: photo('photo-1546833999-b9f581a1996d'),
    paneer: photo('photo-1631452180519-c014fe946bc7'),
    biryani: photo('photo-1589302168068-964664d93dc0')
  };

  var PRODUCTS = [
    { id: 1, name: 'Game On Snack Combo', price: 379, original: 427, minutes: 19, image: IMG.combo, category: 'Burgers' },
    { id: 2, name: 'Crispy Peri Peri Fries', price: 149, minutes: 18, image: IMG.fries, category: 'Rolls' },
    { id: 3, name: 'Chocolate Croissant', price: 149, minutes: 30, image: IMG.croissant, category: 'Bakery' },
    { id: 4, name: 'The Signature Burger', price: 249, minutes: 22, image: IMG.burger, category: 'Burgers' },
    { id: 5, name: 'Classic Cheese Pizza', price: 329, minutes: 25, image: IMG.pizza, category: 'Pizza' },
    { id: 6, name: 'Wok Tossed Noodles', price: 199, minutes: 20, image: IMG.noodles, category: 'Noodles' },
    { id: 7, name: 'Homestyle Masala Chai', price: 69, minutes: 12, image: IMG.chai, category: 'Beverages' },
    { id: 8, name: 'Chocolate Celebration Cake', price: 189, minutes: 25, image: IMG.dessert, category: 'Desserts' },
    { id: 9, name: 'Homestyle Dal & Rice', price: 179, minutes: 24, image: IMG.thali, category: 'Meals' },
    { id: 10, name: 'Paneer Butter Masala Bowl', price: 259, minutes: 28, image: IMG.paneer, category: 'Meals' },
    { id: 11, name: 'Slow-Cooked Biryani', price: 289, minutes: 30, image: IMG.biryani, category: 'Meals' },
    { id: 12, name: 'Classic Indian Thali', price: 299, minutes: 26, image: IMG.thali, category: 'Meals' }
  ];

  var SECTIONS = [
    { title: 'Meals', subtitle: 'Wholesome plates. A little taste of home.', ids: [9, 10, 11, 12, 6] },
    { title: 'Fast Food', subtitle: 'Big on flavour. Made for your cravings.', ids: [1, 2, 4, 5] },
    { title: 'Quick to Make', subtitle: 'Little bites and easy favourites for your break.', ids: [3, 7, 8] }
  ];

  var CATEGORIES = [
    ['Burgers', IMG.burger], ['Pizza', IMG.pizza], ['Noodles', IMG.noodles],
    ['Rolls', IMG.fries], ['Beverages', IMG.chai], ['Desserts', IMG.dessert]
  ];

  var SLIDES = [
    { label: 'ANNOUNCEMENT', title: 'New Bakery Collection Live!', description: 'Freshly baked croissants, buns & more.', image: IMG.croissant, collection: 'Bakery' },
    { label: 'YOUR EVENING, SORTED', title: 'Big cravings. Better combos.', description: 'Your favourite snacks, all in one box.', image: IMG.combo, collection: 'Combos' },
    { label: 'MADE FOR YOUR BREAK', title: 'A little cup of happiness.', description: 'Warm chai. Fresh bites. Perfect company.', image: IMG.chai, collection: 'Beverages' }
  ];

  var NAV = [['Home', 'home'], ['Wishroj', 'eggs'], ['Explore', 'reels'], ['Reorder', 'reorder'], ['Profile', 'user']];
  var AREAS = ['Indiranagar, Bengaluru', 'Koramangala, Bengaluru', 'Whitefield, Bengaluru'];

  function byId(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }

  /* ---------- Storage ---------- */
  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      var v = JSON.parse(raw || 'null');
      return v === null || v === undefined ? fallback : v;
    } catch (e) { return fallback; }
  }
  function save() {
    try {
      localStorage.setItem('vishtwa-cart', JSON.stringify(state.cart));
      localStorage.setItem('vishtwa-favourites', JSON.stringify(state.favourites));
      localStorage.setItem('vishtwa-location', JSON.stringify(state.location));
      localStorage.setItem('vishtwa-member', JSON.stringify(state.joined));
    } catch (e) { /* Storage may be unavailable. */ }
  }

  /* ---------- State ---------- */
  var state = {
    page: 'Home',
    collection: '',
    query: '',
    wish: true,
    slide: 0,
    panel: '',
    favourites: load('vishtwa-favourites', []),
    cart: load('vishtwa-cart', {}),
    location: load('vishtwa-location', 'Bengaluru, Karnataka'),
    joined: load('vishtwa-member', false)
  };

  /* ---------- Helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function totalItems() {
    var n = 0; for (var k in state.cart) n += state.cart[k]; return n;
  }
  function totalPrice() {
    var t = 0;
    PRODUCTS.forEach(function (p) { t += p.price * (state.cart[p.id] || 0); });
    return t;
  }
  function isFav(id) { return state.favourites.indexOf(id) !== -1; }

  /* ---------- Components ---------- */
  function foodImg(src, alt, cls) {
    return '<img class="food-img ' + (cls || '') + '" src="' + src + '" alt="' + esc(alt) + '" loading="lazy" decoding="async" />';
  }

  function productCard(p, compact) {
    var fav = isFav(p.id), q = state.cart[p.id] || 0;
    var off = p.original ? Math.round((1 - p.price / p.original) * 100) : 0;
    return '<article class="card">' +
      '<div class="card-media">' + foodImg(p.image, p.name, '') +
      '<button class="fav' + (fav ? ' on' : '') + '" type="button" data-action="fav" data-id="' + p.id + '" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Remove favourite' : 'Save favourite') + '">' + icon('heart', { filled: fav }) + '</button>' +
      '<span class="eta">◷ ' + p.minutes + ' mins</span></div>' +
      '<div class="card-body">' +
      '<h3 class="card-title' + (compact ? ' compact' : '') + '">' + esc(p.name) + '</h3>' +
      '<div class="card-offer">' + (p.original ? '<del>₹' + p.original + '</del><span class="off">' + off + '% OFF</span>' : '') + '</div>' +
      '<div class="card-foot"><strong>₹' + p.price + '</strong>' +
      '<button class="add" type="button" data-action="add" data-id="' + p.id + '" aria-label="Add one ' + esc(p.name) + ' to cart">' + (q ? q + ' +' : 'ADD') + '</button></div>' +
      '</div></article>';
  }

  function cell(p) { return '<div class="cell">' + productCard(p, false) + '</div>'; }

  function carousel() {
    var slides = SLIDES.map(function (s, i) {
      var active = i === state.slide;
      return '<div class="slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + SLIDES.length + '"' + (active ? '' : ' aria-hidden="true" inert') + '>' +
        foodImg(s.image, s.collection, 'slide-img') +
        '<div class="slide-fade"></div>' +
        '<div class="slide-copy"><span class="pill">' + s.label + '</span>' +
        '<h2 class="slide-title">' + esc(s.title) + ' <span class="spark">✦</span></h2>' +
        '<p class="slide-desc">' + esc(s.description) + '</p>' +
        '<button class="btn-light" type="button" data-action="collection" data-name="' + s.collection + '">Order Now →</button></div></div>';
    }).join('');
    var dots = SLIDES.map(function (s, i) {
      return '<button class="dot-btn" type="button" data-action="slide" data-i="' + i + '" aria-label="Promotion ' + (i + 1) + '" aria-pressed="' + (state.slide === i) + '"><span></span></button>';
    }).join('');
    return '<section aria-label="Promotions">' +
      '<div class="carousel" id="carousel"><div class="carousel-track" id="carouselTrack" style="transform:translateX(' + (-100 * state.slide) + '%)">' + slides + '</div></div>' +
      '<div class="dots" id="dots" role="group" aria-label="Choose promotion">' + dots + '</div></section>';
  }

  function wishInner() {
    var w = state.wish;
    var items = w ? PRODUCTS.slice(0, 3) : [PRODUCTS[3], PRODUCTS[4], PRODUCTS[1]];
    var name = w ? 'Wish Box' : 'Highly Ordered';
    return '<div class="tabs" role="tablist" aria-label="Product selection">' +
      '<svg class="tabs-shape' + (w ? '' : ' flip') + '" viewBox="0 0 400 64" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H177C201 0 199 64 223 64H0Z" fill="#572B12"/></svg>' +
      '<button class="tab" type="button" role="tab" aria-selected="' + w + '" data-action="tab" data-wish="true">' + icon('gift') + 'Wish Box</button>' +
      '<button class="tab" type="button" role="tab" aria-selected="' + (!w) + '" data-action="tab" data-wish="false">' + icon('fire') + '<span>Highly Ordered</span></button>' +
      '</div>' +
      '<div class="wish-note">' + (w
        ? '<span class="pill">✓ Delivery FREE with Wish Box</span>'
        : '<p>Delivery charges apply · FREE on orders above ₹199</p>') + '</div>' +
      '<div class="wish-rail"><div class="rail" tabindex="-1">' +
      items.map(function (p) { return '<div class="rail-item">' + productCard(p, true) + '</div>'; }).join('') +
      '</div></div>' +
      '<button class="wish-more" type="button" data-action="collection" data-name="' + name + '"><span class="bar" aria-hidden="true"></span>' +
      '<span class="label">See whole ' + name + ' menu ' + icon('arrow') + '</span></button>';
  }

  function homeView() {
    if (state.query) {
      var q = state.query.toLowerCase();
      var found = PRODUCTS.filter(function (p) { return p.name.toLowerCase().indexOf(q) !== -1; });
      return '<section class="results"><h2>' + found.length + ' results for “' + esc(state.query) + '”</h2>' +
        '<div class="grid wide">' + found.map(cell).join('') + '</div>' +
        (found.length ? '' : '<p class="empty">No bites found. Try “fries” or “chai”.</p>') + '</section>';
    }
    var mind = CATEGORIES.map(function (c) {
      return '<button class="mind-item" type="button" data-action="collection" data-name="' + c[0] + '">' + foodImg(c[1], '', '') + '<span>' + c[0] + '</span></button>';
    }).join('');
    var sections = SECTIONS.map(function (s) {
      return '<section class="food-section" aria-label="' + s.title + '"><header><h2 class="heading">' + s.title + '</h2><p class="sub">' + s.subtitle + '</p></header>' +
        '<div class="grid">' + s.ids.map(function (id) { return cell(byId(id)); }).join('') + '</div></section>';
    }).join('');
    return carousel() +
      '<section class="wish' + (state.wish ? '' : ' is-ordered') + '" id="wish" aria-label="Wish Box products">' + wishInner() + '</section>' +
      '<section class="mind"><h2 class="heading">What’s on your mind?</h2><div class="mind-row">' + mind + '</div></section>' +
      '<section class="launch">' + foodImg(IMG.burger, 'New signature burger', '') + '<div class="launch-fade"></div>' +
      '<div class="launch-copy"><h2>Newly Launched</h2><p>Try our chef’s new creations!</p>' +
      '<button class="btn-dark" type="button" data-action="collection" data-name="Newly Launched">Explore Now →</button></div></section>' +
      sections +
      '<p class="tagline">GOOD FOOD. GREAT MOMENTS.</p>';
  }

  function listing() {
    var c = state.collection;
    if (c === 'Wish Box') return PRODUCTS.slice(0, 3);
    if (c === 'Highly Ordered') return [PRODUCTS[3], PRODUCTS[4], PRODUCTS[1], PRODUCTS[5]];
    if (c === 'Newly Launched') return PRODUCTS.slice(3, 6);
    if (c === 'Combos') return PRODUCTS.slice(0, 1);
    return PRODUCTS.filter(function (p) { return p.category === c; });
  }

  function subHeader(title) {
    return '<div class="subhead"><button class="back-btn" type="button" data-action="nav" data-page="Home" aria-label="Back to home">' + icon('back') + '</button><h1>' + esc(title) + '</h1></div>';
  }

  function otherView() {
    var p = state.page, out = '';
    var title = p === 'Collection' ? state.collection : p === 'Explore' ? 'Made to crave' : p;
    out += subHeader(title);

    if (p === 'Collection') {
      var note = state.collection === 'Highly Ordered' ? 'Delivery charges apply. Free delivery on orders above ₹199.'
        : state.collection === 'Wish Box' ? 'Your Wish Box favourites, with FREE delivery.'
        : 'Freshly prepared. Delivered with a little joy.';
      var items = listing();
      out += '<p class="lead">' + note + '</p>' +
        '<div class="grid tight wide">' + items.map(cell).join('') + '</div>' +
        (items.length ? '' : '<p class="empty">Nothing here yet. Check back soon.</p>');
    }

    if (p === 'Notifications') {
      out += '<div class="notes">' + [
        ['A fresh batch just landed', 'Our bakery collection is ready for your first bite.'],
        ['Your Wish Box is waiting', 'Your favourite bites, with free delivery.']
      ].map(function (n) {
        return '<button class="note" type="button" data-action="collection" data-name="Bakery"><span class="tag">JUST FOR YOU</span><strong>' + n[0] + '</strong><p>' + n[1] + '</p></button>';
      }).join('') + '</div>';
    }

    if (p === 'Wishroj') {
      out += '<section class="member">' + icon('eggs', { cls: 'big' }) +
        '<span class="eyebrow">VISHTWA WISHROJ</span>' +
        '<h2>More joy.<br>Every day.</h2>' +
        '<p class="copy">Free delivery on orders over ₹199. Exclusive member offers. A little extra, every time.</p>' +
        '<p class="price">₹99 <small>/ month</small></p>' +
        '<button class="cta" type="button" data-action="member">' + (state.joined ? 'Cancel Wishroj preview' : 'Try Wishroj') + '</button>' +
        '<p class="fine">Prototype only. No payment will be taken.</p></section>';
    }

    if (p === 'Explore') {
      out += '<div class="explore">' + PRODUCTS.slice(2, 6).map(function (x) {
        return '<article class="explore-card">' + foodImg(x.image, x.name, '') + '<div class="explore-fade"></div>' +
          '<div class="explore-copy"><span class="eyebrow">A LITTLE FOOD INSPIRATION</span><h2>' + esc(x.name) + '</h2>' +
          '<button class="btn-gold" type="button" data-action="add" data-id="' + x.id + '" data-static="true">Add to bag · ₹' + x.price + '</button></div></article>';
      }).join('') + '</div>';
    }

    if (p === 'Reorder') {
      out += '<p class="lead">A sample of your favourites. Your next good meal is one tap away.</p><div class="reorder-list">' +
        [PRODUCTS[0], PRODUCTS[2]].map(function (x) {
          return '<div class="reorder">' + foodImg(x.image, '', '') + '<div class="reorder-info"><h2>' + esc(x.name) + '</h2><p>Sample order · ₹' + x.price + '</p>' +
            '<button class="link-btn" type="button" data-action="add" data-id="' + x.id + '" data-static="true">Order again →</button></div></div>';
        }).join('') + '</div>';
    }

    if (p === 'Profile') {
      out += '<div class="hello">' + icon('user') + '<h2>Hello, food lover.</h2><p>Welcome to your little corner of Vishtwa.</p></div>' +
        '<div class="menu-list">' + ['My favourites', 'Delivery location', 'My bag'].map(function (l) {
          return '<button class="menu-row" type="button" data-action="panel" data-panel="' + l + '">' + l + icon('arrow') + '</button>';
        }).join('') + '</div>' +
        '<p class="fine-print">This is a local interactive preview. Your bag, favourites and preferences are saved on this device; no account is created.</p>';
    }
    return out;
  }

  /* ---------- Render ---------- */
  function renderView() {
    var home = state.page === 'Home';
    $('#searchBar').hidden = !home;
    $('#view').innerHTML = home ? homeView() : otherView();
    attachImageFallbacks();
  }

  function renderHeader() {
    $('#locationValue').textContent = state.location;
    $('#locationBtn').setAttribute('aria-label', 'Change delivery location: ' + state.location);
  }

  function renderBadges() {
    var n = totalItems();
    var badge = $('#cartBadge');
    badge.hidden = n === 0;
    badge.textContent = n > 99 ? '99+' : n;
    $('#cartBtn').setAttribute('aria-label', 'Open cart, ' + n + ' items');
    var bar = $('#cartBar');
    if (n > 0) {
      var html = '<button class="cart-bar" type="button" data-action="panel" data-panel="My bag"><span class="left">' + icon('bag') + n + ' ' + (n === 1 ? 'item' : 'items') + ' · ₹' + totalPrice() + '</span><span class="right">View bag →</span></button>';
      if (!bar.firstChild) bar.innerHTML = html;
      else {
        $('.left', bar).innerHTML = icon('bag') + n + ' ' + (n === 1 ? 'item' : 'items') + ' · ₹' + totalPrice();
      }
    } else {
      bar.innerHTML = '';
    }
  }

  function renderNav() {
    var idx = -1;
    NAV.forEach(function (n, i) { if (n[0] === state.page) idx = i; });
    $('#bottomNav').innerHTML = '<div class="nav-inner">' +
      (idx >= 0 ? '<span class="nav-pill" aria-hidden="true" style="transform:translateX(' + idx * 100 + '%)"></span>' : '') +
      NAV.map(function (n) {
        var label = n[0] === 'Explore' ? 'Scroll menu' : n[0];
        return '<button class="nav-btn" type="button" data-action="nav" data-page="' + n[0] + '" aria-label="' + label + '"' + (state.page === n[0] ? ' aria-current="page"' : '') + '>' +
          icon(n[1], { cls: n[0] === 'Wishroj' ? 'large' : '', filled: state.page === n[0] && n[0] === 'Home' }) +
          '<span class="label">' + label + '</span></button>';
      }).join('') + '</div>';
  }

  /* Update quantities and hearts in place so scroll positions survive. */
  function syncCards() {
    $$('.add').forEach(function (b) {
      var q = state.cart[b.getAttribute('data-id')] || 0;
      b.textContent = q ? q + ' +' : 'ADD';
    });
    $$('.fav').forEach(function (b) {
      var on = isFav(parseInt(b.getAttribute('data-id'), 10));
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', on ? 'Remove favourite' : 'Save favourite');
      b.innerHTML = icon('heart', { filled: on });
    });
  }

  /* ---------- Actions ---------- */
  var toastTimer;
  function notify(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2800);
  }

  function navigate(page) {
    state.page = page; state.query = '';
    $('#searchInput').value = '';
    closePanel(true);
    renderView(); renderNav();
    window.scrollTo(0, 0);
  }

  function openCollection(name) {
    state.collection = name; state.page = 'Collection'; state.query = '';
    $('#searchInput').value = '';
    closePanel(true);
    renderView(); renderNav();
    window.scrollTo(0, 0);
  }

  function addToCart(id) {
    var p = byId(id); if (!p) return;
    state.cart[id] = (state.cart[id] || 0) + 1;
    save(); syncCards(); renderBadges();
    notify(p.name + ' added to your bag');
    if (state.panel === 'My bag') renderPanelBody();
  }

  function removeFromCart(id) {
    state.cart[id] = Math.max(0, (state.cart[id] || 0) - 1);
    if (!state.cart[id]) delete state.cart[id];
    save(); syncCards(); renderBadges(); renderPanelBody();
  }

  function toggleFav(id) {
    var i = state.favourites.indexOf(id);
    if (i === -1) state.favourites.push(id); else state.favourites.splice(i, 1);
    save(); syncCards();
    if (state.panel === 'My favourites') renderPanelBody();
  }

  function setSlide(i) {
    state.slide = (i + SLIDES.length) % SLIDES.length;
    var track = $('#carouselTrack'); if (!track) return;
    track.style.transform = 'translateX(' + (-100 * state.slide) + '%)';
    $$('.slide', track).forEach(function (s, n) {
      if (n === state.slide) { s.removeAttribute('aria-hidden'); s.removeAttribute('inert'); }
      else { s.setAttribute('aria-hidden', 'true'); s.setAttribute('inert', ''); }
    });
    $$('.dot-btn').forEach(function (d, n) { d.setAttribute('aria-pressed', n === state.slide); });
  }

  function setWish(on) {
    if (state.wish === on) return;
    state.wish = on;
    var el = $('#wish'); if (!el) return;
    el.classList.toggle('is-ordered', !on);
    el.innerHTML = wishInner();
    attachImageFallbacks();
    var active = $('.tab[aria-selected="true"]', el); if (active) active.focus({ preventScroll: true });
  }

  /* ---------- Panels ---------- */
  var lastFocus = null;

  function panelBody() {
    var t = state.panel;
    if (t === 'Delivery location') {
      return '<form id="locationForm"><label class="field-label" for="address">Your neighbourhood or delivery address</label>' +
        '<input class="field" id="address" placeholder="Enter your address" required autocomplete="street-address" />' +
        '<button class="btn-block" type="submit">Save location</button>' +
        '<p class="or">Or choose a nearby area</p>' +
        AREAS.map(function (a) { return '<button class="area-btn" type="button" data-action="setloc" data-area="' + a + '">⌖ ' + a + '</button>'; }).join('') + '</form>';
    }
    if (t === 'My favourites') {
      var favs = PRODUCTS.filter(function (p) { return isFav(p.id); });
      return '<div class="grid">' + favs.map(function (p) { return '<div class="cell">' + productCard(p, false) + '</div>'; }).join('') +
        (favs.length ? '' : '<p class="empty">Tap a heart on any bite to save it here.</p>') + '</div>';
    }
    if (t === 'My bag') {
      var rows = PRODUCTS.filter(function (p) { return state.cart[p.id]; }).map(function (p) {
        return '<div class="bag-row">' + foodImg(p.image, '', '') + '<div class="bag-info"><h3>' + esc(p.name) + '</h3><span>₹' + p.price * state.cart[p.id] + '</span></div>' +
          '<div class="stepper"><button type="button" data-action="remove" data-id="' + p.id + '" aria-label="Remove one ' + esc(p.name) + '">−</button>' +
          '<span class="qty">' + state.cart[p.id] + '</span>' +
          '<button type="button" data-action="add" data-id="' + p.id + '" aria-label="Add one ' + esc(p.name) + '">+</button></div></div>';
      }).join('');
      return rows +
        '<div class="bag-total"><span>Item total</span><span>₹' + totalPrice() + '</span></div>' +
        '<p class="muted">Local preview bag. Checkout and delivery are not connected.</p>' +
        (totalItems() ? '' : '<p class="plain">Your bag is waiting for something delicious.</p>');
    }
    return '';
  }

  function renderPanelBody() {
    var body = $('#panelBody'); if (!body) return;
    var ae = document.activeElement, key = null;
    if (ae && body.contains(ae) && ae.getAttribute('data-action')) {
      key = '[data-action="' + ae.getAttribute('data-action') + '"][data-id="' + ae.getAttribute('data-id') + '"]';
    }
    body.innerHTML = panelBody();
    attachImageFallbacks();
    var again = key && $(key, body);
    if (again) again.focus(); else if (key) { var d = $('#dialog'); if (d) d.focus(); }
  }

  function openPanel(name) {
    closePanel(true);
    state.panel = name;
    lastFocus = document.activeElement;
    $('#panelRoot').innerHTML = '<div class="overlay" id="overlay"><div class="dialog" id="dialog" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="panelTitle">' +
      '<div class="dialog-head"><h2 id="panelTitle">' + esc(name) + '</h2><button class="dialog-close" type="button" data-action="closepanel" aria-label="Close panel">' + icon('close') + '</button></div>' +
      '<div id="panelBody">' + panelBody() + '</div></div></div>';
    attachImageFallbacks();
    document.body.style.overflow = 'hidden';
    var d = $('#dialog'); if (d) d.focus();
  }

  function closePanel(silent) {
    if (!state.panel) return;
    state.panel = '';
    $('#panelRoot').innerHTML = '';
    document.body.style.overflow = '';
    if (!silent && lastFocus && lastFocus.focus) lastFocus.focus();
    lastFocus = null;
  }

  /* ---------- Image fallbacks ---------- */
  function fallbackFor(img) {
    var div = document.createElement('div');
    div.className = img.className.replace('food-img', 'img-fallback');
    div.setAttribute('role', 'img');
    div.setAttribute('aria-label', img.alt || 'Food photo unavailable');
    div.innerHTML = icon('gift');
    if (img.parentNode) img.parentNode.replaceChild(div, img);
  }
  function attachImageFallbacks() {
    $$('img.food-img').forEach(function (img) {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fallbackFor(img);
    });
  }
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.classList.contains('food-img')) fallbackFor(t);
  }, true);

  /* ---------- Events ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) {
      if (e.target.id === 'overlay') closePanel();
      return;
    }
    var a = el.getAttribute('data-action');
    var id = parseInt(el.getAttribute('data-id'), 10);
    switch (a) {
      case 'nav': navigate(el.getAttribute('data-page')); break;
      case 'collection': openCollection(el.getAttribute('data-name')); break;
      case 'add': addToCart(id); break;
      case 'remove': removeFromCart(id); break;
      case 'fav': toggleFav(id); break;
      case 'slide': setSlide(parseInt(el.getAttribute('data-i'), 10)); break;
      case 'tab': setWish(el.getAttribute('data-wish') === 'true'); break;
      case 'panel': openPanel(el.getAttribute('data-panel')); break;
      case 'closepanel': closePanel(); break;
      case 'voice': notify('Use your keyboard microphone to dictate your search.'); break;
      case 'member':
        state.joined = !state.joined; save();
        notify(state.joined ? 'Wishroj preview activated on this device' : 'Wishroj preview cancelled');
        renderView();
        break;
      case 'setloc':
        state.location = el.getAttribute('data-area'); save();
        renderHeader(); closePanel();
        notify('Delivery location updated');
        break;
    }
  });

  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'locationForm') return;
    e.preventDefault();
    var v = $('#address').value.trim();
    if (!v) return;
    state.location = v; save();
    renderHeader(); closePanel();
    notify('Delivery location updated');
  });

  $('#searchInput').addEventListener('input', function (e) {
    state.query = e.target.value.trim();
    renderView();
  });

  document.addEventListener('keydown', function (e) {
    if (!state.panel) return;
    if (e.key === 'Escape') { closePanel(); return; }
    if (e.key !== 'Tab') return;
    var d = $('#dialog'); if (!d) return;
    var nodes = $$('button, input, [tabindex="0"]', d);
    if (!nodes.length) return;
    var first = nodes[0], last = nodes[nodes.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === d)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* Swipe on the promo carousel */
  var touchX = 0;
  document.addEventListener('touchstart', function (e) {
    if (e.target.closest('#carousel')) touchX = e.touches[0].clientX; else touchX = null;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (touchX === null || !e.target.closest('#carousel')) return;
    var delta = touchX - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 35) setSlide(state.slide + (delta > 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  /* ---------- Boot ---------- */
  $('#pinIcon').innerHTML = icon('pin');
  $('#bellIcon').innerHTML = icon('bell');
  $('#bagIcon').innerHTML = icon('bag');
  $('#searchIcon').innerHTML = icon('search');
  $('#micIcon').innerHTML = icon('mic');
  renderHeader();
  renderView();
  renderNav();
  renderBadges();
})();
