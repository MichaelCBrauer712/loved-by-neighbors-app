// Private editing page for app content. Only the website's own server calls
// this (WordPress plugin website/lbn-editor), after checking that Michael is
// signed in. Each request is signed with a key that never leaves the website;
// app_admin_keys holds the matching public key.
import postgres from 'npm:postgres@3.4.7';
import { type ContentType, TYPES } from './schema.ts';
import { clean, germanLeftBehind, InputError, type Row, toNaples } from './values.ts';

const sql = postgres(Deno.env.get('SUPABASE_DB_URL')!, { max: 2, prepare: false, idle_timeout: 20 });

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

async function signed(req: Request, body: string): Promise<boolean> {
  const ts = req.headers.get('x-lbn-time') ?? '';
  const sig = req.headers.get('x-lbn-signature') ?? '';
  if (!/^\d{10}$/.test(ts) || Math.abs(Date.now() / 1000 - Number(ts)) > 120 || !/^[A-Za-z0-9+/]{86}==$/.test(sig)) return false;
  const message = new TextEncoder().encode(`lbn-editor.${ts}.${body}`);
  const keys = await sql`select public_key from public.app_admin_keys where active`;
  for (const k of keys) {
    const key = await crypto.subtle.importKey('raw', bytes(k.public_key), 'Ed25519', false, ['verify']);
    if (await crypto.subtle.verify('Ed25519', key, bytes(sig), message)) return true;
  }
  return false;
}

