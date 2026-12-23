const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
app.use(express.json({ limit: '15mb' }));

// CORS Dinamis: mengizinkan Cloudflare Pages (*.pages.dev), localhost, & custom domain
app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (
      origin.endsWith('.pages.dev') ||
      origin.includes('localhost') ||
      origin.includes('127.0.0.1') ||
      (process.env.ALLOWED_ORIGIN && origin === process.env.ALLOWED_ORIGIN)
    ) {
      return cb(null, true);
    }
    return cb(null, true); // fallback terbuka selama dilindungi x-api-key
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'x-api-key', 'Authorization']
}));

// TiDB Cloud Connection Pool (SSL/TLS)
const pool = mysql.createPool({
  host: process.env.TIDB_HOST,
  port: Number(process.env.TIDB_PORT || 4000),
  user: process.env.TIDB_USER,
  password: process.env.TIDB_PASSWORD,
  database: process.env.TIDB_DATABASE || 'hse_safety_db',
  waitForConnections: true,
  connectionLimit: 2,
  ssl: process.env.TIDB_CA_CERT
    ? { ca: process.env.TIDB_CA_CERT.replace(/\\n/g, '\n'), minVersion: 'TLSv1.2', rejectUnauthorized: true }
    : { minVersion: 'TLSv1.2', rejectUnauthorized: true }
});

function sha256(str) {
  return crypto.createHash('sha256').update(String(str)).digest('hex');
}

// Health check publik
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ success: true, status: 'OK', db: 'connected', time: new Date().toISOString() });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Middleware validasi x-api-key
function checkApiKey(req, res, next) {
  const key = req.headers['x-api-key'];
  if (!process.env.APP_API_KEY || key !== process.env.APP_API_KEY) {
    return res.status(401).json({ success: false, error: 'Invalid API Key' });
  }
  next();
}

app.use('/api', checkApiKey);

// Helper panggil Google Apps Script Bridge
async function callGasBridge(payload) {
  const url = process.env.GAS_DRIVE_URL;
  const secret = process.env.GAS_SECRET;
  if (!url || !secret) throw new Error('GAS_DRIVE_URL atau GAS_SECRET belum dikonfigurasi di environment backend.');

  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, secret })
  });
  const contentType = resp.headers.get('content-type') || '';
  const text = await resp.text();
  if (!contentType.includes('application/json')) {
    throw new Error('Respon dari Google Apps Script bukan JSON. Pastikan deployment Web App diset ke "Anyone".');
  }
  return JSON.parse(text);
}

