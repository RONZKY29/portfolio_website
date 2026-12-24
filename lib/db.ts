/* Shared persistence layer for the automation hub.
   With DATABASE_URL (e.g. Neon via Vercel Storage): real Postgres, durable.
   Without it: an in-memory store per serverless instance — fully functional
   but ephemeral, and every API response says so (`durable: false`).
   Nothing here fabricates state: ephemeral mode is labeled, never hidden. */

import { Pool } from "pg";

type Row = Record<string, any>;

const g = globalThis as any;

/* ---------------- in-memory fallback ---------------- */
function memStore() {
  if (!g.__hubMem) {
    g.__hubMem = {
      runs: [] as Row[],
      events: [] as Row[],
      leads: [] as Row[],
      reports: [] as Row[],
      memory: [] as Row[],
      pipeline_runs: [] as Row[],
      cache: new Map<string, { v: any; t: number }>(),
    };
  }
  return g.__hubMem;
}

/* ---------------- postgres ---------------- */
function pool(): Pool | null {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) return null;
  if (!g.__hubPool) {
    const p = new Pool({ connectionString: url, max: 3, idleTimeoutMillis: 10000, ssl: { rejectUnauthorized: true } });
    // Neon drops idle clients; an unhandled Pool 'error' would crash the instance (#2)
    p.on("error", () => {});
    g.__hubPool = p;
  }
  return g.__hubPool as Pool;
}

const TABLES = new Set(["runs", "events", "leads", "reports", "memory", "pipeline_runs", "usage", "inquiries"]);
const keyOk = (k: string) => /^[a-z_]+$/.test(k);
function checkTable(t: string) {
  if (!TABLES.has(t)) throw new Error("bad table: " + t);
}

let ready: Promise<void> | null = null;
async function ensure(p: Pool) {
  if (!ready) {
    ready = (async () => {
      await p.query(`
        CREATE TABLE IF NOT EXISTS runs (
          id TEXT PRIMARY KEY, agent TEXT, task TEXT, status TEXT,
          mode TEXT, steps JSONB DEFAULT '[]', result TEXT,
          tokens_in INT DEFAULT 0, tokens_out INT DEFAULT 0,
          needs_approval BOOLEAN DEFAULT FALSE, approved BOOLEAN,
          approve_token TEXT,
          created TIMESTAMPTZ DEFAULT now(), updated TIMESTAMPTZ DEFAULT now());
        CREATE TABLE IF NOT EXISTS usage (
          k TEXT PRIMARY KEY, n BIGINT DEFAULT 0);
        CREATE TABLE IF NOT EXISTS events (
          id SERIAL PRIMARY KEY, app TEXT, type TEXT, payload JSONB,
          created TIMESTAMPTZ DEFAULT now());
        CREATE TABLE IF NOT EXISTS leads (
          id TEXT PRIMARY KEY, data JSONB, created TIMESTAMPTZ DEFAULT now());
        CREATE TABLE IF NOT EXISTS reports (
          id TEXT PRIMARY KEY, week TEXT, content TEXT, meta JSONB,
          created TIMESTAMPTZ DEFAULT now());
        CREATE TABLE IF NOT EXISTS memory (
          agent TEXT, k TEXT, v TEXT, updated TIMESTAMPTZ DEFAULT now(),
          PRIMARY KEY (agent, k));
        CREATE TABLE IF NOT EXISTS inquiries (
          id TEXT PRIMARY KEY, data JSONB, category TEXT,
          created TIMESTAMPTZ DEFAULT now());
        CREATE TABLE IF NOT EXISTS pipeline_runs (
          id TEXT PRIMARY KEY, kind TEXT, stats JSONB, checks JSONB,
          created TIMESTAMPTZ DEFAULT now());
      `);
    })().catch((e: any) => {
      ready = null; // #1: never poison the instance — retry next request
      if (e?.code !== "23505" && e?.code !== "42P07") throw e; // tolerate concurrent IF NOT EXISTS race
    });
  }
  return ready;
}

export function durable() {
  return !!(process.env.DATABASE_URL || process.env.POSTGRES_URL);
}

