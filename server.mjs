// Runs the Room to Thrive worker on plain Node.js (Azure App Service).
// The D1 database is replaced by a local SQLite file (node:sqlite).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { DatabaseSync } from 'node:sqlite';
import worker from './worker.mjs';

const here = path.dirname(new URL(import.meta.url).pathname);
const onAzure = Boolean(process.env.WEBSITE_SITE_NAME);
const dbPath = process.env.DB_PATH || (onAzure ? '/home/data/room-to-thrive.db' : path.join(here, 'data', 'room-to-thrive.db'));
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
const sqlite = new DatabaseSync(dbPath);
sqlite.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON;');

// Apply drizzle migrations once each, in order.
sqlite.exec('CREATE TABLE IF NOT EXISTS _migrations (tag TEXT PRIMARY KEY, applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)');
const journal = JSON.parse(fs.readFileSync(path.join(here, 'drizzle/meta/_journal.json'), 'utf8'));
for (const { tag } of journal.entries) {
  if (sqlite.prepare('SELECT 1 FROM _migrations WHERE tag=?').get(tag)) continue;
  const sql = fs.readFileSync(path.join(here, 'drizzle', tag + '.sql'), 'utf8').replaceAll('--> statement-breakpoint', '');
  sqlite.exec('BEGIN');
  try { sqlite.exec(sql); sqlite.prepare('INSERT INTO _migrations (tag) VALUES (?)').run(tag); sqlite.exec('COMMIT'); }
  catch (e) { sqlite.exec('ROLLBACK'); throw new Error('Migration ' + tag + ' failed: ' + e.message); }
  console.log('Applied migration', tag);
}
// First start: load the published library entries.
if (sqlite.prepare('SELECT COUNT(*) AS n FROM entries').get().n === 0) {
  const seed = JSON.parse(fs.readFileSync(path.join(here, 'public-library-entries.json'), 'utf8'));
  const cols = sqlite.prepare('PRAGMA table_info(entries)').all().map(c => c.name);
  for (const row of seed) {
    const keys = Object.keys(row).filter(k => cols.includes(k));
    sqlite.prepare(`INSERT OR IGNORE INTO entries (${keys.join(',')}) VALUES (${keys.map(() => '?').join(',')})`).run(...keys.map(k => row[k] ?? null));
  }
  console.log('Loaded', seed.length, 'library entries');
}

// Minimal D1-compatible wrapper.
const toSql = v => v === undefined ? null : typeof v === 'boolean' ? (v ? 1 : 0) : v instanceof ArrayBuffer ? new Uint8Array(v) : v;
function statement(sql, args = []) {
  return {
    bind: (...a) => statement(sql, a.map(toSql)),
    async first(col) { const row = sqlite.prepare(sql).get(...args); if (!row) return null; return col ? row[col] ?? null : { ...row }; },
    async all() { const results = sqlite.prepare(sql).all(...args).map(r => ({ ...r })); return { results, success: true, meta: {} }; },
    async raw() { return sqlite.prepare(sql).all(...args).map(r => Object.values(r)); },
    async run() { const r = sqlite.prepare(sql).run(...args); return { success: true, results: [], meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } }; },
  };
}
const DB = {
  prepare: sql => statement(sql),
  async batch(stmts) { return Promise.all(stmts.map(s => s.run())); },
  async exec(sql) { sqlite.exec(sql); return { count: 1 }; },
};

const env = { DB };
for (const k of ['ADMIN_SETUP_CODE', 'DOCUMENT_KEY', 'EMAIL_FROM', 'EMAIL_REPLY_TO', 'OPENAI_API_KEY', 'RESEND_API_KEY']) if (process.env[k]) env[k] = process.env[k];
const ctx = { waitUntil: p => Promise.resolve(p).catch(e => console.error(e)), passThroughOnException() {} };

