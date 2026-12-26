/**
 * ============================================================================
 * CLOUDFLARE PAGES FUNCTION: /api/database
 * Menangani koneksi & query ke TiDB Cloud secara aman di sisi server.
 * Lokasi file di repo: functions/api/database.js
 * ============================================================================
 */
import { connect } from '@tidbcloud/serverless';

const ALLOWED_TABLES = new Set([
  'master_apd_items', 'apd_stock', 'apd_request',
  'master_lokasi_apar', 'apar_stock', 'apar_installed', 'apar_check', 'apar_use',
  'master_p3k_items', 'p3k_stock', 'p3k_box', 'p3k_box_items', 'p3k_use',
  'safety_permit', 'accident', 'training',
  'reminder_categories', 'reminders'
]);

function getDb(env) {
  const directUrl = (env.TIDB_DATABASE_URL || env.TIDB_URL || '').trim();
  if (directUrl !== '') {
    return connect({ url: directUrl });
  }
  const dbName = (env.TIDB_DATABASE || 'hse-safety-db').trim();
  const host = (env.TIDB_HOST || '').trim();
  const user = (env.TIDB_USER || '').trim();
  const password = (env.TIDB_PASSWORD || '').trim();

  if (!host || !user || !password) {
    throw new Error('Isi TIDB_DATABASE_URL (atau TIDB_HOST, TIDB_USER, TIDB_PASSWORD) di Cloudflare Variables.');
  }
  const url = `mysql://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}/${encodeURIComponent(dbName)}`;
  return connect({ url });
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

export async function onRequest(context) {
  const { request, env } = context;

  try {
    // Validasi API Key di sisi server
    const apiKey = request.headers.get('x-api-key');
    if (env.APP_API_KEY && apiKey !== env.APP_API_KEY) {
      return jsonResponse({ success: false, error: 'Unauthorized: Invalid API Key' }, 401);
    }

    const db = getDb(env);
    const url = new URL(request.url);
    const table = url.searchParams.get('table');
    const id = url.searchParams.get('id');

    // Health check sederhana: GET /api/database
    if (request.method === 'GET' && !table) {
      await db.execute('SELECT 1');
      return jsonResponse({ success: true, status: 'TiDB Cloud Connected' });
    }

    if (!ALLOWED_TABLES.has(table)) {
      return jsonResponse({ success: false, error: 'Tabel tidak diizinkan.' }, 400);
    }

    if (request.method === 'GET') {
      const rows = await db.execute(`SELECT * FROM ${table}`);
      return jsonResponse({ success: true, data: rows });
    }

    if (request.method === 'POST') {
      const body = await request.json();
      const cols = Object.keys(body);
      const placeholders = cols.map(() => '?').join(', ');
      const res = await db.execute(
        `INSERT INTO ${table} (${cols.join(', ')}) VALUES (${placeholders})`,
        Object.values(body)
      );
      return jsonResponse({ success: true, id: res.insertId });
    }

    if (request.method === 'PUT' && id) {
      const body = await request.json();
      const cols = Object.keys(body);
      const setClause = cols.map(c => `${c} = ?`).join(', ');
      await db.execute(
        `UPDATE ${table} SET ${setClause} WHERE id = ?`,
        [...Object.values(body), id]
      );
      return jsonResponse({ success: true });
    }

    if (request.method === 'DELETE' && id) {
      await db.execute(`DELETE FROM ${table} WHERE id = ?`, [id]);
      return jsonResponse({ success: true });
    }

    return jsonResponse({ success: false, error: 'Method tidak didukung.' }, 405);
  } catch (err) {
    return jsonResponse({ success: false, error: err.message || String(err) }, 500);
  }
}