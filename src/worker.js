/**
 * ============================================================================
 * CLOUDFLARE WORKER NATIVE - HSE SAFETY PRO (safety-cf2)
 * Database : TiDB Cloud (MySQL via HTTP Serverless Driver / mysql2 compat)
 * Bridge   : Google Apps Script (2 Root Folder Drive & Email Reminder)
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

function getCorsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '*';
  const allowedOrigin = (
    origin.endsWith('.pages.dev') ||
    origin.includes('localhost') ||
    origin.includes('127.0.0.1') ||
    (env.ALLOWED_ORIGIN && origin === env.ALLOWED_ORIGIN)
  ) ? origin : '*';

  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Credentials': 'true'
  };
}

function getCookie(request, name) {
  const cookieHeader = request.headers.get('Cookie') || '';
  const parts = cookieHeader.split(';');
  for (const p of parts) {
    const [k, ...v] = p.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return '';
}

async function createSessionToken(username, env) {
  const secret = env.APP_API_KEY || env.GAS_SECRET || 'hse-fallback-secret';
  const payload = `${username}.${Date.now() + 1000 * 60 * 60 * 24 * 7}`; // Berlaku 7 hari
  const sig = await sha256(`${payload}.${secret}`);
  return `${payload}.${sig}`;
}

async function verifySessionToken(token, env) {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [username, expStr, sig] = parts;
  if (Date.now() > Number(expStr)) return null;
  const secret = env.APP_API_KEY || env.GAS_SECRET || 'hse-fallback-secret';
  const expected = await sha256(`${username}.${expStr}.${secret}`);
  return sig === expected ? username : null;
}

function jsonResponse(data, status = 200, corsHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders }
  });
}

async function sha256(str) {
  const encoder = new TextEncoder();
  const data = encoder.encode(String(str));
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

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
    throw new Error('Isi TIDB_DATABASE_URL (atau kombinasi TIDB_HOST, TIDB_USER, TIDB_PASSWORD) di Cloudflare Variables.');
  }

  const url = `mysql://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}/${encodeURIComponent(dbName)}`;
  return connect({ url });
}

async function callGasBridge(env, payload) {
  if (!env.GAS_DRIVE_URL || !env.GAS_SECRET) {
    throw new Error('GAS_DRIVE_URL atau GAS_SECRET belum dikonfigurasi di Cloudflare Variables.');
  }
  const resp = await fetch(env.GAS_DRIVE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, secret: env.GAS_SECRET })
  });
  const contentType = resp.headers.get('content-type') || '';
  const text = await resp.text();
  if (!contentType.includes('application/json')) {
    throw new Error('Respon dari Google Apps Script bukan JSON. Pastikan Web App diset ke "Anyone".');
  }
  return JSON.parse(text);
}

export default {
  async fetch(request, env) {
    const corsHeaders = getCorsHeaders(request, env);

    // Handle Preflight CORS
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    try {
      const db = getDb(env);

      // 1. HEALTH CHECK PUBLIK
      if (path === '/api/health' && method === 'GET') {
        await db.execute('SELECT 1');
        return jsonResponse({
          success: true,
          status: 'OK',
          db: `${env.TIDB_DATABASE || 'hse-safety-db'} connected`,
          time: new Date().toISOString()
        }, 200, corsHeaders);
      }

      // 2. AUTH LOGIN (Membuat HttpOnly Cookie, tanpa API_KEY di browser)
      if (path === '/api/auth/login' && method === 'POST') {
        const { username, password } = await request.json();
        const rows = await db.execute(
          'SELECT id, username, full_name, email, role, password_hash FROM users WHERE username = ? AND is_active = 1 LIMIT 1',
          [username]
        );
        const passHash = await sha256(password);
        if (!rows.length || rows[0].password_hash !== passHash) {
          return jsonResponse({ success: false, error: 'Username atau password salah.' }, 401, corsHeaders);
        }
        const u = rows[0];
        const token = await createSessionToken(u.username, env);
        return jsonResponse({
          success: true,
          user: { id: u.id, username: u.username, full_name: u.full_name, email: u.email, role: u.role }
        }, 200, {
          ...corsHeaders,
          'Set-Cookie': `hse_session=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`
        });
      }

      // 2b. AUTH LOGOUT (Hapus HttpOnly Cookie)
      if (path === '/api/auth/logout' && method === 'POST') {
        return jsonResponse({ success: true }, 200, {
          ...corsHeaders,
          'Set-Cookie': 'hse_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0'
        });
      }

      // 3. VALIDASI SESI COOKIE UNTUK SEMUA ENDPOINT /api/* LAINNYA
      if (path.startsWith('/api/')) {
        const sessionToken = getCookie(request, 'hse_session');
        const validUser = await verifySessionToken(sessionToken, env);
        if (!validUser) {
          return jsonResponse({ success: false, error: 'Sesi tidak valid atau sudah berakhir. Silakan login kembali.' }, 401, corsHeaders);
        }
      }

      // 4. PROXY GOOGLE DRIVE (UPLOAD, DELETE, SEND EMAIL)
      if (path === '/api/upload' && method === 'POST') {
        const body = await request.json();
        const result = await callGasBridge(env, { action: 'upload', ...body });
        return jsonResponse(result, result.success ? 200 : 400, corsHeaders);
      }

      if (path === '/api/delete-file' && method === 'POST') {
        const { fileId } = await request.json();
        const result = await callGasBridge(env, { action: 'delete', fileId });
        return jsonResponse(result, 200, corsHeaders);
      }

      if (path === '/api/send-reminder-email' && method === 'POST') {
        const body = await request.json();
        const result = await callGasBridge(env, { action: 'send_email', ...body });
        return jsonResponse(result, 200, corsHeaders);
      }

      // 5. UI ASSETS (Root Folder 1: Logo, Icon, Background)
      if (path === '/api/ui-assets' && method === 'GET') {
        const rows = await db.execute('SELECT * FROM ui_assets ORDER BY asset_group, label');
        return jsonResponse({ success: true, data: rows }, 200, corsHeaders);
      }

      if (path === '/api/ui-assets' && method === 'POST') {
        const { asset_key, asset_group, label, file_name, file_id, view_url, direct_url, updated_by } = await request.json();
        await db.execute(
          `INSERT INTO ui_assets (asset_key, asset_group, label, file_name, file_id, view_url, direct_url, updated_by)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE
           label=VALUES(label), file_name=VALUES(file_name), file_id=VALUES(file_id),
           view_url=VALUES(view_url), direct_url=VALUES(direct_url), updated_by=VALUES(updated_by)`,
          [asset_key, asset_group, label, file_name, file_id, view_url, direct_url, updated_by || 'admin']
        );
        return jsonResponse({ success: true }, 200, corsHeaders);
      }

      // 6. BOOTSTRAP SEMUA DATA
      if (path === '/api/bootstrap' && method === 'GET') {
        const [
          masterApd, apdStock, apdRequest,
          lokasiApar, aparStock, aparInstalled, aparCheck, aparUse,
          masterP3k, p3kStock, p3kBox, p3kBoxItems, p3kUse,
          safetyPermit, accident, training,
          remCategories, reminders
        ] = await Promise.all([
          db.execute('SELECT * FROM master_apd_items ORDER BY nama_barang'),
          db.execute('SELECT * FROM apd_stock ORDER BY tanggal DESC, id DESC'),
          db.execute('SELECT * FROM apd_request ORDER BY tanggal DESC, id DESC'),
          db.execute('SELECT * FROM master_lokasi_apar ORDER BY kode_lokasi'),
          db.execute('SELECT * FROM apar_stock ORDER BY kode_apar'),
          db.execute('SELECT * FROM apar_installed ORDER BY tanggal DESC, id DESC'),
          db.execute('SELECT * FROM apar_check ORDER BY tanggal_cek DESC, id DESC'),
          db.execute('SELECT * FROM apar_use ORDER BY tanggal DESC, id DESC'),
          db.execute('SELECT * FROM master_p3k_items ORDER BY nama_barang'),
          db.execute('SELECT * FROM p3k_stock ORDER BY tanggal DESC, id DESC'),
          db.execute('SELECT * FROM p3k_box ORDER BY kode_box'),
          db.execute('SELECT * FROM p3k_box_items'),
          db.execute('SELECT * FROM p3k_use ORDER BY tanggal DESC, id DESC'),
          db.execute('SELECT * FROM safety_permit ORDER BY tanggal DESC, id DESC'),
          db.execute('SELECT * FROM accident ORDER BY tanggal DESC, id DESC'),
          db.execute('SELECT * FROM training ORDER BY tanggal DESC, id DESC'),
          db.execute('SELECT * FROM reminder_categories ORDER BY nama_kategori'),
          db.execute('SELECT * FROM reminders ORDER BY tanggal_target ASC')
        ]);

        return jsonResponse({
          success: true,
          data: {
            masterApd, apdStock, apdRequest,
            lokasiApar, aparStock, aparInstalled, aparCheck, aparUse,
            masterP3k, p3kStock, p3kBox, p3kBoxItems, p3kUse,
            safetyPermit, accident, training,
            remCategories, reminders
          }
        }, 200, corsHeaders);
      }

      // 7. GENERIC CRUD (/api/table/:name dan /api/table/:name/:id)
      const tableMatch = path.match(/^\/api\/table\/([a-z0-9_]+)(?:\/(\d+))?$/);
      if (tableMatch) {
        const tbl = tableMatch[1];
        const id = tableMatch[2];
        if (!ALLOWED_TABLES.has(tbl)) {
          return jsonResponse({ success: false, error: 'Tabel tidak diizinkan.' }, 400, corsHeaders);
        }

        if (method === 'POST') {
          const body = await request.json();
          const cols = Object.keys(body);
          const placeholders = cols.map(() => '?').join(', ');
          const values = Object.values(body);
          const res = await db.execute(
            `INSERT INTO ${tbl} (${cols.join(', ')}) VALUES (${placeholders})`,
            values
          );
          return jsonResponse({ success: true, id: res.insertId }, 200, corsHeaders);
        }

        if (method === 'PUT' && id) {
          const body = await request.json();
          const cols = Object.keys(body);
          const setClause = cols.map(c => `${c} = ?`).join(', ');
          const values = [...Object.values(body), id];
          await db.execute(`UPDATE ${tbl} SET ${setClause} WHERE id = ?`, values);
          return jsonResponse({ success: true }, 200, corsHeaders);
        }

        if (method === 'DELETE' && id) {
          await db.execute(`DELETE FROM ${tbl} WHERE id = ?`, [id]);
          return jsonResponse({ success: true }, 200, corsHeaders);
        }
      }

      return jsonResponse({ success: false, error: 'Endpoint tidak ditemukan.' }, 404, corsHeaders);
    } catch (err) {
      const msg = err.message || String(err);
      const hint = msg.toLowerCase().includes('forbidden')
        ? ' (Cek kembali TIDB_HOST, TIDB_USER, TIDB_PASSWORD di Cloudflare Variables & izinkan 0.0.0.0/0 di TiDB Cloud)'
        : '';
      return jsonResponse({ success: false, error: msg + hint }, 500, corsHeaders);
    }
  }
};