const server = http.createServer(async (req, res) => {
  try {
    // Self-hosted videos and posters for the /videos page (supports Range requests for phones and Safari).
    const media = /^\/media\/videos\/([a-z0-9-]+)\.(mp4|jpg)$/.exec((req.url || '').split('?')[0]);
    if (media && (req.method === 'GET' || req.method === 'HEAD')) {
      const file = path.join(here, 'media', 'videos', media[1] + '.' + media[2]);
      let stat; try { stat = fs.statSync(file); } catch { res.writeHead(404, { 'content-type': 'text/plain' }); res.end('Not found'); return; }
      const type = media[2] === 'mp4' ? 'video/mp4' : 'image/jpeg';
      const base = { 'content-type': type, 'accept-ranges': 'bytes', 'cache-control': 'public, max-age=604800', 'x-content-type-options': 'nosniff' };
      const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
      if (range && (range[1] || range[2])) {
        let start = range[1] ? Number(range[1]) : stat.size - Number(range[2]);
        let end = range[1] && range[2] ? Number(range[2]) : stat.size - 1;
        start = Math.max(0, start); end = Math.min(end, stat.size - 1);
        if (start > end) { res.writeHead(416, { 'content-range': `bytes */${stat.size}` }); res.end(); return; }
        res.writeHead(206, { ...base, 'content-range': `bytes ${start}-${end}/${stat.size}`, 'content-length': end - start + 1 });
        if (req.method === 'HEAD') res.end(); else fs.createReadStream(file, { start, end }).pipe(res);
        return;
      }
      res.writeHead(200, { ...base, 'content-length': stat.size });
      if (req.method === 'HEAD') res.end(); else fs.createReadStream(file).pipe(res);
      return;
    }
    const proto = (req.headers['x-forwarded-proto'] || (onAzure ? 'https' : 'http')).split(',')[0].trim();
    const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost';
    // Send visitors on the old azurewebsites.net address to the main domain.
    const canonical = process.env.CANONICAL_HOST;
    if (canonical && host !== canonical && host.endsWith('.azurewebsites.net')) {
      res.writeHead(301, { location: `https://${canonical}${req.url}` }); res.end(); return;
    }
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      // Never trust identity headers from the outside world.
      if (k.startsWith('oai-') || k === 'cf-connecting-ip') continue;
      headers.set(k, Array.isArray(v) ? v.join(', ') : v);
    }
    const ip = (req.headers['x-client-ip'] || String(req.headers['x-forwarded-for'] || '').split(',')[0] || req.socket.remoteAddress || '').trim().replace(/:\d+$/, '');
    if (ip) headers.set('CF-Connecting-IP', ip);
    const hasBody = !['GET', 'HEAD'].includes(req.method);
    const request = new Request(`${proto}://${host}${req.url}`, { method: req.method, headers, body: hasBody ? Readable.toWeb(req) : undefined, duplex: 'half' });
    const response = await worker.fetch(request, env, ctx);
    const out = {};
    response.headers.forEach((v, k) => { if (k !== 'set-cookie') out[k] = v; });
    const cookies = response.headers.getSetCookie?.() || [];
    if (cookies.length) out['set-cookie'] = cookies;
    res.writeHead(response.status, out);
    if (response.body && req.method !== 'HEAD') Readable.fromWeb(response.body).pipe(res); else res.end();
  } catch (e) {
    console.error(e);
    if (!res.headersSent) res.writeHead(500, { 'content-type': 'text/plain' });
    res.end('Server error');
  }
});

// Daily clean-up that the Cloudflare cron trigger used to run.
const daily = () => worker.scheduled?.({ cron: 'daily', scheduledTime: Date.now() }, env, ctx);
setTimeout(daily, 60_000); setInterval(daily, 24 * 60 * 60 * 1000);

const port = Number(process.env.PORT || 8080);
server.listen(port, () => console.log('Room to Thrive listening on', port, 'db', dbPath));
