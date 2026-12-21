/* Loved by Neighbors Visitor: renders the [lbn_*] shortcodes from the shared Supabase database.
   All outside text is set with textContent, never as HTML. */
(function () {
  var C = window.LBNV || {};
  var H = { apikey: C.key, Authorization: 'Bearer ' + C.key, Accept: 'application/json' };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function link(text, href, cls) {
    var a = el('a', cls || 'lbnv-btn', text);
    if (/^https:\/\//i.test(href) || href.charAt(0) === '/') a.href = href;
    if (/^https:/i.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }
  function get(path) {
    return fetch(C.url + '/rest/v1/' + path, { headers: H }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }
  function clear(box) { while (box.firstChild) box.removeChild(box.firstChild); }
  function empty(box, text) { clear(box); box.appendChild(el('p', 'lbnv-empty', text)); }

  var KINDS = { music: 'Music', theater: 'Theater', food: 'Food', family: 'Family', festival: 'Festivals', market: 'Markets', sports: 'Sports', arts: 'Arts', community: 'Community' };
  var TZ = 'America/New_York';
  function fmtDate(d, o) { o.timeZone = TZ; return d.toLocaleDateString('en-US', o); }
  function dayKey(d) { return fmtDate(d, { year: 'numeric', month: '2-digit', day: '2-digit' }); }

  /* ---------- Events ---------- */
  function events(box) {
    var limit = parseInt(box.dataset.limit || '100', 10);
    var since = new Date(); since.setHours(0, 0, 0, 0);
    var iso = since.toISOString();
    var q = 'events?select=*&or=(ends_at.gte.' + iso + ',and(ends_at.is.null,starts_at.gte.' + iso + '))&order=starts_at&limit=' + limit;
    if (box.dataset.kind) q += '&kind=eq.' + encodeURIComponent(box.dataset.kind);
    if (box.dataset.area) q += '&area_id=eq.' + encodeURIComponent(box.dataset.area);
    Promise.all([get(q), get('areas?select=id,name')]).then(function (res) {
      var list = res[0], areas = {};
      res[1].forEach(function (a) { areas[a.id] = a.name; });
      if (!list.length) return empty(box, 'No events listed right now. Check back soon.');
      var kind = null;
      function draw() {
        clear(box);
        var kinds = [];
        list.forEach(function (e) { if (kinds.indexOf(e.kind) < 0) kinds.push(e.kind); });
        if (kinds.length > 1 && limit > 10) {
          var f = el('div', 'lbnv-filters');
          [null].concat(kinds).forEach(function (k) {
            var b = el('button', 'lbnv-chip' + (k === kind ? ' on' : ''), k ? KINDS[k] || k : 'All');
            b.type = 'button';
            b.onclick = function () { kind = k; draw(); };
            f.appendChild(b);
          });
          box.appendChild(f);
        }
        var lastMonth = '', grid = null;
        list.filter(function (e) { return !kind || e.kind === kind; }).forEach(function (e) {
          var s = new Date(e.starts_at), end = e.ends_at ? new Date(e.ends_at) : null;
          var month = fmtDate(s < since ? since : s, { month: 'long', year: 'numeric' });
          if (month !== lastMonth && limit > 10) {
            box.appendChild(el('h2', 'lbnv-group', month));
            lastMonth = month; grid = null;
          }
          if (!grid) { grid = el('div', 'lbnv-grid'); box.appendChild(grid); }
          var c = el('div', 'lbnv-card');
          var when = fmtDate(s, { weekday: 'long', month: 'long', day: 'numeric' });
          if (end && dayKey(end) !== dayKey(s)) when += ' to ' + fmtDate(end, { month: 'long', day: 'numeric' });
          if (!e.all_day) {
            when += ' \u00b7 ' + s.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: TZ });
            if (end && dayKey(end) === dayKey(s)) when += ' to ' + end.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: TZ });
          }
          c.appendChild(el('div', 'lbnv-kind', KINDS[e.kind] || e.kind));
          c.appendChild(el('div', 'lbnv-when', when));
          c.appendChild(el('h3', null, e.title));
          var where = [e.venue, e.address, areas[e.area_id]].filter(Boolean).join(' \u00b7 ');
          if (where) c.appendChild(el('p', 'lbnv-meta', 'Where: ' + where));
          if (e.description) c.appendChild(el('p', null, e.description));
          if (e.price_text) c.appendChild(el('p', 'lbnv-meta', e.price_text));
          var btns = el('div', 'lbnv-btns');
          if (/^https:/i.test(e.ticket_url || '')) btns.appendChild(link('Tickets', e.ticket_url));
          if (/^https:/i.test(e.url || '')) btns.appendChild(link('More info', e.url, 'lbnv-btn alt'));
          var addr = e.address || e.venue;
          if (addr) btns.appendChild(link('Map and directions', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(addr), 'lbnv-btn alt'));
          c.appendChild(btns);
          grid.appendChild(c);
        });
      }
      draw();
    }).catch(function () { empty(box, 'Events could not load right now. Please refresh in a moment.'); });
  }

  /* ---------- Deals ---------- */
  function deals(box) {
    get('deals?select=*,businesses(name,slug)&order=created_at.desc&limit=200').then(function (list) {
      list = list.filter(function (d) { return d.businesses; });
      if (!list.length) return empty(box, 'No deals right now. Own a business? Upgrade your listing to post a deal here and in the app.');
      clear(box);
      var grid = el('div', 'lbnv-grid');
      list.forEach(function (d) {
        var c = el('div', 'lbnv-card');
        c.appendChild(link(d.businesses.name, '/' + encodeURIComponent(d.businesses.slug) + '/', 'lbnv-kind'));
        c.appendChild(el('h3', null, d.title));
        if (d.details) c.appendChild(el('p', null, d.details));
        if (d.promo_code) {
          var code = el('div', 'lbnv-code');
          code.appendChild(el('b', null, 'Code'));
          code.appendChild(el('span', null, d.promo_code));
          c.appendChild(code);
        }
        if (d.ends_on) c.appendChild(el('p', 'lbnv-meta', 'Until ' + new Date(d.ends_on + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' })));
        if (/^https:/i.test(d.url || '')) c.appendChild(link('See the deal', d.url));
        grid.appendChild(c);
      });
      box.appendChild(grid);
    }).catch(function () { empty(box, 'Deals could not load right now.'); });
  }

  /* ---------- Places to stay ---------- */
  function stays(box) {
    get("categories?select=id&group_name=eq.Places%20to%20stay").then(function (cats) {
      if (!cats.length) return [];
      var ids = cats.map(function (c) { return c.id; }).join(',');
      return get('businesses?select=name,slug,plan,website,booking_url,recommendation_count,google_rating&published=eq.true&category_id=in.(' + ids + ')&limit=200');
    }).then(function (list) {
      if (!list.length) return empty(box, 'No places to stay listed yet. Own a hotel, resort or vacation rental? List it free and upgrade to be featured.');
      var rank = { sponsor: 0, featured: 1 };
      list.sort(function (a, b) {
        return ((rank[a.plan] == null ? 2 : rank[a.plan]) - (rank[b.plan] == null ? 2 : rank[b.plan])) || (b.recommendation_count || 0) - (a.recommendation_count || 0);
      });
      clear(box);
      var grid = el('div', 'lbnv-grid');
      list.forEach(function (b) {
        var c = el('div', 'lbnv-card');
        if (b.plan) c.appendChild(el('div', 'lbnv-kind', b.plan === 'sponsor' ? 'Sponsor' : 'Featured'));
        c.appendChild(el('h3', null, b.name));
        if (b.recommendation_count) c.appendChild(el('p', 'lbnv-meta', b.recommendation_count + ' neighbors recommend them'));
        var btns = el('div', 'lbnv-btns');
        // Book now is a paid-listing perk.
        if (b.plan && /^https:/i.test(b.booking_url || '')) btns.appendChild(link('Book now', b.booking_url));
        btns.appendChild(link('See listing', '/' + encodeURIComponent(b.slug) + '/', 'lbnv-btn alt'));
        c.appendChild(btns);
        grid.appendChild(c);
      });
      box.appendChild(grid);
    }).catch(function () { empty(box, 'Places to stay could not load right now.'); });
  }

  /* ---------- Beach today (Open-Meteo, free, no key) ---------- */
  var CODES = [[0, 'Clear', '\u2600\ufe0f'], [1, 'Mostly sunny', '\ud83c\udf24\ufe0f'], [2, 'Partly cloudy', '\u26c5'], [3, 'Cloudy', '\u2601\ufe0f'], [48, 'Fog', '\ud83c\udf2b\ufe0f'], [57, 'Drizzle', '\ud83c\udf26\ufe0f'], [67, 'Rain', '\ud83c\udf27\ufe0f'], [77, 'Snow', '\u2744\ufe0f'], [82, 'Showers', '\ud83c\udf26\ufe0f'], [99, 'Thunderstorms', '\u26c8\ufe0f']];
  function describe(code) { for (var i = 0; i < CODES.length; i++) if (code <= CODES[i][0]) return CODES[i]; return CODES[CODES.length - 1]; }
  function score(t, code, wind, rain, waves) {
    var s = 10;
    if (t < 70) s -= Math.min(4, (70 - t) / 4); if (t > 93) s -= 2;
    if (code >= 51) s -= 3; else if (code >= 3) s -= 1;
    if (wind > 15) s -= 2; else if (wind > 10) s -= 1;
    if (rain > 50) s -= 2; else if (rain > 25) s -= 1;
    if (waves != null && waves > 3) s -= 1;
    return Math.max(1, Math.round(s));
  }
  function beach(box) {
    var f = 'https://api.open-meteo.com/v1/forecast?latitude=26.14&longitude=-81.8&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunset,uv_index_max&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FNew_York&forecast_days=5';
    var m = 'https://marine-api.open-meteo.com/v1/marine?latitude=26.14&longitude=-81.82&current=sea_surface_temperature,wave_height&timezone=America%2FNew_York';
    function links(wrap) {
      var l = el('div', 'lbnv-links');
      l.appendChild(link('Beach conditions and red tide', 'https://visitbeaches.org/', 'lbnv-plain'));
      l.appendChild(link('Red tide map (FWC)', 'https://myfwc.com/research/redtide/statewide/', 'lbnv-plain'));
      l.appendChild(link('Live beach webcams', 'https://www.paradisecoast.com/Beaches/Beach-Conditions/Web-Cams', 'lbnv-plain'));
      wrap.appendChild(l);
    }
    var wrap = el('div', 'lbnv-beach');
    wrap.appendChild(el('h2', null, 'Beach today in Naples'));
    clear(box); box.appendChild(wrap);
    Promise.all([fetch(f).then(function (r) { return r.json(); }), fetch(m).then(function (r) { return r.json(); }).catch(function () { return null; })]).then(function (r) {
      var w = r[0], cur = w.current, d = w.daily, sea = r[1] && r[1].current;
      var waves = sea && sea.wave_height != null ? sea.wave_height * 3.281 : null;
      var water = sea && sea.sea_surface_temperature != null ? sea.sea_surface_temperature * 9 / 5 + 32 : null;
      var dsc = describe(cur.weather_code);
      var top = el('div', 'lbnv-beach-top');
      var sc = el('div', 'lbnv-score', String(score(cur.temperature_2m, cur.weather_code, cur.wind_speed_10m, d.precipitation_probability_max[0], waves)) + '/10');
      sc.appendChild(el('small', null, 'beach score'));
      top.appendChild(sc);
      var now = el('div');
      now.appendChild(el('div', null, dsc[2] + ' ' + Math.round(cur.temperature_2m) + '\u00b0F, ' + dsc[1].toLowerCase() + ', wind ' + Math.round(cur.wind_speed_10m) + ' mph'));
      var bits = ['Sunset ' + new Date(d.sunset[0]).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })];
      if (water) bits.push('Water ' + Math.round(water) + '\u00b0F');
      if (waves != null) bits.push('Waves ' + waves.toFixed(1) + ' ft');
      bits.push('UV ' + Math.round(d.uv_index_max[0]));
      now.appendChild(el('div', 'lbnv-meta', bits.join(' \u00b7 ')));
      top.appendChild(now);
      wrap.appendChild(top);
      var days = el('div', 'lbnv-days');
      d.time.forEach(function (t, i) {
        var x = el('div');
        x.appendChild(el('div', null, i === 0 ? 'Today' : new Date(t + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short' })));
        x.appendChild(el('div', null, describe(d.weather_code[i])[2]));
        x.appendChild(el('div', null, Math.round(d.temperature_2m_max[i]) + '\u00b0 / ' + Math.round(d.temperature_2m_min[i]) + '\u00b0'));
        days.appendChild(x);
      });
      wrap.appendChild(days);
      links(wrap);
    }).catch(function () { wrap.appendChild(el('p', 'lbnv-meta', 'Weather is not available right now.')); links(wrap); });
  }

  /* ---------- Visitor email signup ---------- */
  function signup(box) {
    clear(box);
    var w = el('div', 'lbnv-signup');
    w.appendChild(el('h2', null, 'Get Naples tips by email'));
    w.appendChild(el('p', 'lbnv-meta', 'Events, deals and local picks before your trip. No spam. Unsubscribe any time.'));
    var form = el('form');
    var input = el('input'); input.type = 'email'; input.required = true; input.placeholder = 'Your email'; input.autocomplete = 'email';
    var hp = el('input', 'lbnv-hp'); hp.type = 'text'; hp.tabIndex = -1; hp.autocomplete = 'off';
    var btn = el('button', null, 'Sign me up'); btn.type = 'submit';
    var msg = el('div', 'lbnv-msg');
    form.appendChild(input); form.appendChild(hp); form.appendChild(btn);
    form.onsubmit = function (ev) {
      ev.preventDefault();
      if (hp.value) return;
      var e = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) || e.length > 200) { msg.style.color = '#a33'; msg.textContent = 'Please enter a valid email.'; return; }
      btn.disabled = true; msg.style.color = ''; msg.textContent = 'Sending...';
      fetch(C.url + '/rest/v1/subscribers', {
        method: 'POST',
        headers: { apikey: C.key, Authorization: 'Bearer ' + C.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ email: e.toLowerCase(), source: 'web-visitor' })
      }).then(function (r) {
        btn.disabled = false;
        if (r.status === 201 || r.status === 409) { form.style.display = 'none'; msg.style.color = '#1F4D3A'; msg.textContent = "Thanks! You're on the list."; }
        else { msg.style.color = '#a33'; msg.textContent = 'Sorry, something went wrong. Please try again.'; }
      }).catch(function () { btn.disabled = false; msg.style.color = '#a33'; msg.textContent = 'Network problem. Please try again.'; });
    };
    w.appendChild(form); w.appendChild(msg);
    box.appendChild(w);
  }

  /* ---------- App badge / QR landing ---------- */
  function app(box) {
    clear(box);
    var iphone = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    var w = el('div', 'lbnv-app');
    w.appendChild(el('h2', null, 'The Naples Visitor Guide app'));
    w.appendChild(el('p', null, 'Beaches, sunsets, fine dining, walking tours, Naples history, fishing and the places locals actually go, in English and German. The full guide is $2.99 for 30 days.'));
    var btns = el('div', 'lbnv-btns');
    if (iphone) {
      w.appendChild(el('p', null, 'The app is on Android for now. On iPhone, everything below works right here on the website: events, deals, beach conditions and places to stay.'));
      btns.appendChild(link("See what's on", '/naples-events/'));
      btns.appendChild(link('Deals', '/naples-deals/', 'lbnv-btn alt'));
    } else {
      btns.appendChild(link('Get it on Google Play', C.play));
      btns.appendChild(link('On iPhone? Use the website', '/visit-naples/', 'lbnv-btn alt'));
    }
    w.appendChild(btns);
    box.appendChild(w);
  }

  /* ---------- Guide teaser ---------- */
  var SECTIONS = ['Beaches & Sunsets', 'On the Water', 'Must-See Naples', 'Arts & Culture', 'Fine Dining', 'Waterfront Dining', 'Dinner in Town', 'Breakfast & Lunch', 'Desserts & Ice Cream', 'Loved by Locals', 'High-End Shopping', 'Golf & Pickleball', 'Nightlife & Live Music', 'Kids & Families', 'Spas', 'Events Through the Year', 'Day Trips', 'Marco, Sanibel & Everglades City', 'Fishing', 'Rainy Day'];
  function teaser(box) {
    clear(box);
    var w = el('div', 'lbnv-card lbnv-teaser');
    w.appendChild(el('h2', null, "What's in the app guide"));
    w.appendChild(el('p', null, 'More than 200 places picked by locals, two self-guided tours (the Old Naples Stroll and The Real Naples drive), six ready-made itineraries, the story of Naples, and an area map:'));
    var ul = el('ul');
    SECTIONS.forEach(function (s) { ul.appendChild(el('li', null, s)); });
    w.appendChild(ul);
    var btns = el('div', 'lbnv-btns');
    btns.appendChild(link('Get the app', '/app/'));
    w.appendChild(btns);
    box.appendChild(w);
  }

  var R = { events: events, deals: deals, stays: stays, beach: beach, signup: signup, app: app, teaser: teaser };
  function run() {
    var boxes = document.querySelectorAll('[data-lbnv]');
    for (var i = 0; i < boxes.length; i++) {
      var f = R[boxes[i].getAttribute('data-lbnv')];
      if (f) f(boxes[i]);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
