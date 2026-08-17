import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 4173);
const defaultModel = process.env.OPENAI_MODEL || 'gpt-5.6-luna';
const supportedModels = new Set(['gpt-5.6-luna', 'gpt-5.6-terra', 'gpt-5.6-sol']);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png'
};

// Prototype-only runtime configuration. The key is never written to disk.
let llmConfig = {
  apiKey: process.env.OPENAI_API_KEY || '',
  model: supportedModels.has(defaultModel) ? defaultModel : 'gpt-5.6-luna',
  source: process.env.OPENAI_API_KEY ? 'environment' : 'runtime'
};

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(JSON.stringify(body));
}

function isLocalRequest(request) {
  const origin = request.headers.origin;
  if (!origin) return true;
  try {
    const url = new URL(origin);
    return ['127.0.0.1', 'localhost'].includes(url.hostname) && Number(url.port || 80) === port;
  } catch {
    return false;
  }
}

function readJson(request, maxBytes = 256_000) {
  return new Promise((resolve, reject) => {
    let body = '';
    request.setEncoding('utf8');
    request.on('data', chunk => {
      body += chunk;
      if (Buffer.byteLength(body, 'utf8') > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        request.destroy();
      }
    });
    request.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch { reject(new Error('INVALID_JSON')); }
    });
    request.on('error', reject);
  });
}

