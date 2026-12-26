/**
 * Device storage for standalone: books, pictures, PDFs, spelling, resources.
 * Everything lives under userData (or ./data). Nothing is sent to GitHub.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function uploadsDir() {
  const base = process.env.SEVENK_USER_DATA || path.join(process.env.SEVENK_ROOT || process.cwd(), 'data');
  const dir = path.join(base, 'uploads');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function readRaw(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

function parseMultipart(buffer, contentType) {
  const m = /boundary=(?:"([^"]+)"|([^;\s]+))/i.exec(contentType || '');
  if (!m) return { files: [], fields: {} };
  const boundary = '--' + (m[1] || m[2]).trim();
  const files = [];
  const fields = {};
  const raw = buffer.toString('binary');
  const parts = raw.split(boundary);
  for (const part of parts) {
    if (!part || part === '--\r\n' || part === '--' || part.startsWith('--')) continue;
    const idx = part.indexOf('\r\n\r\n');
    if (idx < 0) continue;
    const head = part.slice(0, idx);
    let body = part.slice(idx + 4);
    if (body.endsWith('\r\n')) body = body.slice(0, -2);
    const nameM = /name="([^"]+)"/.exec(head);
    const fileM = /filename="([^"]*)"/.exec(head);
    const typeM = /Content-Type:\s*([^\r\n]+)/i.exec(head);
    const name = nameM ? nameM[1] : 'file';
    if (fileM && fileM[1]) {
      files.push({
        field: name,
        filename: fileM[1],
        type: typeM ? typeM[1].trim() : 'application/octet-stream',
        data: Buffer.from(body, 'binary')
      });
    } else {
      fields[name] = Buffer.from(body, 'binary').toString('utf8');
    }
  }
  return { files, fields };
}

function saveFile(file) {
  const ext = path.extname(file.filename || '') || '';
  const id = crypto.randomBytes(8).toString('hex');
  const safe = id + ext.toLowerCase().replace(/[^a-z0-9.]/g, '');
  const dest = path.join(uploadsDir(), safe);
  fs.writeFileSync(dest, file.data);
  return {
    id,
    name: file.filename,
    type: file.type,
    size: file.data.length,
    url: '/uploads/' + safe
  };
}

function serveUpload(res, pathname) {
  const name = path.basename(pathname);
  const file = path.join(uploadsDir(), name);
  if (!file.startsWith(uploadsDir()) || !fs.existsSync(file)) return false;
  const ext = path.extname(file).toLowerCase();
  const types = {
    '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
    '.gif': 'image/gif', '.webp': 'image/webp', '.pdf': 'application/pdf',
    '.txt': 'text/plain', '.svg': 'image/svg+xml'
  };
  res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
  return true;
}

module.exports = { uploadsDir, readRaw, parseMultipart, saveFile, serveUpload };
