/**
 * ============================================================================
 * GOOGLE APPS SCRIPT BRIDGE - HSE SAFETY PRO
 * Fitur:
 * 1. Pemisahan 2 Root Folder Drive:
 *    - ROOT_ASSETS_FOLDER_ID    : Khusus Aset UI (Icon, Background, Logo)
 *    - ROOT_CHECKLIST_FOLDER_ID : Khusus Hasil Operasional/Checklist 7 Menu
 * 2. Pemisahan otomatis Subfolder Images/ dan Documents/
 * 3. Prefix penamaan file otomatis + Timestamp (anti bentrok nama)
 * 4. Action: upload, delete, send_email
 * ============================================================================
 */

const SHARED_SECRET = 'GANTI_DENGAN_SECRET_GAS_ANDA_12345';

// GANTI DENGAN FOLDER ID GOOGLE DRIVE ANDA MASING-MASING
const STORAGE_CONFIG = {
  ROOT_ASSETS_FOLDER_ID: '107C_2dTdP_M5rr6ow47ZSyfKIWk5JQEe',
  ROOT_CHECKLIST_FOLDER_ID: '1__u2roqdLdF0Tidyzr0-lWMwvbaGKkW_',
  USE_TIMESTAMP_SUFFIX: true,
  AUTO_CREATE_SUBFOLDER: true,

  // Prefix Penamaan File Aset UI
  ASSET_PREFIX: {
    logo: { folder: '03_UI_Logos', prefix: 'AST_LOGO_' },
    icon: { folder: '01_UI_Icons', prefix: 'AST_ICON_' },
    background: { folder: '02_UI_Backgrounds', prefix: 'AST_BG_' }
  },

  // Prefix & Folder Modul Checklist
  MODULE_PREFIX: {
    APD: { folder: 'APD', imgPrefix: 'IMG_APD_', docPrefix: 'DOC_APD_' },
    APAR: { folder: 'APAR', imgPrefix: 'IMG_APAR_', docPrefix: 'DOC_APAR_' },
    P3K: { folder: 'P3K', imgPrefix: 'IMG_P3K_', docPrefix: 'DOC_P3K_' },
    SAFETY_PERMIT: { folder: 'Safety_Permit', imgPrefix: 'IMG_PERMIT_', docPrefix: 'DOC_PERMIT_' },
    ACCIDENT: { folder: 'Accident', imgPrefix: 'IMG_ACC_', docPrefix: 'DOC_ACC_' },
    TRAINING: { folder: 'Training', imgPrefix: 'IMG_TRN_', docPrefix: 'DOC_TRN_' },
    REMINDER: { folder: 'Reminder', imgPrefix: 'IMG_REM_', docPrefix: 'DOC_REM_' }
  }
};

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSubfolder(parentFolder, name) {
  const iter = parentFolder.getFoldersByName(name);
  if (iter.hasNext()) return iter.next();
  if (STORAGE_CONFIG.AUTO_CREATE_SUBFOLDER) {
    return parentFolder.createFolder(name);
  }
  throw new Error('Subfolder tidak ditemukan: ' + name);
}

function sanitizeName(name) {
  return String(name || 'file').replace(/[^a-zA-Z0-9._-]/g, '_');
}

function buildTimestamp() {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '_' +
    pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());
}

function isImageMime(mimeType) {
  return String(mimeType || '').toLowerCase().startsWith('image/');
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    if (!data.secret || data.secret !== SHARED_SECRET) {
      return jsonResponse({ success: false, error: 'Unauthorized: invalid secret token' });
    }

    const action = data.action || 'upload';

    // 1. ACTION: UPLOAD FILE
    if (action === 'upload') {
      const storageScope = (data.storageScope || 'checklist').toLowerCase(); // 'assets' | 'checklist'
      const moduleKey = String(data.module || 'ACCIDENT').toUpperCase();
      const assetGroup = String(data.assetGroup || 'icon').toLowerCase();
      const mimeType = data.mimeType || 'application/octet-stream';
      const origName = sanitizeName(data.filename || 'upload.bin');
      const base64Data = data.base64 || '';

      if (!base64Data) {
        return jsonResponse({ success: false, error: 'Data base64 kosong.' });
      }

      let targetFolder;
      let prefix = 'FILE_';

      if (storageScope === 'assets') {
        const rootAssets = DriveApp.getFolderById(STORAGE_CONFIG.ROOT_ASSETS_FOLDER_ID);
        const cfg = STORAGE_CONFIG.ASSET_PREFIX[assetGroup] || STORAGE_CONFIG.ASSET_PREFIX.icon;
        targetFolder = getOrCreateSubfolder(rootAssets, cfg.folder);
        prefix = data.customPrefix || cfg.prefix;
      } else {
        const rootChecklist = DriveApp.getFolderById(STORAGE_CONFIG.ROOT_CHECKLIST_FOLDER_ID);
        const mCfg = STORAGE_CONFIG.MODULE_PREFIX[moduleKey] || STORAGE_CONFIG.MODULE_PREFIX.ACCIDENT;
        const modFolder = getOrCreateSubfolder(rootChecklist, mCfg.folder);
        const isImg = isImageMime(mimeType);
        const typeFolderName = isImg ? 'Images' : 'Documents';
        targetFolder = getOrCreateSubfolder(modFolder, typeFolderName);
        prefix = data.customPrefix || (isImg ? mCfg.imgPrefix : mCfg.docPrefix);
      }

      const finalName = STORAGE_CONFIG.USE_TIMESTAMP_SUFFIX
        ? prefix + buildTimestamp() + '_' + origName
        : prefix + origName;

      const decoded = Utilities.base64Decode(base64Data);
      const blob = Utilities.newBlob(decoded, mimeType, finalName);
      const file = targetFolder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

      const fileId = file.getId();
      return jsonResponse({
        success: true,
        fileId: fileId,
        fileName: finalName,
        mimeType: mimeType,
        storageScope: storageScope,
        folderPath: targetFolder.getName(),
        viewUrl: 'https://drive.google.com/file/d/' + fileId + '/view',
        directUrl: 'https://drive.google.com/uc?export=view&id=' + fileId
      });
    }

    // 2. ACTION: DELETE FILE
    if (action === 'delete') {
      const fileId = data.fileId;
      if (!fileId) return jsonResponse({ success: false, error: 'fileId wajib diisi.' });
      const file = DriveApp.getFileById(fileId);
      file.setTrashed(true);
      return jsonResponse({ success: true, deletedFileId: fileId });
    }

    // 3. ACTION: SEND EMAIL REMINDER
    if (action === 'send_email') {
      const to = data.to;
      const subject = data.subject || '[HSE Safety Reminder] Pengingat Jadwal';
      const body = data.body || 'Anda memiliki pengingat HSE Safety.';
      if (!to) return jsonResponse({ success: false, error: 'Email tujuan kosong.' });

      MailApp.sendEmail({
        to: to,
        subject: subject,
        body: body,
        htmlBody: data.htmlBody || body.replace(/\n/g, '<br>')
      });
      return jsonResponse({ success: true, sentTo: to });
    }

    return jsonResponse({ success: false, error: 'Action tidak dikenali: ' + action });
  } catch (err) {
    return jsonResponse({ success: false, error: err.message || String(err) });
  }
}

function doGet() {
  return jsonResponse({
    success: true,
    service: 'HSE Safety Pro Google Drive & Email Bridge',
    status: 'active'
  });
}