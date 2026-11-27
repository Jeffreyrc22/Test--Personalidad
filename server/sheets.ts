import { GoogleAuth } from 'google-auth-library';
import { headers } from './record';

export function createSheetsStore() {
  const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
  const tab = process.env.GOOGLE_SHEETS_TAB || 'Evaluaciones';
  if (!spreadsheetId || !process.env.GOOGLE_APPLICATION_CREDENTIALS) throw new Error('Sheets no configurado.');
  const auth = new GoogleAuth({ scopes: ['https://www.googleapis.com/auth/spreadsheets'] });
  const base = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}`;
  const range = `'${tab.replaceAll("'", "''")}'`;
  let queue: Promise<unknown> = Promise.resolve();
  async function request<T>(url: string, method: 'GET' | 'POST' | 'PUT' = 'GET', data?: unknown) {
    const client = await auth.getClient();
    return (await client.request<T>({ url, method, data, retry: false, timeout: 15000 })).data;
  }
  async function save(row: unknown[]) {
    const meta = await request<{ sheets: { properties: { title: string } }[] }>(`${base}?fields=sheets.properties.title`);
    if (!meta.sheets.some(sheet => sheet.properties.title === tab)) {
      await request(`${base}:batchUpdate`, 'POST', { requests: [{ addSheet: { properties: { title: tab } } }] });
    }
    const existingHeaders = await request<{ values?: string[][] }>(`${base}/values/${encodeURIComponent(`${range}!1:1`)}`);
    if (!existingHeaders.values?.length) {
      await request(`${base}/values/${encodeURIComponent(`${range}!A1`)}?valueInputOption=RAW`, 'PUT', { values: [headers] });
    } else if (JSON.stringify(existingHeaders.values[0]) !== JSON.stringify(headers)) {
      throw new Error('Las columnas de destino no coinciden.');
    }
    const ids = await request<{ values?: string[][] }>(`${base}/values/${encodeURIComponent(`${range}!A2:A`)}`);
    if (ids.values?.some(value => value[0] === row[0])) return { saved: true, duplicate: true };
    // RAW ensures participant text is never interpreted as a spreadsheet formula.
    await request(`${base}/values/${encodeURIComponent(`${range}!A1`)}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, 'POST', { values: [row] });
    return { saved: true, duplicate: false };
  }
  return (row: unknown[]) => {
    const pending = queue.then(() => save(row));
    queue = pending.catch(() => undefined);
    return pending;
  };
}
