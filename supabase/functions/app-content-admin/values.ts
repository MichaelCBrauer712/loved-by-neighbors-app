// Checks and conversions for what comes in from the editing page.
import type { ContentType, Field } from './schema.ts';

export type Row = Record<string, unknown>;

/** A problem the person can fix, shown next to the field. */
export class InputError extends Error {
  field?: string;
  constructor(message: string, field?: string) {
    super(message);
    this.field = field;
  }
}

const TZ = 'America/New_York';
const parts = new Intl.DateTimeFormat('en-CA', {
  timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

/** '2027-01-07T19:00' on a Naples clock, from a stored time. */
export function toNaples(value: unknown): string | null {
  if (value == null) return null;
  const d = new Date(String(value));
  if (isNaN(+d)) return null;
  const p = Object.fromEntries(parts.formatToParts(d).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

/** The stored time for a Naples clock time, correct on both sides of a clock change. */
export function fromNaples(local: string): string {
  const wanted = Date.parse(local + 'Z');
  let t = wanted;
  for (let i = 0; i < 2; i++) t += wanted - Date.parse(toNaples(new Date(t).toISOString()) + 'Z');
  return new Date(t).toISOString();
}

const realDate = (s: string) => {
  const d = new Date(s + 'T00:00:00Z');
  return !isNaN(+d) && d.toISOString().slice(0, 10) === s;
};

function cleanText(v: unknown, f: Field, label: string, field: string, max = f.max): string | null {
  if (v == null) return null;
  if (typeof v !== 'string') throw new InputError(`${label}: please type text.`, field);
  let s = v.normalize('NFC').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b\u202a-\u202e\u2066-\u2069\ufeff]/g, '');
  s = f.type === 'long' ? s.replace(/[ \u00a0]+\n/g, '\n').replace(/\n{3,}/g, '\n\n') : s.replace(/\s+/g, ' ');
  s = s.trim();
  if (!s) return null;
  if (/<\/?[a-z!]/i.test(s)) throw new InputError(`${label}: plain text only, please. Take out anything in < > brackets.`, field);
  if (max && s.length > max) throw new InputError(`${label} is too long: ${s.length} characters, and the limit is ${max}.`, field);
  if (field === f.name && f.min && s.length < f.min) throw new InputError(`${label} is too short. Please write at least ${f.min} characters.`, field);
  return s;
}

/** Payment services, link shorteners (they hide where a link goes), and our own website except for the pages without plans, prices or checkout. */
function paysSomewhere(u: URL): boolean {
  const host = u.hostname.replace(/\.$/, '');
  if (/(^|\.)(stripe\.com|paypal\.(com|me)|venmo\.com|cash\.app|square\.link|squareup\.com|gumroad\.com|patreon\.com|buymeacoffee\.com|ko-fi\.com)$/.test(host)) return true;
  if (/(^|\.)(bit\.ly|tinyurl\.com|t\.co|goo\.gl|ow\.ly|is\.gd|buff\.ly|rebrand\.ly|cutt\.ly|shorturl\.at|t\.ly|rb\.gy|linktr\.ee|lnkd\.in)$/.test(host)) return true;
  return /(^|\.)lovedbyneighbors\.com$/.test(host) && !/^\/(naples-events|naples-deals|places-to-stay|privacy)\/?$/.test(u.pathname);
}

function cleanOne(f: Field, v: unknown, allowed: (list: string) => Set<string>): unknown {
  const bad = (m: string) => new InputError(`${f.label}: ${m}`, f.name);
  if (f.type === 'yesno') return v === true;
  if (f.type === 'unsure') return typeof v === 'boolean' ? v : null;
  if (v == null || v === '' || (Array.isArray(v) && !v.length)) return f.type === 'multi' ? [] : null;
  const choices = () => (typeof f.options === 'string' ? allowed(f.options) : new Set((f.options ?? []).map((o) => o.value)));
  switch (f.type) {
    case 'text':
    case 'long':
      return cleanText(v, f, f.label, f.name);
    case 'select': {
      if (!choices().has(String(v))) throw bad('please pick one from the list.');
      return f.numeric ? Number(v) : String(v);
    }
    case 'multi': {
      const set = choices();
      if (!Array.isArray(v) || v.some((x) => !set.has(String(x)))) throw bad('please pick from the list.');
      return [...new Set(v.map(String))];
    }
    case 'url': {
      const s = String(v).trim();
      let u: URL;
      try {
        u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(s) ? s : 'https://' + s);
      } catch {
        throw bad('this doesn\'t look like a web address.');
      }
      if (u.protocol !== 'https:') throw bad('the address must start with https://');
      if (u.username || u.password || !/^[^.]+(\.[^.]+)+$/.test(u.hostname) || u.href.length > (f.max ?? 500)) throw bad('this doesn\'t look like a web address.');
      if (f.noPay && paysSomewhere(u)) throw bad('please use the full address of an official page. The app may not send people to a page where they can pay, or to your plans and prices. On your own website, only the events, deals, places to stay and privacy pages work here.');
      return u.href;
    }
    case 'date':
      if (typeof v !== 'string' || !/^20\d\d-\d\d-\d\d$/.test(v) || !realDate(v)) throw bad('please pick a date.');
      return v;
    case 'datetime':
      if (typeof v !== 'string' || !/^20\d\d-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d$/.test(v) || !realDate(v.slice(0, 10))) throw bad('please pick a date and time.');
      return fromNaples(v);
    case 'number': {
      const n = typeof v === 'number' ? v : Number(String(v).replace(',', '.'));
      if (!Number.isFinite(n) || (f.whole && !Number.isInteger(n)) || (f.min != null && n < f.min) || (f.max != null && n > f.max)) throw bad(`please enter a number${f.min != null && f.max != null ? ` from ${f.min} to ${f.max}` : ''}.`);
      return n;
    }
  }
}

/** lat and lng from "26.1419, -81.7914" or a Google Maps link. Southwest Florida only, to catch swapped or mistyped numbers. */
function cleanPin(f: Field, v: unknown): { lat: number | null; lng: number | null } {
  const s = v == null ? '' : String(v).trim();
  if (!s) return { lat: null, lng: null };
  const n = '(-?\\d{1,3}(?:\\.\\d+)?)';
  const m = s.match(new RegExp(`^\\(?${n}\\s*[, ]\\s*${n}\\)?$`)) ?? s.match(new RegExp(`!3d${n}!4d${n}`)) ?? s.match(new RegExp(`[@=]${n},${n}`));
  if (!m) throw new InputError(`${f.label}: please paste the two numbers from Google Maps, like 26.1419, -81.7914.`, f.name);
  const lat = Number(m[1]);
  const lng = Number(m[2]);
  if (lat < 24.4 || lat > 27.5 || lng < -83 || lng > -80) throw new InputError(`${f.label}: that spot is not in Southwest Florida. The numbers should look like 26.1419, -81.7914.`, f.name);
  return { lat, lng };
}

/** An uploaded picture, as action upload returned it. */
function cleanPhoto(f: Field, v: unknown): { path: string | null; width: number | null; height: number | null } {
  if (v == null) return { path: null, width: null, height: null };
  const { path, width, height } = v as Row;
  const size = (n: unknown) => Number.isInteger(n) && (n as number) > 0 && (n as number) <= PHOTO.side;
  if (typeof path !== 'string' || !/^photos\/[a-z0-9-]{1,80}\.jpg$/.test(path) || !size(width) || !size(height)) throw new InputError(`${f.label}: please choose the picture again.`, f.name);
  return { path, width: width as number, height: height as number };
}

export const PHOTO = { side: 1600, bytes: 600 * 1024 };

/** Width and height of a JPEG that is safe to publish. The page shrinks and re-encodes pictures first, so anything else is refused. */
export function readJpeg(b: Uint8Array): { width: number; height: number } {
  const no = () => new InputError('This picture couldn\'t be used. Please choose it again, or try another one.', 'photo');
  if (b.length > PHOTO.bytes) throw new InputError('This picture is too big.', 'photo');
  if (b[0] !== 0xff || b[1] !== 0xd8 || b[b.length - 2] !== 0xff || b[b.length - 1] !== 0xd9) throw no();
  let size: { width: number; height: number } | null = null;
  for (let i = 2; i + 9 < b.length;) {
    if (b[i] !== 0xff) throw no();
    const kind = b[i + 1];
    if (kind === 0xda) break; // the picture itself starts here
    // EXIF, XMP, IPTC and comments can say where a photo was taken and by whom.
    // A browser canvas only writes E0 (JFIF), E2 (color) and EE (Adobe).
    if (kind === 0xfe || (kind >= 0xe0 && kind <= 0xef && kind !== 0xe0 && kind !== 0xe2 && kind !== 0xee)) throw new InputError('This picture still has hidden details in it, such as where it was taken. Please choose it again.', 'photo');
    if (kind >= 0xc0 && kind <= 0xcf && kind !== 0xc4 && kind !== 0xc8 && kind !== 0xcc) size = { height: b[i + 5] * 256 + b[i + 6], width: b[i + 7] * 256 + b[i + 8] };
    i += 2 + b[i + 2] * 256 + b[i + 3];
  }
  if (!size || !size.width || !size.height || Math.max(size.width, size.height) > PHOTO.side) throw no();
  const shape = size.width / size.height;
  if (shape < 1.32 || shape > 1.79) throw new InputError('The picture has to be wide: between 4:3 and 16:9.', 'photo');
  return size;
}

/** Turns the form's values into columns. Throws InputError on the first problem. */
export function clean(type: ContentType, input: Row, allowed: (list: string) => Set<string>, before: Row | null = null): Row {
  const out: Row = {};
  for (const f of type.fields) {
    if (f.type === 'pin') {
      Object.assign(out, cleanPin(f, input[f.name]));
      continue;
    }
    if (f.type === 'photo') {
      Object.assign(out, cleanPhoto(f, input[f.name]));
      if (f.required && !out.path) throw new InputError(`${f.label} is missing.`, f.name);
      continue;
    }
    // A choice that is no longer on the list may stay as it is.
    const same = f.type === 'select' && before?.[f.name] != null && String(before[f.name]) === String(input[f.name]);
    const v = same ? before![f.name] : cleanOne(f, input[f.name], allowed);
    if (f.required && (v == null || (Array.isArray(v) && !v.length))) throw new InputError(`${f.label} is missing.`, f.name);
    if (f.requiredIf && v == null && input[f.requiredIf.field] === f.requiredIf.value) throw new InputError(`${f.label} is missing.`, f.name);
    out[f.name] = v ?? (f.emptyText ? '' : f.emptyNow ? new Date().toISOString() : v);
    if (f.de) out[f.de] = cleanText(input[f.de], f, `${f.label} (German)`, f.de, f.deMax ?? f.max);
  }
  if (type.oneOf && type.oneOf.fields.every((c) => out[c] == null || (Array.isArray(out[c]) && !(out[c] as unknown[]).length))) {
    throw new InputError(type.oneOf.message, type.oneOf.fields[0]);
  }
  for (const [from, to] of [['starts_at', 'ends_at'], ['starts_on', 'ends_on']]) {
    if (out[from] && out[to] && String(out[to]) < String(out[from])) throw new InputError('The end is before the start.', to);
  }
  return out;
}

/** True when some English changed and its German, which exists, did not. */
export function germanLeftBehind(type: ContentType, before: Row, after: Row): boolean {
  return type.fields.some((f) => f.de && before[f.name] !== after[f.name] && after[f.de] != null && before[f.de] === after[f.de]);
}
