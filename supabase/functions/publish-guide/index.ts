// publish-guide: builds the paid Naples Visitor Guide from the guide_* tables,
// checks every item, encrypts it (AES-256-GCM) and writes it to Storage as
// app-content/guide/v1/current.bin (base64 of iv | ciphertext | tag). The file
// it replaces is kept as previous.bin, so a bad publish can be undone.
//
// Called by the private editing page (app-content-admin) with
//   Authorization: Bearer <SUPABASE_SERVICE_ROLE_KEY>
// Body {} publishes; {"rollback": true} puts previous.bin back.
// Replies { ok: true, version, counts } or { ok: false, errors: [...] }.
//
// Every phone downloads the same public file and decrypts it with the key in
// the app. The guide tables themselves are never readable with the public key.
import { createClient } from 'npm:@supabase/supabase-js@2';

const BUCKET = 'app-content';
const CURRENT = 'guide/v1/current.bin';
const PREVIOUS = 'guide/v1/previous.bin';
const FORMAT = 1;

const SECTIONS = ['beaches', 'on-water', 'must-see', 'arts', 'fine-dining', 'waterfront', 'dinner', 'lunch', 'desserts', 'locals', 'staples', 'florida-food', 'sports', 'shopping', 'day-trips', 'nearby', 'golf', 'nightlife', 'kids', 'spas', 'events', 'fishing', 'rainy-day'];
const GROUPS = ['The big three', 'More places to shop', 'Clothing', 'Jewelry & watches', 'Shoes', 'Boat rentals', 'Marco Island', 'Sanibel & Captiva', 'Everglades City'];
const ZONES = ['lee', 'bonita', 'north', 'midtown', 'downtown', 'east', 'marco', 'everglades', 'inland'];
const LINGO_GROUPS = ['people', 'season', 'places', 'nature', 'beach', 'food'];
const PRICES = ['$', '$$', '$$$', '$$$$'];
const ID = /^[a-z0-9-]{2,60}$/;
const HTML = /<\s*[a-z!\/?]/i;

// Version 9's checks (copied from src/data/liveGuide.ts checkGuide at 6f38608). It
// drops the whole file if any item fails these, so publish-guide runs them on
// the finished file before it goes live. Keep the two in step.
const FORMAT_APP = 1;
class Bad extends Error {}
const must = (ok: unknown, what: string) => {
  if (!ok) throw new Bad(what);
};
const str = (v: unknown, min: number, max: number) =>
  typeof v === 'string' && v.trim().length >= min && v.length <= max;
