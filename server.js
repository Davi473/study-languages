import http from 'http';
import https from 'https';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = __dirname;
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSL_DIR = path.join(ROOT_DIR, 'ssl');
const SSL_KEY_FILE = process.env.SSL_KEY_FILE || path.join(SSL_DIR, 'key.pem');
const SSL_CERT_FILE = process.env.SSL_CERT_FILE || path.join(SSL_DIR, 'cert.pem');
const PROGRESS_FILE = path.join(ROOT_DIR, 'progress.json');
const CSV_FILE = path.join(ROOT_DIR, 'anki-chunks-a1-b1.csv');

const DISABLE_SSL = process.env.DISABLE_SSL === 'true' || process.env.USE_SSL === 'false';
const HAS_SSL = fs.existsSync(SSL_KEY_FILE) && fs.existsSync(SSL_CERT_FILE);
const USE_SSL = !DISABLE_SSL && HAS_SSL;

const PORT = Number(process.env.PORT) || (USE_SSL ? 443 : 3030);
const HTTP_PORT = process.env.HTTP_PORT !== undefined ? Number(process.env.HTTP_PORT) : (USE_SSL ? 80 : 0);
const HOST = '0.0.0.0';

const WEEKS = [
  {
    week: 1,
    module: 'A0-A1',
    slug: 'semana-a0-01-primeiros-passos-e-sobrevivencia.html',
    keyPrefix: 'en_a0_semana-01',
    title: 'Semana 01: Fundação A0 — Sons do Inglês, "To Be", Apresentação e Sobrevivência Imediata',
    level: 'A0 (Do Zero)',
    totalDays: 7
  },
  {
    week: 2,
    module: 'A0-A1',
    slug: 'semana-a0-02-verbos-poderosos-pedidos-e-numeros.html',
    keyPrefix: 'en_a0_semana-02',
    title: 'Semana 02: Construindo Frases no Dia a Dia — Want, Need, Can, Horas, Números e Pedidos',
    level: 'A0 → A1',
    totalDays: 7
  },
  {
    week: 3,
    module: 'A1-B1',
    slug: 'semana-01-rotina-e-fluencia-presente.html',
    keyPrefix: 'en_b1_semana-01-rotina-e-fluencia-presente.html',
    title: 'Semana 03: Destravamento do Presente, Rotina Real e Fluência Inicial',
    level: 'A1 → A2',
    totalDays: 7
  },
  {
    week: 4,
    module: 'A1-B1',
    slug: 'semana-02-passado-e-historias.html',
    keyPrefix: 'en_b1_semana-02-passado-e-historias.html',
    title: 'Semana 04: Domínio do Passado Simples e Contação de Histórias',
    level: 'A2',
    totalDays: 7
  },
  {
    week: 5,
    module: 'A1-B1',
    slug: 'semana-03-futuro-planos-e-negociacao.html',
    keyPrefix: 'en_b1_semana-03-futuro-planos-e-negociacao.html',
    title: 'Semana 05: Futuro Natural, Planos, Convites e Negociação',
    level: 'A2',
    totalDays: 7
  },
  {
    week: 6,
    module: 'A1-B1',
    slug: 'semana-04-conectores-opinioes-e-comparacoes.html',
    keyPrefix: 'en_b1_semana-04-conectores-opinioes-e-comparacoes.html',
    title: 'Semana 06: Conectores, Muletas Naturais (Fillers), Opiniões e Comparações',
    level: 'A2+ / Ponte B1',
    totalDays: 7
  },
  {
    week: 7,
    module: 'A1-B1',
    slug: 'semana-05-situacoes-reais-e-imprevistos.html',
    keyPrefix: 'en_b1_semana-05-situacoes-reais-e-imprevistos.html',
    title: 'Semana 07: Situações Reais, Imprevistos e Passado em Andamento',
    level: 'B1 Inicial',
    totalDays: 7
  },
  {
    week: 8,
    module: 'A1-B1',
    slug: 'semana-06-experiencias-present-perfect.html',
    keyPrefix: 'en_b1_semana-06-experiencias-present-perfect.html',
    title: 'Semana 08: Entrada no B1 — Experiências de Vida (Present Perfect na Prática)',
    level: 'B1',
    totalDays: 7
  },
  {
    week: 9,
    module: 'A1-B1',
    slug: 'semana-07-hipoteses-conselhos-e-paraphrasing.html',
    keyPrefix: 'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html',
    title: 'Semana 09: Hipóteses (Conditionals), Conselhos e a Técnica de Paraphrasing',
    level: 'B1',
    totalDays: 7
  },
  {
    week: 10,
    module: 'A1-B1',
    slug: 'semana-08-fluencia-b1-debates-e-simulacao.html',
    keyPrefix: 'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html',
    title: 'Semana 10: Consolidação B1 — Phrasal Verbs, Argumentação e Simulação Final',
    level: 'Consolidação B1',
    totalDays: 7
  }
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

function getLocalIPs() {
  const interfaces = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        ips.push(iface.address);
      }
    }
  }
  return ips;
}