// ----------------------------------------------------------------------------
// AUTH LOGIN
// ----------------------------------------------------------------------------
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const [rows] = await pool.query(
      'SELECT id, username, full_name, email, role, password_hash FROM users WHERE username = ? AND is_active = 1 LIMIT 1',
      [username]
    );
    if (!rows.length || rows[0].password_hash !== sha256(password)) {
      return res.status(401).json({ success: false, error: 'Username atau password salah.' });
    }
    const u = rows[0];
    res.json({
      success: true,
      user: { id: u.id, username: u.username, full_name: u.full_name, email: u.email, role: u.role },
      token: sha256(`${u.username}:${Date.now()}:${process.env.APP_API_KEY}`)
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------------------------------
// PROXY GOOGLE DRIVE (UPLOAD, DELETE, SEND EMAIL)
// ----------------------------------------------------------------------------
app.post('/api/upload', async (req, res) => {
  try {
    const result = await callGasBridge({ action: 'upload', ...req.body });
    if (!result.success) return res.status(400).json(result);
    res.json(result);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/delete-file', async (req, res) => {
  try {
    const result = await callGasBridge({ action: 'delete', fileId: req.body.fileId });
    res.json(result);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/send-reminder-email', async (req, res) => {
  try {
    const result = await callGasBridge({ action: 'send_email', ...req.body });
    res.json(result);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------------------------------
// UI ASSETS (Root Folder 1: Aset Logo, Icon, Background)
// ----------------------------------------------------------------------------
app.get('/api/ui-assets', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM ui_assets ORDER BY asset_group, label');
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/ui-assets', async (req, res) => {
  try {
    const { asset_key, asset_group, label, file_name, file_id, view_url, direct_url, updated_by } = req.body;
    await pool.query(
      `INSERT INTO ui_assets (asset_key, asset_group, label, file_name, file_id, view_url, direct_url, updated_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
       label=VALUES(label), file_name=VALUES(file_name), file_id=VALUES(file_id),
       view_url=VALUES(view_url), direct_url=VALUES(direct_url), updated_by=VALUES(updated_by)`,
      [asset_key, asset_group, label, file_name, file_id, view_url, direct_url, updated_by || 'admin']
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------------------------------
// BOOTSTRAP SEMUA DATA (mempercepat load awal dashboard)
// ----------------------------------------------------------------------------
app.get('/api/bootstrap', async (req, res) => {
  try {
    const [masterApd] = await pool.query('SELECT * FROM master_apd_items ORDER BY nama_barang');
    const [apdStock] = await pool.query('SELECT * FROM apd_stock ORDER BY tanggal DESC, id DESC');
    const [apdRequest] = await pool.query('SELECT * FROM apd_request ORDER BY tanggal DESC, id DESC');
    const [lokasiApar] = await pool.query('SELECT * FROM master_lokasi_apar ORDER BY kode_lokasi');
    const [aparStock] = await pool.query('SELECT * FROM apar_stock ORDER BY kode_apar');
    const [aparInstalled] = await pool.query('SELECT * FROM apar_installed ORDER BY tanggal DESC, id DESC');
    const [aparCheck] = await pool.query('SELECT * FROM apar_check ORDER BY tanggal_cek DESC, id DESC');
    const [aparUse] = await pool.query('SELECT * FROM apar_use ORDER BY tanggal DESC, id DESC');
    const [masterP3k] = await pool.query('SELECT * FROM master_p3k_items ORDER BY nama_barang');
    const [p3kStock] = await pool.query('SELECT * FROM p3k_stock ORDER BY tanggal DESC, id DESC');
    const [p3kBox] = await pool.query('SELECT * FROM p3k_box ORDER BY kode_box');
    const [p3kBoxItems] = await pool.query('SELECT * FROM p3k_box_items');
    const [p3kUse] = await pool.query('SELECT * FROM p3k_use ORDER BY tanggal DESC, id DESC');
    const [safetyPermit] = await pool.query('SELECT * FROM safety_permit ORDER BY tanggal DESC, id DESC');
    const [accident] = await pool.query('SELECT * FROM accident ORDER BY tanggal DESC, id DESC');
    const [training] = await pool.query('SELECT * FROM training ORDER BY tanggal DESC, id DESC');
    const [remCategories] = await pool.query('SELECT * FROM reminder_categories ORDER BY nama_kategori');
    const [reminders] = await pool.query('SELECT * FROM reminders ORDER BY tanggal_target ASC');

    res.json({
      success: true,
      data: {
        masterApd, apdStock, apdRequest,
        lokasiApar, aparStock, aparInstalled, aparCheck, aparUse,
        masterP3k, p3kStock, p3kBox, p3kBoxItems, p3kUse,
        safetyPermit, accident, training,
        remCategories, reminders
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------------------------------
// GENERIC CRUD UNTUK SELURUH TABEL OPERASIONAL (DIPROTEKSI WHITELIST)
// ----------------------------------------------------------------------------
const ALLOWED_TABLES = new Set([
  'master_apd_items', 'apd_stock', 'apd_request',
  'master_lokasi_apar', 'apar_stock', 'apar_installed', 'apar_check', 'apar_use',
  'master_p3k_items', 'p3k_stock', 'p3k_box', 'p3k_box_items', 'p3k_use',
  'safety_permit', 'accident', 'training',
  'reminder_categories', 'reminders'
]);

app.post('/api/table/:name', async (req, res) => {
  try {
    const tbl = req.params.name;
    if (!ALLOWED_TABLES.has(tbl)) return res.status(400).json({ success: false, error: 'Tabel tidak diizinkan.' });
    const [result] = await pool.query(`INSERT INTO ${tbl} SET ?`, [req.body]);
    res.json({ success: true, id: result.insertId });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/table/:name/:id', async (req, res) => {
  try {
    const tbl = req.params.name;
    if (!ALLOWED_TABLES.has(tbl)) return res.status(400).json({ success: false, error: 'Tabel tidak diizinkan.' });
    await pool.query(`UPDATE ${tbl} SET ? WHERE id = ?`, [req.body, req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/table/:name/:id', async (req, res) => {
  try {
    const tbl = req.params.name;
    if (!ALLOWED_TABLES.has(tbl)) return res.status(400).json({ success: false, error: 'Tabel tidak diizinkan.' });
    await pool.query(`DELETE FROM ${tbl} WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => console.log(`HSE Safety API running on port ${PORT}`));
}
module.exports = app;