/**
 * ============================================================================
 * CLOUDFLARE PAGES FUNCTION: /api/upload
 * Menangani upload & hapus file ke Google Drive via Google Apps Script Bridge.
 * Lokasi file di repo: functions/api/upload.js
 * ============================================================================
 */
function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    // Validasi API Key di sisi server
    const apiKey = request.headers.get('x-api-key');
    if (env.APP_API_KEY && apiKey !== env.APP_API_KEY) {
      return jsonResponse({ success: false, error: 'Unauthorized: Invalid API Key' }, 401);
    }

    if (!env.GAS_DRIVE_URL || !env.GAS_SECRET) {
      return jsonResponse({
        success: false,
        error: 'GAS_DRIVE_URL atau GAS_SECRET belum dikonfigurasi di Cloudflare Variables.'
      }, 500);
    }

    const body = await request.json();
    const action = body.action || 'upload';

    const resp = await fetch(env.GAS_DRIVE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...body,
        action,
        secret: env.GAS_SECRET
      })
    });

    const contentType = resp.headers.get('content-type') || '';
    const text = await resp.text();
    if (!contentType.includes('application/json')) {
      return jsonResponse({
        success: false,
        error: 'Respon dari Google Apps Script bukan JSON. Pastikan Web App diset ke "Anyone".'
      }, 502);
    }

    const result = JSON.parse(text);
    return jsonResponse(result, result.success ? 200 : 400);
  } catch (err) {
    return jsonResponse({ success: false, error: err.message || String(err) }, 500);
  }
}