function cleanText(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function cleanCatalog(items) {
  if (!Array.isArray(items)) return [];
  return items.slice(0, 12).map(item => ({
    id: cleanText(item?.id, 60),
    title: cleanText(item?.title, 100),
    date: cleanText(item?.date, 60),
    time: cleanText(item?.time, 60),
    location: cleanText(item?.location, 100),
    transit: cleanText(item?.transit, 120),
    price: cleanText(item?.price, 60),
    eligibility: cleanText(item?.eligibility, 120),
    exertion: cleanText(item?.exertion, 40),
    tags: Array.isArray(item?.tags) ? item.tags.slice(0, 6).map(tag => cleanText(tag, 40)) : []
  })).filter(item => item.id && item.title);
}

function outputText(apiResponse) {
  if (typeof apiResponse.output_text === 'string') return apiResponse.output_text;
  for (const output of apiResponse.output || []) {
    for (const content of output.content || []) {
      if (content.type === 'output_text' && typeof content.text === 'string') return content.text;
    }
  }
  return '';
}

function upstreamError(statusCode, payload) {
  if (statusCode === 401) return 'API key 無效或已失效，請回到「我的」重新設定。';
  if (statusCode === 429) return 'API 使用量已達限制，請稍後再試或檢查帳戶額度。';
  if (statusCode === 403) return '這組 API key 沒有使用所選模型的權限。';
  if (statusCode >= 500) return 'OpenAI 服務暫時無法回應，已保留原本的示意推薦。';
  return cleanText(payload?.error?.message, 240) || 'LLM 請求失敗，請稍後再試。';
}

async function recommendActivities({ query, preferences, activities }) {
  const ids = activities.map(activity => activity.id);
  const schema = {
    type: 'object',
    properties: {
      understoodQuery: { type: 'string' },
      conditions: {
        type: 'object',
        properties: {
          time: { type: 'string' }, area: { type: 'string' },
          budget: { type: 'string' }, mobility: { type: 'string' }
        },
        required: ['time', 'area', 'budget', 'mobility'],
        additionalProperties: false
      },
      recommendations: {
        type: 'array', minItems: 1, maxItems: 3,
        items: {
          type: 'object',
          properties: { id: { type: 'string', enum: ids }, reason: { type: 'string' } },
          required: ['id', 'reason'], additionalProperties: false
        }
      },
      clarifyingQuestion: { type: 'string' }
    },
    required: ['understoodQuery', 'conditions', 'recommendations', 'clarifyingQuestion'],
    additionalProperties: false
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);
  try {
    const upstream = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST', signal: controller.signal,
      headers: { 'Authorization': `Bearer ${llmConfig.apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: llmConfig.model, store: false, max_output_tokens: 800,
        input: [
          {
            role: 'system',
            content: [{
              type: 'input_text',
              text: '你是台灣在地活動資訊整理助手。只可從提供的活動清單選擇，不得新增活動、時間、價格、資格或交通事實。使用台灣繁體中文，最多推薦 3 個，理由必須直接對應使用者條件與清單欄位。資訊不足時在 clarifyingQuestion 提出一個簡短問題，否則回傳空字串。'
            }]
          },
          {
            role: 'user',
            content: [{
              type: 'input_text',
              text: JSON.stringify({ request: query, userPreferences: preferences, availableActivities: activities })
            }]
          }
        ],
        text: { format: { type: 'json_schema', name: 'activity_recommendations', strict: true, schema } }
      })
    });
    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const error = new Error(upstreamError(upstream.status, payload));
      error.statusCode = upstream.status === 429 ? 429 : 502;
      throw error;
    }
    const text = outputText(payload);
    if (!text) throw new Error('LLM 沒有回傳可讀取的推薦結果。');
    const result = JSON.parse(text);
    const seen = new Set();
    result.recommendations = result.recommendations.filter(item => ids.includes(item.id) && !seen.has(item.id) && seen.add(item.id));
    return { result, responseId: payload.id || null, model: llmConfig.model };
  } catch (error) {
    if (error.name === 'AbortError') {
      const timeoutError = new Error('LLM 回應逾時，已改用原本的示意推薦。');
      timeoutError.statusCode = 504;
      throw timeoutError;
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

async function handleApi(request, response, pathname) {
  if (!isLocalRequest(request)) {
    sendJson(response, 403, { error: '只接受來自本機 Prototype 的請求。' });
    return;
  }
  if (request.method === 'GET' && pathname === '/api/llm/status') {
    sendJson(response, 200, {
      connected: Boolean(llmConfig.apiKey), model: llmConfig.model,
      source: llmConfig.apiKey ? llmConfig.source : 'none'
    });
    return;
  }
  if (request.method === 'POST' && pathname === '/api/llm/config') {
    try {
      const body = await readJson(request, 24_000);
      const apiKey = cleanText(body.apiKey, 300);
      const model = cleanText(body.model, 60) || 'gpt-5.6-luna';
      if (!/^sk-[A-Za-z0-9_-]{20,}$/.test(apiKey)) {
        sendJson(response, 400, { error: 'API key 格式不正確。請輸入以 sk- 開頭的 OpenAI API key。' });
        return;
      }
      if (!supportedModels.has(model)) {
        sendJson(response, 400, { error: '不支援這個模型選項。' });
        return;
      }
      llmConfig = { apiKey, model, source: 'runtime' };
      sendJson(response, 200, { connected: true, model, storage: 'server_memory_only' });
    } catch (error) {
      sendJson(response, error.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400, { error: '無法讀取設定內容。' });
    }
    return;
  }
  if (request.method === 'DELETE' && pathname === '/api/llm/config') {
    llmConfig = { apiKey: '', model: 'gpt-5.6-luna', source: 'runtime' };
    sendJson(response, 200, { connected: false });
    return;
  }
  if (request.method === 'POST' && pathname === '/api/llm/recommend') {
    if (!llmConfig.apiKey) {
      sendJson(response, 409, { error: '尚未設定 API key，請先到「我的」完成 LLM 連線。' });
      return;
    }
    try {
      const body = await readJson(request);
      const query = cleanText(body.query, 500);
      const activities = cleanCatalog(body.activities);
      if (!query || activities.length < 1) {
        sendJson(response, 400, { error: '請提供搜尋需求與可推薦活動。' });
        return;
      }
      const preferences = {
        areas: Array.isArray(body.preferences?.areas) ? body.preferences.areas.slice(0, 8).map(item => cleanText(item, 50)) : [],
        interests: Array.isArray(body.preferences?.interests) ? body.preferences.interests.slice(0, 8).map(item => cleanText(item, 50)) : [],
        mobility: Array.isArray(body.preferences?.mobility) ? body.preferences.mobility.slice(0, 8).map(item => cleanText(item, 50)) : []
      };
      sendJson(response, 200, await recommendActivities({ query, preferences, activities }));
    } catch (error) {
      sendJson(response, error.statusCode || 502, { error: cleanText(error.message, 260) || 'LLM 請求失敗。' });
    }
    return;
  }
  sendJson(response, 404, { error: '找不到這個 API。' });
}

const server = http.createServer(async (request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, `http://${request.headers.host}`).pathname);
  if (pathname.startsWith('/api/')) {
    await handleApi(request, response, pathname);
    return;
  }
  const requestedPath = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.resolve(root, `.${requestedPath}`);
  if (!filePath.startsWith(root + path.sep)) {
    response.writeHead(403).end('Forbidden');
    return;
  }
  fs.stat(filePath, (error, stat) => {
    if (error || !stat.isFile()) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
      return;
    }
    response.writeHead(200, {
      'Content-Type': types[path.extname(filePath)] || 'application/octet-stream',
      'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff'
    });
    fs.createReadStream(filePath).pipe(response);
  });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`樂伴 Prototype 已啟動：http://127.0.0.1:${port}`);
  console.log(`LLM：${llmConfig.apiKey ? `${llmConfig.model} 已設定（${llmConfig.source}）` : '尚未設定，可在 App「我的」頁連線'}`);
});
