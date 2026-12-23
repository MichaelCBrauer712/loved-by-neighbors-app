/* Private page for app content. Forms are drawn from the list the server sends
   (supabase/functions/app-content-admin/schema.ts). All text goes in as text,
   never as HTML. */
(function () {
  'use strict';
  var root = document.getElementById('lbne');
  if (!root || !window.LBNE) return;

  var S = null; // types, lists, counts, today, guideWaiting
  var items = {}; // type -> items from the last load
  var drafts = {}; // 'events/12' -> unsaved form values, kept while the page is open
  var notice = null; // shown once at the top of the next screen
  var filter = {};

  // ---------- small helpers ----------
  function h(tag, props) {
    var el = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'text') el.textContent = v;
      else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'open' || k === 'selected') el[k] = v;
      else el.setAttribute(k === 'cls' ? 'class' : k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(el, x); });
    else el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  function go(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function empty(v) { return v == null || v === '' || (Array.isArray(v) && !v.length); }
  function same(a, b) { return (empty(a) && empty(b)) || JSON.stringify(a) === JSON.stringify(b); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function an(s) { return (/^[aeiou]/i.test(s) ? 'an ' : 'a ') + s; }

  function call(body) {
    return fetch(LBNE.url, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': LBNE.nonce },
      body: JSON.stringify(body),
    }).catch(function () {
      throw { message: 'No connection. Check your internet and try again.' };
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (r.ok) return d;
        if (r.status === 401 || r.status === 403) throw { message: 'You have been signed out. Open this page again in a new tab, sign in, then come back here.' };
        if (d.error === 'not_connected') throw { setup: true, message: 'This page is not connected to the app yet.' };
        throw { message: d.error || 'Something went wrong. Please try again.', field: d.field };
      });
    });
  }

  function options(f) { return typeof f.options === 'string' ? S.lists[f.options] || [] : f.options || []; }
  function optionLabel(f, v) {
    var o = options(f).filter(function (x) { return x.value === String(v); })[0];
    return o ? o.label : String(v);
  }
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function niceDate(s, dateOnly) {
    var m = /^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d))?/.exec(s);
    if (!m) return s;
    var d = new Date(Date.UTC(+m[1], m[2] - 1, +m[3]));
    var out = DAYS[d.getUTCDay()] + ', ' + MONTHS[m[2] - 1] + ' ' + +m[3] + ', ' + m[1];
    if (m[4] && !dateOnly) out += ' at ' + (+m[4] % 12 || 12) + ':' + m[5] + (+m[4] < 12 ? ' am' : ' pm');
    return out;
  }
  function show(f, v, values) {
    if (empty(v)) return '';
    if (f.type === 'yesno' || f.type === 'unsure') return v ? 'Yes' : 'No';
    if (f.type === 'multi') return v.map(function (x) { return optionLabel(f, x); }).join(', ');
    if (f.type === 'select') return optionLabel(f, v);
    if (f.type === 'photo') return '';
    if (f.type === 'date' || f.type === 'datetime') return niceDate(v, values && values.all_day);
    return String(v);
  }
  /** What an item is called in lists and messages. */
  function nameOf(t, values) {
    var f = field(t, t.titleField);
    var s = f.type === 'select' ? show(f, values[f.name]) : String(values[f.name] || '');
    return s.length > 90 ? s.slice(0, 80).replace(/\s+\S*$/, '') + '…' : s;
  }
  function field(t, name) { return t.fields.filter(function (f) { return f.name === name; })[0]; }

  // ---------- screens ----------
  function screen(back, title, children) {
    root.textContent = '';
    if (back) root.appendChild(h('a', { cls: 'lbne-back', href: back[0], text: '‹ ' + back[1] }));
    root.appendChild(h('h2', { cls: 'lbne-title', tabindex: '-1', text: title }));
    if (notice) {
      root.appendChild(notice);
      notice = null;
    }
    if (S && S.guideWaiting) root.appendChild(waitingBox());
    add(root, children);
    window.scrollTo(0, 0);
  }
  function box(kind, text, extra) {
    return h('div', { cls: 'lbne-box lbne-' + kind, role: kind === 'bad' ? 'alert' : 'status' }, h('p', { text: text }), extra);
  }
  function waitingBox() {
    var b = h('button', { cls: 'lbne-btn', type: 'button', text: 'Send it again', onclick: function () {
      b.disabled = true;
      b.textContent = 'Sending…';
      call({ action: 'publishGuide' }).then(function (d) {
        afterGuide(d.guide);
        if (d.guide.ok) notice = box('good', 'The guide in the app is up to date.');
        route();
      }).catch(fail);
    } });
    return box('warn', 'Your last guide changes are saved but haven\'t reached the app yet.' + (S.guideProblem ? ' Reason: ' + S.guideProblem : ''), b);
  }
  function afterGuide(g) {
    if (!g) return;
    S.guideWaiting = !g.ok;
    S.guideProblem = g.ok ? '' : g.problem;
  }
  function fail(e) {
    if (e && e.setup) {
      screen(null, 'One step left', box('warn', 'The page is installed. Tell Claude “the editor is installed” in your project, and it will connect the page to the app. Then reload this page.'));
      return;
    }
    if (!e || !e.message || e instanceof Error) {
      if (window.console) console.error(e);
      e = { message: 'Something went wrong on this page. Reload it and try again.' };
    }
    screen(['#/', 'Start'], 'That didn\'t work', [
      box('bad', e.message),
      h('button', { cls: 'lbne-btn', type: 'button', text: 'Try again', onclick: route }),
    ]);
  }
  function loading() {
    root.textContent = '';
    root.appendChild(h('p', { cls: 'lbne-wait', text: 'Loading…' }));
  }

  function home() {
    loading();
    call({ action: 'start', page: 2 }).then(function (d) {
      S = d;
      var groups = [['Free for everyone', false], ['In the paid guide', true]];
      screen(null, 'App content', [
        h('p', { cls: 'lbne-lead', text: 'What you change here shows up in the app by itself. No app update needed.' }),
        groups.map(function (g) {
          return [h('h3', { text: g[0] }), h('ul', { cls: 'lbne-list' }, Object.keys(S.types).filter(function (k) { return !!S.types[k].paid === g[1]; }).map(function (k) {
            var t = S.types[k];
            var c = S.counts[k];
            return h('li', null, h('a', { cls: 'lbne-row', href: '#/t/' + k },
              h('span', { cls: 'lbne-main' }, h('strong', { text: t.label }), h('span', { text: t.about })),
              h('span', { cls: 'lbne-count', text: c.live + ' showing' + (c.hidden ? ', ' + c.hidden + ' hidden' : '') })));
          }))];
        }),
        h('p', { cls: 'lbne-after' }, h('a', { cls: 'lbne-btn', href: '#/recent', text: 'Recent changes and undo' })),
        h('p', { cls: 'lbne-help', text: 'Tours and their recordings, history, the map picture and the welcome video still need an app update.' }),
      ]);
    }).catch(fail);
  }

  function ready(then) {
    if (S) return then();
    loading();
    call({ action: 'start', page: 2 }).then(function (d) { S = d; then(); }).catch(fail);
  }

  function pills(t, it) {
    var out = [];
    if (!it.published) out.push(h('span', { cls: 'lbne-pill lbne-off', text: 'Hidden' }));
    var pairs = t.fields.filter(function (f) { return f.de && f.type === 'long'; });
    if (it.outdated) out.push(h('span', { cls: 'lbne-pill lbne-de', text: 'German out of date' }));
    else if (pairs.some(function (f) { return !empty(it.values[f.name]) && empty(it.values[f.de]); })) out.push(h('span', { cls: 'lbne-pill lbne-de', text: 'No German' }));
    return out;
  }
  function subline(t, it) {
    return t.subFields.map(function (n) { return show(field(t, n), it.values[n], it.values); }).filter(Boolean).join(' · ');
  }

  function list(key) {
    var t = S.types[key];
    loading();
    call({ action: 'list', type: key }).then(function (d) {
      items[key] = d.items;
      var body = h('div');
      var search = h('input', { type: 'search', placeholder: 'Search', 'aria-label': 'Search ' + t.label, value: filter[key] || '', oninput: function () {
        filter[key] = search.value;
        draw();
      } });
      function row(it) {
        var b = h('button', { cls: 'lbne-btn lbne-small', type: 'button', text: it.published ? 'Hide' : 'Show', 'aria-label': (it.published ? 'Hide ' : 'Show ') + nameOf(t, it.values), onclick: function () {
          if (it.published) setState(key, it, 'hidden');
          else ask('Show “' + nameOf(t, it.values) + '” in the app?', t.soon ? 'The app can show it after its next update.' : 'Everyone will be able to see it.', 'Show it', function () { setState(key, it, 'published'); });
        } });
        var sub = subline(t, it);
        return h('li', { cls: 'lbne-item' }, h('a', { cls: 'lbne-row', href: '#/t/' + key + '/' + it.id },
          h('span', { cls: 'lbne-main' }, h('strong', { text: nameOf(t, it.values) }), sub && h('span', { text: sub }), h('span', { cls: 'lbne-pills' }, pills(t, it)))), b);
      }
      function orderLink(group, value) {
        return t.reorder && group.length > 1 && h('p', { cls: 'lbne-after' }, h('a', { cls: 'lbne-btn lbne-small', href: '#/order/' + key + (value ? '/' + encodeURIComponent(value) : ''), text: 'Change the order' }));
      }
      function draw() {
        var q = (filter[key] || '').trim().toLowerCase();
        var hit = d.items.filter(function (it) {
          return !q || (nameOf(t, it.values) + ' ' + subline(t, it)).toLowerCase().indexOf(q) >= 0;
        });
        var now = hit.filter(function (it) { return !it.past; });
        var past = hit.filter(function (it) { return it.past; });
        body.textContent = '';
        if (!hit.length) body.appendChild(h('p', { cls: 'lbne-help', text: q ? 'Nothing matches “' + q + '”.' : 'Nothing here yet.' }));
        if (t.groupField) {
          var gf = field(t, t.groupField);
          options(gf).forEach(function (o) {
            var g = now.filter(function (it) { return it.values[gf.name] === o.value; });
            if (g.length) body.appendChild(h('details', { cls: 'lbne-group', open: !!q || d.items.length <= 40 },
              h('summary', { text: o.label + ' (' + g.length + ')' }), h('ul', { cls: 'lbne-list' }, g.map(row)), !q && orderLink(g, o.value)));
          });
        } else if (now.length) add(body, [h('ul', { cls: 'lbne-list' }, now.map(row)), !q && orderLink(d.items)]);
        if (past.length) body.appendChild(h('details', { cls: 'lbne-group', open: !!q }, h('summary', { text: 'Past (' + past.length + ')' }), h('ul', { cls: 'lbne-list' }, past.reverse().map(row))));
      }
      draw();
      screen(['#/', 'Start'], t.label, [
        h('p', { cls: 'lbne-lead', text: t.about }),
        h('p', null, h('a', { cls: 'lbne-btn lbne-primary', href: '#/t/' + key + '/new', text: 'Add ' + an(t.one) })),
        d.items.length > 8 && search,
        body,
      ]);
    }).catch(fail);
  }

  function order(key, group) {
    var t = S.types[key];
    loading();
    call({ action: 'list', type: key }).then(function (d) {
      items[key] = d.items;
      var gf = t.groupField && field(t, t.groupField);
      var rows = d.items.filter(function (it) { return !gf || it.values[gf.name] === group; });
      var ul = h('ol', { cls: 'lbne-list' });
      var save = h('button', { cls: 'lbne-btn lbne-primary', type: 'button', text: 'Save this order', disabled: true, onclick: function () {
        save.disabled = true;
        save.textContent = 'Saving…';
        call({ action: 'order', type: key, group: group, ids: rows.map(function (it) { return it.id; }) }).then(function (r) {
          afterGuide(r.guide);
          notice = box('good', 'The new order is saved.', undoLink());
          go('#/t/' + key);
        }).catch(function (e) {
          notice = box('bad', e.message || 'Something went wrong.');
          order(key, group);
        });
      } });
      function move(i, by) {
        rows.splice(i + by, 0, rows.splice(i, 1)[0]);
        save.disabled = false;
        draw();
        // Keep the same button under the finger or the keyboard.
        var b = ul.children[i + by].querySelectorAll('button');
        (b[by < 0 ? 0 : 1].disabled ? b[by < 0 ? 1 : 0] : b[by < 0 ? 0 : 1]).focus();
      }
      function draw() {
        ul.textContent = '';
        rows.forEach(function (it, i) {
          var name = nameOf(t, it.values);
          function arrow(by, sign, word) {
            return h('button', { cls: 'lbne-btn lbne-small lbne-arrow', type: 'button', disabled: !rows[i + by], text: sign, 'aria-label': 'Move ' + word + ': ' + name, onclick: function () { move(i, by); } });
          }
          var sub = subline(t, it);
          ul.appendChild(h('li', { cls: 'lbne-item' }, h('div', { cls: 'lbne-row' }, h('span', { cls: 'lbne-main' }, h('strong', { text: name }), sub && h('span', { text: sub }), h('span', { cls: 'lbne-pills' }, pills(t, it)))),
            h('span', { cls: 'lbne-arrows' }, arrow(-1, '↑', 'up'), arrow(1, '↓', 'down'))));
        });
      }
      draw();
      screen(['#/t/' + key, t.label], 'Change the order', [
        h('p', { cls: 'lbne-lead', text: (gf ? optionLabel(gf, group) + '. ' : '') + 'Move items with the arrows, then save.' }),
        ul,
        h('div', { cls: 'lbne-bar' }, save),
      ]);
    }).catch(fail);
  }

  function setState(key, it, to) {
    var t = S.types[key];
    var name = nameOf(t, it.values);
    loading();
    call({ action: 'state', type: key, id: it.id, rev: it.rev, to: to }).then(function (d) {
      delete drafts[key + '/' + it.id];
      afterGuide(d.guide);
      notice = box('good', '“' + name + '” is ' + { published: t.soon ? 'published. The app can show it after its next update.' : 'now in the app.', hidden: 'hidden. Nobody sees it in the app.', removed: 'removed.' }[to], undoLink());
      go('#/t/' + key);
    }).catch(function (e) {
      notice = box('bad', e.message || 'Something went wrong.');
      go('#/t/' + key);
    });
  }
  function undoLink() { return h('a', { href: '#/recent', text: 'Undo it under Recent changes' }); }

  function ask(title, text, yes, then, danger) {
    var d = h('dialog', { cls: 'lbne-dialog', 'aria-label': title }, h('h3', { text: title }), h('p', { text: text }),
      h('div', { cls: 'lbne-actions' },
        h('button', { cls: 'lbne-btn ' + (danger ? 'lbne-danger' : 'lbne-primary'), type: 'button', text: yes, onclick: function () { d.close(); then(); } }),
        h('button', { cls: 'lbne-btn', type: 'button', text: 'Cancel', onclick: function () { d.close(); } })));
    d.addEventListener('close', function () { d.remove(); });
    root.appendChild(d);
    d.showModal();
  }

  // ---------- form ----------
  function blank(t) {
    var v = {};
    t.fields.forEach(function (f) {
      v[f.name] = f.initial === 'today' ? S.today : f.initial != null ? f.initial : f.type === 'multi' ? [] : null;
      if (f.de) v[f.de] = null;
    });
    return v;
  }

  function withItem(key, id, then) {
    if (id === 'new') return then(null);
    var found = (items[key] || []).filter(function (x) { return x.id === id; })[0];
    if (found) return then(found);
    loading();
    call({ action: 'list', type: key }).then(function (d) {
      items[key] = d.items;
      found = d.items.filter(function (x) { return x.id === id; })[0];
      if (!found) throw { message: 'This item is no longer there.' };
      then(found);
    }).catch(fail);
  }

  function form(key, id, error) {
    var t = S.types[key];
    withItem(key, id, function (it) {
      var dk = key + '/' + id;
      var before = it ? it.values : blank(t);
      var kept = drafts[dk] && !same(drafts[dk], before);
      var v = drafts[dk] = drafts[dk] || copy(before);
      var form = h('form', { cls: 'lbne-form', novalidate: true, onsubmit: function (e) {
        e.preventDefault();
        var miss = t.fields.filter(function (f) { return empty(v[f.name]) && (f.required || (f.requiredIf && v[f.requiredIf.field] === f.requiredIf.value)); })[0];
        if (miss) return mark(form, miss.name, miss.type === 'photo' && form.querySelector('.lbne-crop') ? 'Press “Use this picture” first.' : miss.label + ' is missing.');
        go('#/t/' + key + '/' + id + '/preview');
      } });
      function draw() {
        form.textContent = '';
        t.fields.forEach(function (f) { form.appendChild(input(t, f, v, draw, !it)); });
        add(form, h('div', { cls: 'lbne-bar' }, h('button', { cls: 'lbne-btn lbne-primary', type: 'submit', text: 'Preview' })));
      }
      draw();
      screen(['#/t/' + key, t.label], it ? nameOf(t, it.values) : 'Add ' + an(t.one), [
        kept && !error && box('warn', 'These are changes you haven\'t saved yet.', h('button', { cls: 'lbne-btn lbne-small', type: 'button', text: 'Throw them away', onclick: function () { delete drafts[dk]; form_(key, id); } })),
        it && !it.published && box('info', 'This is hidden. Nobody sees it in the app.'),
        it && it.outdated && box('warn', 'The German is out of date, so German readers see the English.'),
        t.languageNote && h('p', { cls: 'lbne-help', text: t.languageNote }),
        t.outdatedCol && h('p', { cls: 'lbne-help', text: 'If you leave the German empty, German readers see the English.' }),
        form,
        it && h('div', { cls: 'lbne-more' },
          it.published
            ? h('button', { cls: 'lbne-btn', type: 'button', text: 'Hide from the app', onclick: function () { setState(key, it, 'hidden'); } })
            : null,
          h('button', { cls: 'lbne-btn lbne-danger', type: 'button', text: 'Remove', onclick: function () {
            ask('Remove “' + nameOf(t, it.values) + '”?', 'It disappears from the app and from this list. You can bring it back under Recent changes.', 'Remove', function () { setState(key, it, 'removed'); }, true);
          } })),
      ]);
      if (error) mark(form, error.field, error.message);
    });
  }
  var form_ = form;

  function mark(form, name, message) {
    Array.prototype.forEach.call(form.querySelectorAll('.lbne-error'), function (x) { x.remove(); });
    var el = name && form.querySelector('[data-field="' + name + '"]');
    var note = h('p', { cls: 'lbne-error', role: 'alert', text: message });
    if (!el) {
      form.insertBefore(note, form.firstChild);
      note.scrollIntoView({ block: 'center' });
      return;
    }
    el.appendChild(note);
    el.scrollIntoView({ block: 'center' });
    var c = el.querySelector('input,textarea,select');
    if (c) c.focus({ preventScroll: true });
  }

  var n = 0;
  function input(t, f, v, redraw, isNew) {
    var id = 'lbne-f' + ++n;
    var help = f.help && h('p', { cls: 'lbne-help', id: id + 'h', text: f.help });
    var props = { id: id, 'aria-describedby': f.help ? id + 'h' : null };
    var label = h('label', { for: id, text: f.label + (f.required ? '' : f.type === 'yesno' ? '' : ' (optional)') });

    if (f.type === 'photo') return photoInput(f, v, id, help);
    if (f.fixed && !isNew) return h('div', { cls: 'lbne-field', 'data-field': f.name }, h('strong', { text: f.label + ': ' }), show(f, v[f.name]));
    if (f.type === 'yesno') {
      return h('div', { cls: 'lbne-field', 'data-field': f.name }, h('label', { cls: 'lbne-check' },
        h('input', { type: 'checkbox', checked: v[f.name] === true, onchange: function (e) {
          v[f.name] = e.target.checked;
          if (f.name === 'all_day') redraw();
        } }), h('span', { text: f.label })), help);
    }
    if (f.type === 'multi') {
      var on = v[f.name] || [];
      var picks = h('div', { cls: 'lbne-picks' }, options(f).map(function (o) {
        return h('label', { cls: 'lbne-check' }, h('input', { type: 'checkbox', checked: on.indexOf(o.value) >= 0, onchange: function (e) {
          v[f.name] = (v[f.name] || []).filter(function (x) { return x !== o.value; }).concat(e.target.checked ? [o.value] : []);
        } }), h('span', { text: o.label }));
      }));
      return h('fieldset', { cls: 'lbne-field', 'data-field': f.name }, h('legend', { text: f.label }),
        options(f).length > 6 ? h('details', { open: on.length > 0 }, h('summary', { text: 'Choose' }), picks) : picks, help);
    }
    if (f.type === 'select' || f.type === 'unsure') {
      var opts = f.type === 'unsure' ? [{ value: 'true', label: 'Yes' }, { value: 'false', label: 'No' }] : options(f);
      var cur = v[f.name] == null ? '' : String(v[f.name]);
      if (cur && !opts.some(function (o) { return o.value === cur; })) opts = opts.concat([{ value: cur, label: cur }]);
      var sel = h('select', Object.assign(props, { onchange: function () {
        v[f.name] = sel.value === '' ? null : f.type === 'unsure' ? sel.value === 'true' : sel.value;
      } }));
      function fill(q) {
        sel.textContent = '';
        sel.appendChild(h('option', { value: '', text: f.type === 'unsure' ? 'Not sure' : f.required ? 'Choose…' : 'None' }));
        opts.filter(function (o) { return !q || o.value === v[f.name] || o.label.toLowerCase().indexOf(q) >= 0; })
          .forEach(function (o) { sel.appendChild(h('option', { value: o.value, text: o.label, selected: o.value === String(v[f.name] == null ? '' : v[f.name]) })); });
      }
      fill('');
      var find = opts.length > 40 && h('input', { type: 'search', placeholder: 'Type part of the name to shorten the list', 'aria-label': 'Search ' + f.label, oninput: function (e) { fill(e.target.value.trim().toLowerCase()); } });
      return h('div', { cls: 'lbne-field', 'data-field': f.name }, label, find, sel, help);
    }

    function control(name, p, max) {
      var count = f.type === 'long' && max ? h('span', { cls: 'lbne-left', 'aria-hidden': 'true' }) : null;
      var c = h(f.type === 'long' ? 'textarea' : 'input', Object.assign({
        maxlength: f.type === 'text' || f.type === 'long' ? max : null,
        rows: f.type === 'long' ? 5 : null,
        type: { text: 'text', pin: 'text', url: 'url', number: 'number', date: 'date', datetime: v.all_day ? 'date' : 'datetime-local' }[f.type] || null,
        inputmode: f.type === 'number' ? 'numeric' : null,
        placeholder: f.type === 'url' ? 'https://' : null,
        autocomplete: 'off',
      }, p));
      var val = v[name] == null ? '' : String(v[name]);
      c.value = f.type === 'datetime' && v.all_day ? val.slice(0, 10) : val;
      function left() { if (count) count.textContent = c.value.length + ' of ' + max; }
      c.addEventListener('input', function () {
        var x = c.value;
        // All-day events are stored as noon on the first day to 11:59 pm on the last.
        if (f.type === 'datetime' && v.all_day && x) x += name === 'ends_at' ? 'T23:59' : 'T12:00';
        v[name] = x === '' ? null : x;
        var err = c.closest('[data-field]').querySelector('.lbne-error');
        if (err) err.remove();
        left();
      });
      // Switching to all day keeps the date and drops the time.
      if (f.type === 'datetime' && v.all_day && val) v[name] = val.slice(0, 10) + (name === 'ends_at' ? 'T23:59' : 'T12:00');
      left();
      return [c, count];
    }
    var out = h('div', { cls: 'lbne-field' }, h('div', { 'data-field': f.name }, label, control(f.name, props, f.max), help));
    if (f.de) {
      out.appendChild(h('div', { cls: 'lbne-german', 'data-field': f.de }, h('label', { for: id + 'de', text: f.label + ' in German (optional)' }),
        control(f.de, { id: id + 'de', lang: 'de' }, f.deMax || f.max)));
    }
    return out;
  }

  // ---------- pictures ----------
  var SIDE = 1600;
  var MAX_BYTES = 500 * 1024;

  function photoInput(f, v, id, help) {
    var now = h('div');
    var crop = h('div');
    var wrap = h('div', { cls: 'lbne-field', 'data-field': f.name });
    function problem(text) {
      var old = wrap.querySelector('.lbne-error');
      if (old) old.remove();
      if (text) wrap.appendChild(h('p', { cls: 'lbne-error', role: 'alert', text: text }));
    }
    function current() {
      now.textContent = '';
      if (v[f.name]) now.appendChild(h('img', { cls: 'lbne-photo', src: S.photoBase + v[f.name].path, alt: 'The picture you chose' }));
    }
    var file = h('input', { type: 'file', id: id, accept: 'image/*', 'aria-describedby': id + 'h', onchange: function () {
      var chosen = file.files[0];
      crop.textContent = '';
      problem('');
      if (!chosen) return;
      var url = URL.createObjectURL(chosen);
      var img = new Image();
      img.onerror = function () { URL.revokeObjectURL(url); problem('This file can\'t be opened as a picture. Please use a JPG or PNG.'); };
      img.onload = function () {
        URL.revokeObjectURL(url);
        if (Math.min(img.naturalWidth, img.naturalHeight) < 400) return problem('This picture is too small and would look blurry. Please choose a larger one.');
        cropper(img);
      };
      img.src = url;
    } });
    function cropper(img) {
      var W = img.naturalWidth;
      var H = img.naturalHeight;
      // The app shows wide cards: keep 4:3 to 16:9 and cut the rest off.
      var shape = Math.min(16 / 9, Math.max(4 / 3, W / H));
      var w = Math.min(W, H * shape);
      var hh = w / shape;
      var scale = Math.min(1, SIDE / w);
      var canvas = h('canvas', { cls: 'lbne-photo', role: 'img', 'aria-label': 'How the picture will be cut' });
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(hh * scale);
      var at = 0.5;
      function draw() {
        var c = canvas.getContext('2d');
        c.fillStyle = '#fff';
        c.fillRect(0, 0, canvas.width, canvas.height);
        c.drawImage(img, (W - w) * at, (H - hh) * at, w, hh, 0, 0, canvas.width, canvas.height);
      }
      draw();
      var cut = W - w > 1 || H - hh > 1;
      var use = h('button', { cls: 'lbne-btn lbne-primary', type: 'button', text: 'Use this picture', onclick: function () {
        use.disabled = true;
        use.textContent = 'Uploading…';
        problem('');
        shrink(canvas, 0.86).then(function (data) {
          return call({ action: 'upload', type: 'photos', data: data });
        }).then(function (d) {
          v[f.name] = d.photo;
          crop.textContent = '';
          file.value = '';
          current();
        }).catch(function (e) {
          use.disabled = false;
          use.textContent = 'Use this picture';
          problem(e && !(e instanceof Error) && e.message || 'The picture couldn\'t be prepared. Please try another one.');
        });
      } });
      now.textContent = '';
      add(crop, h('div', { cls: 'lbne-crop' }, canvas,
        cut && h('label', null, 'Move the part you see', h('input', { type: 'range', min: 0, max: 100, value: 50, oninput: function (e) { at = e.target.value / 100; draw(); } })),
        use));
    }
    current();
    add(wrap, [h('label', { for: id, text: f.label }), now, file, crop, help]);
    return wrap;
  }

  /** Drawing the picture new drops everything hidden in the file, such as the location. */
  function shrink(canvas, quality) {
    return new Promise(function (done, stop) {
      canvas.toBlob(function (b) {
        if (!b) return stop(new Error('no picture'));
        if (b.size > MAX_BYTES && quality > 0.4) return shrink(canvas, quality - 0.08).then(done, stop);
        if (b.size > MAX_BYTES) return stop({ message: 'This picture is too detailed to make small enough. Please try another one.' });
        var r = new FileReader();
        r.onerror = stop;
        r.onload = function () { done(String(r.result).split(',')[1]); };
        r.readAsDataURL(b);
      }, 'image/jpeg', quality);
    });
  }

  // ---------- preview and publish ----------
  function preview(key, id) {
    var t = S.types[key];
    var dk = key + '/' + id;
    if (!drafts[dk]) return go('#/t/' + key + '/' + id);
    withItem(key, id, function (it) {
      var v = drafts[dk];
      var before = it && it.values;
      var pairs = t.fields.filter(function (f) { return f.de; });
      var hasGerman = pairs.some(function (f) { return !empty(v[f.de]); });
      // Same rule as germanLeftBehind() on the server.
      var behind = it && pairs.filter(function (f) { return !same(v[f.name], before[f.name]) && !empty(v[f.de]) && same(v[f.de], before[f.de]); });
      var germanTouched = it && pairs.some(function (f) { return !same(v[f.de], before[f.de]); });
      var stale = it && hasGerman && (behind.length > 0 || (it.outdated && !germanTouched));
      var germanOk = false;
      var lang = 'en';
      var card = h('div', { cls: 'lbne-card' });

      function pick(f) { return lang === 'de' && f.de && !empty(v[f.de]) && (!stale || germanOk) ? v[f.de] : v[f.name]; }
      function draw() {
        card.textContent = '';
        card.setAttribute('lang', lang);
        var title = field(t, t.titleField);
        t.fields.forEach(function (f) {
          if (f.type === 'photo' && v[f.name]) card.appendChild(h('img', { cls: 'lbne-photo', src: S.photoBase + v[f.name].path, alt: '' }));
        });
        card.appendChild(h('h3', { text: title.type === 'select' ? show(title, v[title.name]) : String(pick(title) || '') }));
        var facts = h('dl');
        t.fields.forEach(function (f) {
          var x = pick(f);
          if (f === title || f.type === 'photo' || f.internal || empty(x) || x === false) return;
          if (f.type === 'long') {
            add(card, [f.name === 'tip' && h('p', { cls: 'lbne-tiplabel', text: f.label })].concat(String(x).split('\n').filter(Boolean).map(function (p) { return h('p', { text: p }); })));
          } else add(facts, [h('dt', { text: f.label }), h('dd', { text: show(f, x, v) })]);
        });
        card.appendChild(facts);
      }
      function tab(l, text) {
        return h('button', { type: 'button', cls: 'lbne-tab', 'aria-pressed': String(l === lang), text: text, onclick: function (e) {
          lang = l;
          Array.prototype.forEach.call(e.target.parentNode.children, function (b) { b.setAttribute('aria-pressed', String(b === e.target)); });
          draw();
        } });
      }
      draw();

      var buttons = [];
      function save(publish) {
        buttons.forEach(function (b) { b.disabled = true; });
        buttons[publish ? 0 : 1].textContent = publish ? 'Publishing…' : 'Saving…';
        call({ action: 'save', type: key, id: it ? it.id : null, rev: it ? it.rev : null, values: v, publish: publish, germanOk: germanOk }).then(function (d) {
          delete drafts[dk];
          items[key] = null;
          if (d.lists) S.lists = d.lists;
          afterGuide(d.guide);
          var name = '“' + nameOf(t, d.item.values) + '”';
          notice = box('good', publish ? name + ' is published. ' + (t.soon ? 'The app can show it after its next update.' : 'People see it the next time their app loads.') : name + ' is saved and hidden. Nobody sees it in the app.', undoLink());
          go('#/t/' + key);
        }).catch(function (e) {
          if (e.field) {
            history.back();
            pending = { hash: '#/t/' + key + '/' + id, error: e };
          } else {
            notice = box('bad', e.message || 'Something went wrong.');
            preview(key, id);
          }
        });
      }
      buttons.push(h('button', { cls: 'lbne-btn lbne-primary', type: 'button', text: 'Publish to the app', onclick: function () { save(true); } }));
      buttons.push(h('button', { cls: 'lbne-btn', type: 'button', text: 'Save, but keep it hidden', onclick: function () {
        if (it && it.published) ask('Hide it from the app?', 'It is showing now. This saves your changes and takes it out of the app until you publish it.', 'Save and hide', function () { save(false); });
        else save(false);
      } }));

      screen(['#/t/' + key + '/' + id, 'Keep editing'], 'Check it before it goes out', [
        h('p', { cls: 'lbne-help', text: (t.soon ? 'The app can\'t show this until its next update. ' : '') + 'These are the words people will read. The app adds its own colors and photos.' }),
        pairs.length > 0 && h('div', { cls: 'lbne-tabs' }, tab('en', 'English readers'), tab('de', 'German readers')),
        card,
        pairs.length > 0 && !hasGerman && box('info', 'There is no German yet, so German readers see the English.'),
        stale && h('fieldset', { cls: 'lbne-box lbne-warn' }, h('legend', { text: 'You changed the English but not the German' }),
          [['Show German readers the English for now', false], ['The German still says the same thing, keep showing it', true]].map(function (o) {
            return h('label', { cls: 'lbne-check' }, h('input', { type: 'radio', name: 'lbne-german', checked: o[1] === false, onchange: function () { germanOk = o[1]; draw(); } }), h('span', { text: o[0] }));
          })),
        h('div', { cls: 'lbne-actions' }, buttons),
      ]);
    });
  }

  // ---------- recent changes ----------
  function recent() {
    loading();
    call({ action: 'recent' }).then(function (d) {
      d.changes.forEach(function (c) {
        var f = c.action !== 'reordered' && field(S.types[c.type], S.types[c.type].titleField);
        if (f && f.type === 'select') c.title = optionLabel(f, c.title);
      });
      var words = { added: 'Added', changed: 'Changed', published: 'Shown', hidden: 'Hidden', removed: 'Removed', reordered: 'New order' };
      screen(['#/', 'Start'], 'Recent changes', [
        h('p', { cls: 'lbne-lead', text: 'Undo puts an item back the way it was before that change.' }),
        d.changes.length ? null : h('p', { cls: 'lbne-help', text: 'No changes yet.' }),
        h('ul', { cls: 'lbne-list' }, d.changes.map(function (c) {
          return h('li', { cls: 'lbne-item' }, h('div', { cls: 'lbne-row' }, h('span', { cls: 'lbne-main' },
            h('strong', { text: words[c.action] + ': ' + c.title }), h('span', { text: S.types[c.type].label + ' · ' + niceDate(c.at) + (c.undone ? ' · undone' : '') }))),
          c.can_undo && h('button', { cls: 'lbne-btn lbne-small', type: 'button', text: 'Undo', 'aria-label': 'Undo: ' + words[c.action] + ' ' + c.title, onclick: function () {
            ask('Undo this change?', '“' + c.title + '” goes back to how it was before.' + (c.action === 'added' ? ' It was new, so it will be taken out.' : ''), 'Undo it', function () {
              loading();
              call({ action: 'undo', change: c.id }).then(function (r) {
                items[c.type] = null;
                drafts = {};
                afterGuide(r.guide);
                notice = box('good', 'Undone.');
                recent();
              }).catch(function (e) {
                notice = box('bad', e.message || 'Something went wrong.');
                recent();
              });
            });
          } }));
        })),
      ]);
    }).catch(fail);
  }

  // ---------- addresses ----------
  var pending = null;
  function route() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    var error = pending && pending.hash === location.hash ? pending.error : null;
    pending = null;
    if (p[0] === 'recent') return ready(recent);
    if (p[0] === 'order') {
      return ready(function () {
        if (!Object.prototype.hasOwnProperty.call(S.types, p[1]) || !S.types[p[1]].reorder) return go('#/');
        order(p[1], p[2] ? decodeURIComponent(p[2]) : null);
      });
    }
    if (p[0] === 't') {
      return ready(function () {
        if (!Object.prototype.hasOwnProperty.call(S.types, p[1])) return go('#/');
        if (!p[2]) list(p[1]);
        else if (p[3] === 'preview') preview(p[1], p[2]);
        else form(p[1], p[2], error);
      });
    }
    home();
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', function (e) {
    var open = Object.keys(drafts).some(function (k) {
      var i = k.indexOf('/');
      var it = (items[k.slice(0, i)] || []).filter(function (x) { return x.id === k.slice(i + 1); })[0];
      return !same(drafts[k], it ? it.values : blank(S.types[k.slice(0, i)]));
    });
    if (open) e.preventDefault();
  });
  route();
})();