// Table and column names below come only from schema.ts, never from the request.
const q = (name: string) => '"' + name.replace(/"/g, '') + '"';
const tbl = (t: ContentType) => 'public.' + q(t.table);

function columns(t: ContentType): string[] {
  const c = t.fields.flatMap((f) => (f.type === 'pin' ? ['lat', 'lng'] : f.de ? [f.name, f.de] : [f.name]));
  c.push('published');
  if (t.outdatedCol) c.push(t.outdatedCol);
  if (t.removedCol) c.push(t.removedCol);
  return c;
}

type Db = postgres.Sql | postgres.TransactionSql;

async function getRow(db: Db, t: ContentType, id: string, lock = false): Promise<{ row: Row; rev: string } | null> {
  const r = await db.unsafe(
    `select to_jsonb(t) as row, md5(to_jsonb(t)::text) as rev from ${tbl(t)} t where t.id::text = $1${lock ? ' for update' : ''}`,
    [id],
  );
  return r.length ? { row: r[0].row, rev: r[0].rev } : null;
}

async function updateRow(db: Db, t: ContentType, id: string, values: Row) {
  const set = Object.keys(values).map((c) => `${q(c)} = r.${q(c)}`);
  await db.unsafe(
    `update ${tbl(t)} t set ${set.join(', ')} from jsonb_populate_record(null::${tbl(t)}, $1::text::jsonb) r where t.id::text = $2`,
    [JSON.stringify(values), id],
  );
}

async function insertRow(db: Db, t: ContentType, values: Row): Promise<string> {
  const cols = Object.keys(values).map(q).join(', ');
  const r = await db.unsafe(
    `insert into ${tbl(t)} (${cols}) overriding system value select ${cols} from jsonb_populate_record(null::${tbl(t)}, $1::text::jsonb) returning id::text`,
    [JSON.stringify(values)],
  );
  return r[0].id;
}

async function log(db: Db, type: string, id: string, action: string, before: Row | null, after: Row | null) {
  const title = String((after ?? before)?.[TYPES[type].titleField] ?? '');
  await db.unsafe(
    'insert into public.app_content_history (type, row_id, title, action, before, after) values ($1, $2, $3, $4, $5::text::jsonb, $6::text::jsonb)',
    [type, id, title, action, before && JSON.stringify(before), after && JSON.stringify(after)] as string[],
  );
}

type Choice = { value: string; label: string };

async function lists(): Promise<Record<string, Choice[]>> {
  const [areas, areaSlugs, businesses] = await Promise.all([
    sql<Choice[]>`select id::text as value, name as label from public.areas order by name`,
    sql<Choice[]>`select slug as value, name as label from public.areas order by name`,
    sql<Choice[]>`select id::text as value, name || case when published then '' else ' (not published)' end as label from public.businesses order by name`,
  ]);
  return { areas: [...areas], areaSlugs: [...areaSlugs], businesses: [...businesses] };
}

/** Row as the form shows it: only the listed columns, times on a Naples clock. */
function forPage(t: ContentType, row: Row, rev: string, today: string) {
  const values: Row = {};
  for (const f of t.fields) {
    if (f.type === 'pin') {
      values[f.name] = row.lat == null || row.lng == null ? null : `${row.lat}, ${row.lng}`;
      continue;
    }
    values[f.name] = f.type === 'datetime' ? toNaples(row[f.name]) : row[f.name];
    if (f.type === 'select' && values[f.name] != null) values[f.name] = String(values[f.name]);
    if (f.de) values[f.de] = row[f.de];
  }
  const last = t.past?.map((c) => values[c]).find((v) => v != null);
  return {
    id: String(row.id),
    rev,
    values,
    published: row.published === true,
    outdated: t.outdatedCol ? row[t.outdatedCol] === true : false,
    past: last != null && String(last).slice(0, 10) < today,
  };
}

const conflict = () => new InputError('This was changed somewhere else since you opened it. Go back to the list and open it again.');

/** The app shows its built-in copy when a list comes back empty, so one item has to stay. */
async function keepOne(db: Db, t: ContentType, id: string) {
  if (!t.keepOne) return;
  const r = await db.unsafe(`select 1 from ${tbl(t)} where published and removed_at is null and id::text <> $1 limit 1`, [id]);
  if (!r.length) throw new InputError('This is the last one showing in this list, so it can\'t be hidden. Add or show another one first.');
}

const GUIDE_FILE = { bucket: 'app-content', name: 'guide/v1/current.bin' };

/** Sends the paid guide to the app as one locked file. The app thread's publish-guide function does the work. */
async function publishGuide(): Promise<{ ok: boolean; problem?: string }> {
  try {
    const res = await fetch(`${Deno.env.get('SUPABASE_URL')}/functions/v1/publish-guide`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''}` },
      body: '{}',
      signal: AbortSignal.timeout(20_000),
    });
    const out = await res.json().catch(() => ({}));
    if (res.ok && out.ok) return { ok: true };
    console.error('publish-guide', res.status, JSON.stringify(out).slice(0, 2000));
    const why = Array.isArray(out.errors) ? out.errors.slice(0, 3).map((e: unknown) => (typeof e === 'string' ? e : JSON.stringify(e))).join(' ') : '';
    return { ok: false, problem: why };
  } catch (e) {
    console.error('publish-guide', e);
    return { ok: false, problem: '' };
  }
}

/** True when a live paid item changed after the guide file was last written. */
async function guideWaiting(): Promise<boolean> {
  const paid = Object.keys(TYPES).filter((k) => TYPES[k].paid);
  const [r] = await sql`
    select exists (
      select 1 from public.app_content_history h
      where h.type in ${sql(paid)}
        and (coalesce((h.before->>'published')::boolean, false) or coalesce((h.after->>'published')::boolean, false))
        and coalesce(h.undone_at, h.at) > coalesce((select max(o.updated_at) from storage.objects o
          where o.bucket_id = ${GUIDE_FILE.bucket} and o.name = ${GUIDE_FILE.name}), '-infinity')
    ) as waiting`;
  return r.waiting;
}

async function newId(db: Db, t: ContentType, title: string): Promise<string> {
  let base = title.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50).replace(/-+$/, '');
  if (base.length < 2) base = 'item';
  for (let n = 1; n < 100; n++) {
    const id = n === 1 ? base : `${base}-${n}`;
    if (!(await getRow(db, t, id))) return id;
  }
  throw new InputError('There are too many items with this name.');
}

async function handle(body: Row): Promise<unknown> {
  const today = toNaples(new Date().toISOString())!.slice(0, 10);

  if (body.action === 'start') {
    const counts: Row = {};
    await Promise.all(Object.entries(TYPES).map(async ([k, t]) => {
      const r = await sql.unsafe(`select count(*) filter (where published)::int as live, count(*) filter (where not published)::int as hidden from ${tbl(t)}${t.removedCol ? ` where ${q(t.removedCol)} is null` : ''}`);
      counts[k] = r[0];
    }));
    return { types: TYPES, lists: await lists(), counts, today, guideWaiting: await guideWaiting() };
  }

  if (body.action === 'publishGuide') return { guide: await publishGuide() };

  if (body.action === 'recent') {
    const rows = await sql`
      select h.id::text, h.at, h.type, h.title, h.action,
        h.undone_at is not null as undone,
        h.undone_at is null and h.id = (select max(x.id) from public.app_content_history x
          where x.type = h.type and x.row_id = h.row_id and x.undone_at is null) as can_undo
      from public.app_content_history h order by h.id desc limit 60`;
    return { changes: rows.filter((r) => TYPES[r.type]).map((r) => ({ ...r, at: toNaples(r.at) })) };
  }

  if (body.action === 'undo') {
    if (!/^\d{1,15}$/.test(String(body.change))) throw new InputError('That change was not found.');
    const paid = await sql.begin(async (db) => {
      const [h] = await db.unsafe('select * from public.app_content_history where id = $1 for update', [String(body.change)]);
      const t = h && TYPES[h.type];
      if (!t) throw new InputError('That change was not found.');
      const [newer] = await db.unsafe('select 1 from public.app_content_history where type = $1 and row_id = $2 and undone_at is null and id > $3 limit 1', [h.type, h.row_id, h.id]);
      if (h.undone_at || newer) throw new InputError('This item was changed again after that. Undo the newest change first.');
      const now = await getRow(db, t, h.row_id, true);
      if (!h.before) {
        if (now?.row.published) await keepOne(db, t, h.row_id);
        if (now) await db.unsafe(`delete from ${tbl(t)} where id::text = $1`, [h.row_id]);
      } else if (now) {
        if (now.row.published && !h.before.published) await keepOne(db, t, h.row_id);
        await updateRow(db, t, h.row_id, Object.fromEntries(columns(t).map((c) => [c, h.before[c] ?? null])));
      } else {
        await insertRow(db, t, h.before);
      }
      await db.unsafe('update public.app_content_history set undone_at = now() where id = $1', [h.id]);
      return !!t.paid && (h.before?.published === true || h.after?.published === true);
    });
    return { ok: true, guide: paid ? await publishGuide() : undefined };
  }

  const key = String(body.type);
  const t = Object.hasOwn(TYPES, key) ? TYPES[key] : undefined;
  if (!t) throw new InputError('Unknown kind of content.');

  if (body.action === 'list') {
    const rows = await sql.unsafe(
      `select to_jsonb(t) as row, md5(to_jsonb(t)::text) as rev from ${tbl(t)} t${t.removedCol ? ` where ${q(t.removedCol)} is null` : ''} order by ${t.order}`,
    );
    return { items: rows.map((r) => forPage(t, r.row, r.rev, today)) };
  }

  const id = body.id == null ? null : String(body.id);

  if (body.action === 'save') {
    const all = await lists();
    const done = await sql.begin(async (db) => {
      const old = id == null ? null : await getRow(db, t, id, true);
      const values = clean(t, (body.values ?? {}) as Row, (l) => new Set((all[l] ?? []).map((o) => o.value)), old?.row);
      values.published = body.publish === true;
      let savedId: string;
      let before: Row | null = null;
      if (id == null) {
        if (t.sortCol) values[t.sortCol] = (await db.unsafe(`select coalesce(max(${q(t.sortCol)}), 0) + 1 as n from ${tbl(t)}`))[0].n;
        if (t.outdatedCol) values[t.outdatedCol] = false;
        if (t.idType === 'text') values.id = await newId(db, t, String(values[t.titleField]));
        savedId = await insertRow(db, t, values);
      } else {
        if (!old || (t.removedCol && old.row[t.removedCol])) throw new InputError('This item is no longer there.');
        if (old.rev !== body.rev) throw conflict();
        before = old.row;
        if (before.published && !values.published) await keepOne(db, t, id);
        if (t.outdatedCol) {
          const hasGerman = t.fields.some((f) => f.de && values[f.de] != null);
          const germanTouched = t.fields.some((f) => f.de && values[f.de] !== before![f.de]);
          values[t.outdatedCol] = hasGerman && body.germanOk !== true &&
            (germanLeftBehind(t, before, values) || (before[t.outdatedCol] === true && !germanTouched));
        }
        await updateRow(db, t, id, values);
        savedId = id;
      }
      const saved = (await getRow(db, t, savedId))!;
      await log(db, key, savedId, before ? 'changed' : 'added', before, saved.row);
      return { item: forPage(t, saved.row, saved.rev, today), live: before?.published === true || values.published };
    });
    return { item: done.item, guide: t.paid && done.live ? await publishGuide() : undefined };
  }

  if (body.action === 'state' && id != null) {
    const to = String(body.to);
    if (!['published', 'hidden', 'removed'].includes(to)) throw new InputError('Unknown action.');
    const done = await sql.begin(async (db) => {
      const old = await getRow(db, t, id, true);
      if (!old || (t.removedCol && old.row[t.removedCol])) throw new InputError('This item is no longer there.');
      if (old.rev !== body.rev) throw conflict();
      if (old.row.published && to !== 'published') await keepOne(db, t, id);
      if (to === 'removed') {
        if (t.removedCol) await updateRow(db, t, id, { published: false, [t.removedCol]: new Date().toISOString() });
        else await db.unsafe(`delete from ${tbl(t)} where id::text = $1`, [id]);
      } else {
        await updateRow(db, t, id, { published: to === 'published' });
      }
      const now = await getRow(db, t, id);
      await log(db, key, id, to, old.row, now?.row ?? null);
      return { item: to === 'removed' ? null : forPage(t, now!.row, now!.rev, today), live: old.row.published === true || to === 'published' };
    });
    return { item: done.item, guide: t.paid && done.live ? await publishGuide() : undefined };
  }

  throw new InputError('Unknown action.');
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'Not allowed.' }, 405);
  const text = await req.text();
  try {
    if (text.length > 100_000 || !(await signed(req, text))) return json({ error: 'not_connected' }, 401);
    return json(await handle(JSON.parse(text)));
  } catch (e) {
    if (e instanceof InputError) return json({ error: e.message, field: e.field }, 422);
    console.error(e);
    return json({ error: 'Something went wrong and nothing was saved. Please try again.' }, 500);
  }
});