const optStr = (v: unknown, max: number) => v === undefined || str(v, 1, max);
const optHttps = (v: unknown) => v === undefined || (typeof v === 'string' && /^https:\/\/[^\s<>"]+$/i.test(v));
const obj = (v: unknown): v is Record<string, any> => !!v && typeof v === 'object' && !Array.isArray(v);
const list = (v: unknown) => (Array.isArray(v) ? v : []);

/** Checks the whole file. Throws on the first problem, so a bad file is never used. */
function appCheck(g: any) {
  must(obj(g) && g.v === FORMAT_APP && typeof g.version === 'number', 'format');
  for (const k of ['places', 'tips', 'lingo', 'famous']) must(Array.isArray(g[k]) && g[k].length > 0, k);
  for (const p of g.places) {
    must(obj(p) && ID.test(p.id) && SECTIONS.includes(p.section), 'place id/section');
    must(str(p.name, 2, 80) && str(p.area, 2, 60) && str(p.blurb, 10, 500) && str(p.mapQuery, 3, 150), 'place text');
    must(typeof p.tip === 'string' && p.tip.length <= 500, 'place tip');
    must(
      optHttps(p.website) && (p.price === undefined || PRICES.includes(p.price)) && optStr(p.badge, 40),
      'place extras',
    );
    must(p.since === undefined || Number.isInteger(p.since), 'place since');
    must(
      list(p.also).every((s) => SECTIONS.includes(s)),
      'place also',
    );
    must(p.zone === undefined || ZONES.includes(p.zone), 'place zone');
    must(
      p.at === undefined ||
        (Array.isArray(p.at) && p.at.length === 2 && p.at.every((n: unknown) => typeof n === 'number' && isFinite(n))),
      'place at',
    );
    must(obj(p.de) && optStr(p.de.name, 80) && optStr(p.de.area, 60) && optStr(p.de.blurb, 600), 'place de');
    must(optStr(p.de.tip, 600) && optStr(p.de.badge, 50), 'place de');
  }
  for (const t of g.tips) {
    must(obj(t) && ID.test(t.id) && /^[a-z0-9-]{2,40}$/.test(t.icon), 'tip id');
    must(str(t.title, 2, 60) && str(t.text, 10, 900) && obj(t.de), 'tip text');
    must(optStr(t.de.title, 70) && optStr(t.de.text, 1000), 'tip de');
  }
  for (const l of g.lingo) {
    must(obj(l) && ID.test(l.id) && LINGO_GROUPS.includes(l.group), 'lingo id');
    must(str(l.term, 1, 40) && optStr(l.say, 40) && str(l.text, 5, 400) && optStr(l.textDe, 500), 'lingo text');
  }
  for (const f of g.famous) {
    must(obj(f) && ID.test(f.id) && str(f.name, 2, 60) && str(f.who, 2, 60) && str(f.whoDe, 2, 70), 'famous');
    must(str(f.bio, 10, 400) && str(f.bioDe, 10, 500) && ['Naples', 'Marco Island'].includes(f.town), 'famous text');
    must(
      list(f.sources).every((s) => s === 'pc' || s === 'ndn'),
      'famous sources',
    );
    must(
      f.source === undefined || (obj(f.source) && str(f.source.name, 2, 100) && optHttps(f.source.url)),
      'famous src',
    );
    must(list(f.sources).length > 0 || f.source, 'famous needs a source');
  }
  return g;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

type Row = Record<string, any>;

/** Checks one item and returns plain-English problems, each naming the item. */
function checker(kind: string, row: Row, errors: string[]) {
  const label = `${kind} '${row.name ?? row.title ?? row.term ?? row.id}'`;
  const fail = (msg: string) => errors.push(`${label}: ${msg}`);
  return {
    text(field: string, min: number, max: number, optional = false) {
      const v = row[field];
      if (v == null || (optional && v === '')) {
        if (!optional && min > 0) fail(`${field} is missing`);
        return;
      }
      if (typeof v !== 'string') return fail(`${field} must be text`);
      if (v.trim().length < min) fail(`${field} is too short (at least ${min} characters)`);
      if (v.length > max) fail(`${field} is too long (at most ${max} characters)`);
      if (HTML.test(v)) fail(`${field} can't contain HTML or code`);
    },
    https(field: string) {
      const v = row[field];
      if (v == null || v === '') return;
      if (typeof v !== 'string' || !/^https:\/\/[^\s<>"]+$/i.test(v)) fail(`${field} must start with https://`);
    },
    oneOf(field: string, list: string[], optional = false) {
      const v = row[field];
      if (v == null && optional) return;
      if (!list.includes(v)) fail(`${field} "${v ?? ''}" isn't one of the allowed values`);
    },
    id() {
      if (typeof row.id !== 'string' || !ID.test(row.id)) fail('the id must be 2 to 60 lowercase letters, digits or dashes');
    },
  };
}

const deOk = (r: Row) => !r.de_outdated;
const deText = (r: Row, field: string) =>
  deOk(r) && typeof r[field] === 'string' && r[field].trim() ? r[field].trim() : undefined;
const hostOf = (u: string) => {
  try {
    return new URL(u).hostname || 'Source';
  } catch {
    return 'Source';
  }
};
const clean = <T extends Row>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as T;

async function build(db: ReturnType<typeof createClient>) {
  const load = async (table: string) => {
    const { data, error } = await db
      .from(table)
      .select('*')
      .eq('published', true)
      .is('removed_at', null)
      .order('sort')
      .order('id');
    if (error) throw new Error(`Couldn't read ${table}: ${error.message}`);
    return (data ?? []) as Row[];
  };
  const [placeRows, tipRows, lingoRows, famousRows, fishRows, pointRows, itinRows, stopRows, photoRows] =
    await Promise.all([
      load('guide_places'),
      load('guide_tips'),
      load('guide_lingo'),
      load('guide_famous'),
      load('guide_fish'),
      load('guide_fishing_points'),
      load('guide_itineraries'),
      load('guide_itinerary_stops'),
      load('guide_photos'),
    ]);
  const errors: string[] = [];

  const places = placeRows.map((r) => {
    const c = checker('Place', r, errors);
    c.id();
    c.oneOf('section', SECTIONS);
    c.text('name', 2, 80);
    c.text('name_de', 1, 80, true);
    c.text('area', 2, 60);
    c.text('area_de', 1, 60, true);
    c.text('blurb', 10, 500);
    c.text('blurb_de', 1, 600, true);
    c.text('tip', 0, 500, true);
    c.text('tip_de', 1, 600, true);
    c.text('map_query', 3, 150);
    c.https('website');
    c.oneOf('price', PRICES, true);
    c.text('badge', 1, 40, true);
    c.text('badge_de', 1, 50, true);
    c.oneOf('group_name', GROUPS, true);
    c.oneOf('zone', ZONES, true);
    for (const s of r.also ?? []) if (!SECTIONS.includes(s)) errors.push(`Place '${r.name}': "${s}" isn't a guide section`);
    const at = typeof r.lat === 'number' && typeof r.lng === 'number' ? [r.lat, r.lng] : undefined;
    return clean({
      id: r.id,
      section: r.section,
      name: r.name,
      area: r.area,
      blurb: r.blurb,
      tip: r.tip ?? '',
      mapQuery: r.map_query,
      website: r.website || undefined,
      price: r.price ?? undefined,
      badge: r.badge || undefined,
      since: Number.isInteger(r.since) ? r.since : undefined,
      also: r.also?.length ? r.also : undefined,
      waterfront: r.waterfront ? true : undefined,
      group: r.group_name ?? undefined,
      zone: r.zone ?? undefined,
      votes: Number.isInteger(r.neighbor_votes) && r.neighbor_votes > 0 ? r.neighbor_votes : undefined,
      at,
      de: clean({
        name: deText(r, 'name_de'),
        area: deText(r, 'area_de'),
        blurb: deText(r, 'blurb_de'),
        tip: deText(r, 'tip_de'),
        badge: deText(r, 'badge_de'),
      }),
    });
  });

  const tips = tipRows.map((r) => {
    const c = checker('Tip', r, errors);
    c.id();
    if (typeof r.icon !== 'string' || !/^[a-z0-9-]{2,40}$/.test(r.icon)) errors.push(`Tip '${r.title}': the icon name isn't valid`);
    c.text('title', 2, 60);
    c.text('title_de', 1, 70, true);
    c.text('text', 10, 900);
    c.text('text_de', 1, 1000, true);
    return clean({
      id: r.id,
      icon: r.icon,
      title: r.title,
      text: r.text,
      de: clean({ title: deText(r, 'title_de'), text: deText(r, 'text_de') }),
    });
  });

  const lingo = lingoRows.map((r) => {
    const c = checker('Lingo', r, errors);
    c.id();
    c.oneOf('group_key', LINGO_GROUPS);
    c.text('term', 1, 40);
    c.text('say', 1, 40, true);
    c.text('text', 5, 400);
    c.text('text_de', 1, 500, true);
    return clean({
      id: r.id,
      group: r.group_key,
      term: r.term,
      say: r.say || undefined,
      text: r.text,
      textDe: deText(r, 'text_de'),
    });
  });

  const famous = famousRows.map((r) => {
    const c = checker('Famous neighbor', r, errors);
    c.id();
    c.text('name', 2, 60);
    c.text('who', 2, 60);
    c.text('who_de', 2, 70, true);
    c.text('bio', 10, 400);
    c.text('bio_de', 10, 500, true);
    c.oneOf('town', ['Naples', 'Marco Island']);
    c.text('source_name', 2, 100, true);
    c.https('source_url');
    const sources = (r.sources ?? []).filter((s: string) => s === 'pc' || s === 'ndn');
    if (!sources.length && !r.source_url) errors.push(`Famous neighbor '${r.name}': needs a source`);
    return clean({
      id: r.id,
      name: r.name,
      who: r.who,
      whoDe: deText(r, 'who_de') ?? r.who,
      bio: r.bio,
      bioDe: deText(r, 'bio_de') ?? r.bio,
      town: r.town,
      past: r.past ? true : undefined,
      partTime: r.part_time ? true : undefined,
      sources,
      source: r.source_url ? { name: (r.source_name || hostOf(r.source_url)).slice(0, 100), url: r.source_url } : undefined,
    });
  });

  // ---------- added after launch; version 9 ignores these keys ----------
  const fish = fishRows.map((r) => {
    const c = checker('Fish', r, errors);
    c.id();
    c.text('name', 2, 40);
    c.text('name_de', 1, 50, true);
    c.text('season', 2, 60);
    c.text('season_de', 1, 70, true);
    c.text('text', 10, 400);
    c.text('text_de', 1, 480, true);
    return {
      id: r.id,
      name: r.name,
      season: r.season,
      text: r.text,
      de: clean({ name: deText(r, 'name_de'), season: deText(r, 'season_de'), text: deText(r, 'text_de') }),
    };
  });

  const fishingPoints = pointRows.map((r) => {
    const c = checker('Fishing note', { ...r, name: String(r.text ?? '').slice(0, 40) + '…' }, errors);
    c.id();
    c.oneOf('box', ['rules', 'license']);
    c.text('text', 10, 400);
    c.text('text_de', 1, 480, true);
    c.https('source_url');
    if (!r.source_url) errors.push(`Fishing note '${String(r.text ?? '').slice(0, 40)}…': needs an official source link`);
    return clean({
      id: r.id,
      box: r.box,
      text: r.text,
      textDe: deText(r, 'text_de'),
      source: r.source_url,
      checkedOn: String(r.checked_on),
    });
  });
  if (fishingPoints.length) {
    for (const box of ['rules', 'license'])
      if (!fishingPoints.some((p) => p.box === box))
        errors.push(`The fishing ${box === 'rules' ? '"Before you fish"' : 'license'} box needs at least one live note.`);
  }

  const placeIds = new Set(places.map((p) => p.id));
  const itineraries = itinRows
    .map((r) => {
      const c = checker('Itinerary', r, errors);
      c.id();
      if (typeof r.icon !== 'string' || !/^[a-z0-9-]{2,40}$/.test(r.icon)) errors.push(`Itinerary '${r.title}': the icon name isn't valid`);
      c.text('title', 2, 60);
      c.text('title_de', 1, 70, true);
      c.text('length', 2, 40);
      c.text('length_de', 1, 50, true);
      c.text('intro', 10, 300);
      c.text('intro_de', 1, 360, true);
      const steps = stopRows
        .filter((st) => st.itinerary_id === r.id)
        .map((st) => {
          const sc = checker(`Stop in '${r.title}'`, { ...st, name: st.time }, errors);
          sc.text('time', 1, 30);
          sc.text('time_de', 1, 40, true);
          sc.text('text', 5, 300);
          sc.text('text_de', 1, 360, true);
          // A stop whose place is hidden or removed still shows, without its map link.
          return clean({
            time: st.time,
            text: st.text,
            placeId: st.place_id && placeIds.has(st.place_id) ? st.place_id : undefined,
            de: clean({ time: deText(st, 'time_de'), text: deText(st, 'text_de') }),
          });
        });
      return {
        id: r.id,
        title: r.title,
        icon: r.icon,
        length: r.length,
        intro: r.intro,
        de: clean({ title: deText(r, 'title_de'), length: deText(r, 'length_de'), intro: deText(r, 'intro_de') }),
        steps,
      };
    })
    .filter((it) => it.steps.length > 0);

  const photoBase = `${Deno.env.get('SUPABASE_URL')}/storage/v1/object/public/${BUCKET}/`;
  const photos: Record<string, unknown> = {};
  for (const r of photoRows) {
    const c = checker('Photo', { ...r, name: r.id }, errors);
    c.text('credit', 2, 120);
    c.text('credit_de', 1, 140, true);
    if (!/^photos\/[a-z0-9-]{2,80}\.jpg$/.test(r.path ?? '')) errors.push(`Photo '${r.id}': the file path isn't valid`);
    if (!['own', 'permission', 'license'].includes(r.rights)) errors.push(`Photo '${r.id}': say who took it`);
    photos[r.id] = clean({
      url: photoBase + r.path,
      credit: r.credit,
      creditDe: deText(r, 'credit_de'),
      w: r.width,
      h: r.height,
    });
  }

  if (!places.length) errors.push('The guide needs at least one live place.');
  if (!tips.length) errors.push('The guide needs at least one live tip.');
  if (!lingo.length) errors.push('The guide needs at least one live lingo term.');
  if (!famous.length) errors.push('The guide needs at least one live famous neighbor.');
  const version = Date.now();
  return {
    errors,
    guide: clean({
      v: FORMAT,
      version,
      publishedAt: new Date(version).toISOString(),
      places,
      tips,
      lingo,
      famous,
      // Left out when empty, so the app keeps its bundled copy of that part.
      fish: fish.length ? fish : undefined,
      fishingPoints: fishingPoints.length ? fishingPoints : undefined,
      itineraries: itineraries.length ? itineraries : undefined,
      photos: Object.keys(photos).length ? photos : undefined,
    }),
  };
}

const b64 = (bytes: Uint8Array) => {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
};
const unb64 = (s: string) => Uint8Array.from(atob(s.trim()), (ch) => ch.charCodeAt(0));

async function aesKey(db: ReturnType<typeof createClient>) {
  const { data, error } = await db.rpc('guide_publish_key');
  if (error || typeof data !== 'string') throw new Error("Couldn't read the guide key.");
  return crypto.subtle.importKey('raw', unb64(data), 'AES-GCM', false, ['encrypt', 'decrypt']);
}

async function seal(key: CryptoKey, plain: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const out = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(plain)));
  const all = new Uint8Array(iv.length + out.length);
  all.set(iv);
  all.set(out, iv.length);
  return b64(all);
}

async function open(key: CryptoKey, text: string) {
  const all = unb64(text);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.subarray(0, 12) }, key, all.subarray(12));
  return JSON.parse(new TextDecoder().decode(plain));
}

async function readFile(db: ReturnType<typeof createClient>, path: string) {
  const { data, error } = await db.storage.from(BUCKET).download(path);
  if (error || !data) return null;
  return await data.text();
}

async function writeFile(db: ReturnType<typeof createClient>, path: string, text: string) {
  const { error } = await db.storage
    .from(BUCKET)
    .upload(path, new Blob([text], { type: 'text/plain' }), { upsert: true, contentType: 'text/plain', cacheControl: '60' });
  if (error) throw new Error(`Couldn't save ${path}: ${error.message}`);
}

const countsOf = (g: any) => ({
  places: g.places?.length ?? 0,
  tips: g.tips?.length ?? 0,
  lingo: g.lingo?.length ?? 0,
  famous: g.famous?.length ?? 0,
  fish: g.fish?.length ?? 0,
  fishingPoints: g.fishingPoints?.length ?? 0,
  itineraries: g.itineraries?.length ?? 0,
  photos: g.photos ? Object.keys(g.photos).length : 0,
});

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ ok: false, errors: ['Use POST.'] }, 405);
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  const auth = req.headers.get('Authorization') ?? '';
  if (!serviceKey) return json({ ok: false, errors: ['Not set up.'] }, 500);
  const db = createClient(Deno.env.get('SUPABASE_URL')!, serviceKey, { auth: { persistSession: false } });
  // Allowed: the service role key (the editing page), or the publish token kept
  // in the database's private schema (for publishing from SQL with pg_net).
  let allowed = auth === `Bearer ${serviceKey}`;
  if (!allowed && auth.startsWith('Bearer ') && auth.length > 40) {
    const { data } = await db.rpc('guide_publish_token');
    allowed = typeof data === 'string' && data.length >= 32 && auth === `Bearer ${data}`;
  }
  if (!allowed) return json({ ok: false, errors: ['Not allowed.'] }, 401);

  let body: Row = {};
  try {
    body = (await req.json()) ?? {};
  } catch {
    body = {};
  }

  try {
    const key = await aesKey(db);

    if (body.rollback === true) {
      const prev = await readFile(db, PREVIOUS);
      if (!prev) return json({ ok: false, errors: ['There is no earlier version to go back to.'] });
      let guide;
      try {
        guide = await open(key, prev);
      } catch {
        return json({ ok: false, errors: ['The earlier version could not be read, so nothing was changed.'] });
      }
      if (guide?.v !== FORMAT) return json({ ok: false, errors: ['The earlier version is in an old format, so nothing was changed.'] });
      const cur = await readFile(db, CURRENT);
      await writeFile(db, CURRENT, prev);
      if (cur) await writeFile(db, PREVIOUS, cur);
      return json({ ok: true, version: guide.version, counts: countsOf(guide), rolledBack: true });
    }

    const { errors, guide } = await build(db);
    if (errors.length) return json({ ok: false, errors });
    try {
      appCheck(JSON.parse(JSON.stringify(guide)));
    } catch (e) {
      return json({ ok: false, errors: [`The app would not accept this guide (${e instanceof Error ? e.message : 'check failed'}). Nothing was published.`] });
    }
    const sealed = await seal(key, JSON.stringify(guide));
    // Check the new file opens before it goes live.
    const check = await open(key, sealed);
    if (check.version !== guide.version) throw new Error('The new file did not check out.');
    const cur = await readFile(db, CURRENT);
    if (cur) await writeFile(db, PREVIOUS, cur);
    await writeFile(db, CURRENT, sealed);
    return json({ ok: true, version: guide.version, counts: countsOf(guide) });
  } catch (e) {
    return json({ ok: false, errors: [e instanceof Error ? e.message : 'Publishing failed.'] }, 500);
  }
});
