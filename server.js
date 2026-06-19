import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Resolve directory names in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load API handlers dynamically
import translateHandler from './api/translate.js';
import translateImageHandler from './api/translate-image.js';

const PORT = 3000;

// MIME types for static file serving
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};

const server = http.createServer(async (req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Route API requests
  if (req.url.startsWith('/api/')) {
    try {
      let handler;
      if (req.url === '/api/translate') {
        handler = translateHandler;
      } else if (req.url === '/api/translate-image') {
        handler = translateImageHandler;
      } else if (req.url === '/api/db') {
        // Simple mock db endpoint
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true }));
        return;
      }

      if (!handler) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'API endpoint not found' }));
        return;
      }

      // Read request body to pass to the handler
      const buffers = [];
      for await (const chunk of req) {
        buffers.push(chunk);
      }
      const bodyText = Buffer.concat(buffers).toString();

      // Create a mock Web API Request object for Vercel edge handlers
      const webReq = new Request(`http://localhost:${PORT}${req.url}`, {
        method: req.method,
        headers: req.headers,
        body: req.method !== 'GET' && req.method !== 'HEAD' ? bodyText : undefined,
      });

      // Execute handler
      const webRes = await handler(webReq);

      // Write headers from Web Response to Node.js HTTP Response
      const headers = {};
      webRes.headers.forEach((value, key) => {
        headers[key] = value;
      });
      res.writeHead(webRes.status, headers);

      // Write body
      const resBody = await webRes.text();
      res.end(resBody);
    } catch (err) {
      console.error('API execution error:', err);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Internal Server Error', details: err.message }));
    }
    return;
  }

  // Serve static files
  let filePath = path.join(__dirname, req.url === '/' ? 'piclingo (3).html' : req.url);
  
  // URL decode path to handle Korean characters in filenames (e.g. '새 폴더 (2)')
  try {
    filePath = decodeURIComponent(filePath);
  } catch (e) {
    // Keep original if decoding fails
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // If it doesn't exist, try index.html as fallback
      if (req.url === '/') {
        filePath = path.join(__dirname, 'index.html');
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('File Not Found');
        return;
      }
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`\n🚀 PicLingo Local Server running at http://localhost:${PORT}`);
  console.log(`Serving static files and API functions on port ${PORT}...\n`);
});
