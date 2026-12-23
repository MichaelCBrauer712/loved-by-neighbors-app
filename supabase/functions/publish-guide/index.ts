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
  const [placeRows, tipRows, lingoRows, famousRows] = await Promise.all([
    load('guide_places'),
    load('guide_tips'),
    load('guide_lingo'),
    load('guide_famous'),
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
    c.text('who_de', 1, 70, true);
    c.text('bio', 10, 400);
    c.text('bio_de', 1, 500, true);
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
      source: r.source_url ? { name: r.source_name || r.source_url, url: r.source_url } : undefined,
    });
  });

  if (!places.length) errors.push('The guide needs at least one live place.');
  if (!tips.length) errors.push('The guide needs at least one live tip.');
  if (!lingo.length) errors.push('The guide needs at least one live lingo term.');
  if (!famous.length) errors.push('The guide needs at least one live famous neighbor.');
  const version = Date.now();
  return {
    errors,
    guide: { v: FORMAT, version, publishedAt: new Date(version).toISOString(), places, tips, lingo, famous },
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