function readProgress() {
  try {
    if (!fs.existsSync(PROGRESS_FILE)) {
      fs.writeFileSync(PROGRESS_FILE, JSON.stringify({ checks: {}, updatedAt: null }, null, 2));
    }
    const raw = fs.readFileSync(PROGRESS_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return { checks: {}, updatedAt: null };
  }
}

function writeProgress(data) {
  data.updatedAt = new Date().toISOString();
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify(data, null, 2));
  return data;
}

function readChunks(searchQuery = '') {
  try {
    const raw = fs.readFileSync(CSV_FILE, 'utf8');
    const lines = raw.split(/\r?\n/).filter((line) => line.trim() !== '');
    const chunks = [];
    for (let i = 1; i < lines.length; i++) {
      const parts = lines[i].split(';');
      if (parts.length >= 2) {
        const front = parts[0].replace(/^"|"$/g, '').trim();
        const back = parts.slice(1).join(';').replace(/^"|"$/g, '').trim();
        chunks.push({ id: i, front, back });
      }
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return chunks.filter(
        (c) => c.front.toLowerCase().includes(q) || c.back.toLowerCase().includes(q)
      );
    }
    return chunks;
  } catch {
    return [];
  }
}

function generateFlashcardsDeluxeTxt() {
  const chunks = readChunks();
  const lines = [
    '*\tname\tEnglish Mastery A0 -> B1 (Chunks)',
    '*\tvoice-1\ten-US',
    '*\tvoice-2\tpt-BR',
    'Text 1\tText 2\tCategory 1\tCategory 2'
  ];
  chunks.forEach((c, idx) => {
    let weekNum = 1;
    if (idx < 12) weekNum = 1;
    else if (idx < 24) weekNum = 2;
    else weekNum = Math.min(10, Math.floor((idx - 24) / 8) + 3);
    const mod = weekNum <= 2 ? 'A0-A1' : 'A1-B1';
    const weekStr = String(weekNum).padStart(2, '0');
    lines.push(`${c.front}\t${c.back}\tSemana ${weekStr}\t${mod}`);
  });
  return lines.join('\n');
}

function sendJSON(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(payload, null, 2));
}

