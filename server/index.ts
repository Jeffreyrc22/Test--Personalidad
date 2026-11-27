import { createServer } from 'node:http';
import { buildRecord } from './record';
import { createSheetsStore } from './sheets';

let store: ReturnType<typeof createSheetsStore> | undefined;
const port = Number(process.env.API_PORT || 3001);
createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  const reply = (status: number, body: unknown) => { res.writeHead(status); res.end(JSON.stringify(body)); };
  if (req.url !== '/api/evaluations') return reply(404, { error: 'Ruta no encontrada.' });
  if (req.method !== 'POST') return reply(405, { error: 'Método no permitido.' });
  if (!req.headers['content-type']?.startsWith('application/json')) return reply(415, { error: 'Se requiere JSON.' });
  // Local development only. Do not expose this server publicly.
  if (req.headers.origin && !/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(req.headers.origin)) return reply(403, { error: 'Origen no permitido.' });
  let body = '';
  try {
    for await (const chunk of req) {
      body += chunk.toString();
      if (Buffer.byteLength(body) > 16000) return reply(413, { error: 'Solicitud demasiado grande.' });
    }
    let row: unknown[];
    try { row = buildRecord(JSON.parse(body)); }
    catch { return reply(400, { error: 'Evaluación inválida o incompleta.' }); }
    if (!process.env.GOOGLE_APPLICATION_CREDENTIALS || !process.env.GOOGLE_SHEETS_ID) return reply(503, { error: 'El guardado aún no está configurado.' });
    store ??= createSheetsStore();
    const result = await store(row);
    reply(200, { ...result, id: row[0] });
  } catch {
    // Do not include participant data, tokens, or credential paths in logs/responses.
    reply(502, { error: 'No se pudo confirmar el guardado. Intenta nuevamente.' });
  }
}).listen(port, '127.0.0.1', () => console.log(`API local: http://127.0.0.1:${port}`));