/* ---------------- unified API ---------------- */
export const db = {
  async insert(table: string, row: Row) {
    checkTable(table);
    const p = pool();
    if (!p) {
      const m = memStore();
      (m as any)[table] = (m as any)[table] || [];
      (m as any)[table].unshift({ ...row, created: row.created ?? new Date().toISOString() });
      (m as any)[table] = (m as any)[table].slice(0, 500);
      return;
    }
    await ensure(p);
    const keys = Object.keys(row);
    if (!keys.every(keyOk)) throw new Error("bad column key");
    const vals = keys.map((_, i) => `$${i + 1}`);
    await p.query(
      `INSERT INTO ${table} (${keys.join(",")}) VALUES (${vals.join(",")})`,
      keys.map((k) => (typeof row[k] === "object" && row[k] !== null ? JSON.stringify(row[k]) : row[k]))
    );
  },

  async update(table: string, id: string, patch: Row) {
    checkTable(table);
    const p = pool();
    if (!p) {
      const m = (memStore() as any)[table] || [];
      const r = m.find((x: Row) => x.id === id);
      if (r) Object.assign(r, patch, { updated: new Date().toISOString() });
      return;
    }
    await ensure(p);
    const keys = Object.keys(patch);
    if (!keys.every(keyOk)) throw new Error("bad column key");
    const sets = keys.map((k, i) => `${k} = $${i + 2}`);
    await p.query(
      `UPDATE ${table} SET ${sets.join(",")}, updated = now() WHERE id = $1`,
      [id, ...keys.map((k) => (typeof patch[k] === "object" && patch[k] !== null ? JSON.stringify(patch[k]) : patch[k]))]
    );
  },

  async list(table: string, limit = 40): Promise<Row[]> {
    checkTable(table);
    const p = pool();
    if (!p) return ((memStore() as any)[table] || []).slice(0, limit);
    await ensure(p);
    const r = await p.query(`SELECT * FROM ${table} ORDER BY created DESC LIMIT $1`, [limit]);
    return r.rows;
  },

  async get(table: string, id: string): Promise<Row | null> {
    checkTable(table);
    const p = pool();
    if (!p) return ((memStore() as any)[table] || []).find((x: Row) => x.id === id) ?? null;
    await ensure(p);
    const r = await p.query(`SELECT * FROM ${table} WHERE id = $1`, [id]);
    return r.rows[0] ?? null;
  },

  async memSet(agent: string, k: string, v: string) {
    const p = pool();
    if (!p) {
      const m = memStore().memory;
      const row = m.find((x: Row) => x.agent === agent && x.k === k);
      if (row) row.v = v;
      else m.unshift({ agent, k, v, updated: new Date().toISOString() });
      return;
    }
    await ensure(p);
    await p.query(
      `INSERT INTO memory (agent, k, v) VALUES ($1,$2,$3)
       ON CONFLICT (agent, k) DO UPDATE SET v = $3, updated = now()`,
      [agent, k, v]
    );
  },

  async memGet(agent: string): Promise<Row[]> {
    const p = pool();
    if (!p) return memStore().memory.filter((x: Row) => x.agent === agent).slice(0, 20);
    await ensure(p);
    const r = await p.query(`SELECT * FROM memory WHERE agent = $1 ORDER BY updated DESC LIMIT 20`, [agent]);
    return r.rows;
  },

  /* #11: shared atomic counter (durable mode) with in-memory fallback.
     Returns the new total for (key += add). */
  async counter(key: string, add: number): Promise<number> {
    const p = pool();
    if (!p) {
      const m = memStore() as any;
      m.counters = m.counters || new Map<string, number>();
      const n = (m.counters.get(key) || 0) + add;
      m.counters.set(key, n);
      return n;
    }
    await ensure(p);
    const r = await p.query(
      `INSERT INTO usage (k, n) VALUES ($1, $2)
       ON CONFLICT (k) DO UPDATE SET n = usage.n + $2 RETURNING n`,
      [key, add]
    );
    return Number(r.rows[0].n);
  },

  cacheGet(key: string, ttlMs: number) {
    const c = memStore().cache.get(key);
    if (c && Date.now() - c.t < ttlMs) return c.v;
    return undefined;
  },
  cacheSet(key: string, v: any) {
    memStore().cache.set(key, { v, t: Date.now() });
  },
};

export async function logEvent(app: string, type: string, payload: Row = {}) {
  try {
    await db.insert("events", { app, type, payload });
  } catch {
    /* events must never break a request */
  }
}