function handleRequest(req, res) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  const proto = req.headers['x-forwarded-proto'] || (req.socket.encrypted ? 'https' : 'http');
  const parsedUrl = new URL(req.url || '/', `${proto}://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  // --- API ROUTES ---
  if (pathname === '/api/status' && req.method === 'GET') {
    const progress = readProgress();
    const completedCount = Object.values(progress.checks || {}).filter(Boolean).length;
    const totalDays = 70;
    const ips = getLocalIPs();
    return sendJSON(res, 200, {
      status: 'online',
      protocol: proto,
      port: PORT,
      localUrl: `https://localhost:${PORT}`,
      networkUrls: ips.map((ip) => `https://${ip}:${PORT}`),
      progressSummary: {
        completedDays: completedCount,
        totalDays,
        percentage: Math.round((completedCount / totalDays) * 100),
        updatedAt: progress.updatedAt
      }
    });
  }

  if (pathname === '/api/weeks' && req.method === 'GET') {
    const progress = readProgress();
    const checks = progress.checks || {};
    const weeksWithStats = WEEKS.map((w) => {
      let completedInWeek = 0;
      for (let d = 1; d <= w.totalDays; d++) {
        const key = `${w.keyPrefix}_day_${d}`;
        if (checks[key]) completedInWeek++;
      }
      return {
        ...w,
        completedDays: completedInWeek,
        percentage: Math.round((completedInWeek / w.totalDays) * 100)
      };
    });
    return sendJSON(res, 200, { weeks: weeksWithStats });
  }

  if (pathname === '/api/chunks' && req.method === 'GET') {
    const search = parsedUrl.searchParams.get('search') || '';
    const chunks = readChunks(search);
    return sendJSON(res, 200, { total: chunks.length, chunks });
  }

  if (pathname === '/api/progress' && req.method === 'GET') {
    const progress = readProgress();
    return sendJSON(res, 200, progress);
  }

  if (pathname === '/api/progress' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const progress = readProgress();
        if (!progress.checks) progress.checks = {};

        if (payload.key && typeof payload.completed === 'boolean') {
          progress.checks[payload.key] = payload.completed;
        } else if (payload.checks && typeof payload.checks === 'object') {
          Object.assign(progress.checks, payload.checks);
        } else {
          return sendJSON(res, 400, { error: 'Envie { "key": "...", "completed": true/false }' });
        }

        const updated = writeProgress(progress);
        return sendJSON(res, 200, updated);
      } catch {
        return sendJSON(res, 400, { error: 'JSON inválido' });
      }
    });
    return;
  }

  if (pathname === '/api/progress' && req.method === 'DELETE') {
    const reset = writeProgress({ checks: {} });
    return sendJSON(res, 200, { message: 'Progresso zerado com sucesso', progress: reset });
  }

  // --- FLASHCARDS DELUXE DOWNLOADS ---
  if (pathname === '/rootCA.crt' && req.method === 'GET') {
    const caFile = path.join(SSL_DIR, 'rootCA.crt');
    if (fs.existsSync(caFile)) {
      res.writeHead(200, {
        'Content-Type': 'application/x-x509-ca-cert',
        'Content-Disposition': 'attachment; filename="ServidorLocal-RootCA.crt"'
      });
      return fs.createReadStream(caFile).pipe(res);
    }
  }

  if (pathname === '/flashcards-deluxe-a1-b1.txt' && req.method === 'GET') {
    const txtContent = generateFlashcardsDeluxeTxt();
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Disposition': 'attachment; filename="flashcards-deluxe-a1-b1.txt"'
    });
    return res.end(txtContent);
  }

  if (
    (pathname === '/deutsch-flashcards-deluxe-a0-b1.txt' ||
      pathname === '/deutsch-flashcards-deluxe-a1-b1.txt' ||
      pathname === '/flashcards-deluxe-deutsch.txt') &&
    req.method === 'GET'
  ) {
    const deFile = fs.existsSync(path.join(ROOT_DIR, 'deutsch-flashcards-deluxe-a0-b1.txt'))
      ? path.join(ROOT_DIR, 'deutsch-flashcards-deluxe-a0-b1.txt')
      : path.join(ROOT_DIR, 'deutsch-flashcards-deluxe-a1-b1.txt');
    if (fs.existsSync(deFile)) {
      res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': 'attachment; filename="deutsch-flashcards-deluxe-a0-b1.txt"'
      });
      return fs.createReadStream(deFile).pipe(res);
    }
  }

  if (
    (pathname === '/flashcards-deluxe-a1-b1.csv' || pathname === '/anki-chunks-a1-b1.csv') &&
    req.method === 'GET'
  ) {
    if (fs.existsSync(CSV_FILE)) {
      res.writeHead(200, {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="flashcards-deluxe-a1-b1.csv"'
      });
      return fs.createReadStream(CSV_FILE).pipe(res);
    }
  }

  // --- STATIC FILE SERVER (VITE DIST OR FALLBACK) ---
  const baseDir = fs.existsSync(DIST_DIR) ? DIST_DIR : ROOT_DIR;
  let safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  if (safePath === '/' || safePath === '') {
    safePath = '/index.html';
  }

  const filePath = path.join(baseDir, safePath);
  if (!filePath.startsWith(baseDir)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      const indexFallback = path.join(baseDir, 'index.html');
      if (fs.existsSync(indexFallback)) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return fs.createReadStream(indexFallback).pipe(res);
      }
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('404 - Página ou arquivo não encontrado');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
}

if (USE_SSL) {
  const sslOptions = {
    key: fs.readFileSync(SSL_KEY_FILE),
    cert: fs.readFileSync(SSL_CERT_FILE)
  };

  const httpsServer = https.createServer(sslOptions, handleRequest);
  httpsServer.listen(PORT, HOST, () => {
    const ips = getLocalIPs();
    console.log('=====================================================');
    console.log('🔒 English Mastery A1 -> B1 (HTTPS Mode) Online!');
    console.log(`💻 Acesso HTTPS local:  https://localhost:${PORT}`);
    ips.forEach((ip) => {
      console.log(`📱 Acesso HTTPS Rede:   https://${ip}:${PORT}`);
    });
    console.log('=====================================================');
  });

  if (HTTP_PORT && HTTP_PORT !== PORT) {
    const httpServer = http.createServer(handleRequest);
    httpServer.on('error', (err) => {
      console.warn(`⚠️ Porta HTTP (${HTTP_PORT}) não iniciada: ${err.message}`);
    });
    httpServer.listen(HTTP_PORT, HOST, () => {
      console.log(`🌐 Servidor HTTP auxiliar escutando na porta ${HTTP_PORT}`);
    });
  }
} else {
  const httpServer = http.createServer(handleRequest);
  httpServer.listen(PORT, HOST, () => {
    const ips = getLocalIPs();
    console.log('=====================================================');
    console.log('🚀 English Mastery A1 -> B1 (HTTP Fallback) Online!');
    console.log(`💻 Acesso local:        http://localhost:${PORT}`);
    ips.forEach((ip) => {
      console.log(`📱 Acesso na Rede:      http://${ip}:${PORT}`);
    });
    console.log('=====================================================');
  });
}
