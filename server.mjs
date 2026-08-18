import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 4173);
const defaultModels = { openai: 'gpt-5.6-luna', gemini: 'gemini-2.5-flash' };
const supportedModels = {
  openai: new Set(['gpt-5.6-luna', 'gpt-5.6-terra', 'gpt-5.6-sol']),
  gemini: new Set(['gemini-2.5-flash'])
};
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png'
};
const cultureSource = {
  id: 'taipei-culture-express',
  name: '臺北市文化局文化快遞',
  endpoint: 'https://cultureexpress.taipei/OpenData/Event/C000003',
  datasetUrl: 'https://data.taipei/dataset/detail?id=9a7af75b-9abd-4ac1-b359-685fbd7dac23'
};
const officialActivityCache = { activities: [], fetchedAt: 0 };
const officialActivityCacheTtl = 15 * 60 * 1000;

function initialLlmConfig() {
  const requestedProvider = cleanText(process.env.LLM_PROVIDER, 20).toLowerCase();
  const provider = requestedProvider === 'gemini' || (!process.env.OPENAI_API_KEY && process.env.GEMINI_API_KEY)
    ? 'gemini'
    : 'openai';
  const apiKey = provider === 'gemini' ? process.env.GEMINI_API_KEY : process.env.OPENAI_API_KEY;
  const requestedModel = provider === 'gemini' ? process.env.GEMINI_MODEL : process.env.OPENAI_MODEL;
  const model = supportedModels[provider].has(requestedModel) ? requestedModel : defaultModels[provider];
  return { provider, apiKey: apiKey || '', model, source: apiKey ? 'environment' : 'runtime' };
}

// Prototype-only runtime configuration. The key is never written to disk.
let llmConfig = initialLlmConfig();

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

function safeHttpUrl(value, fallback = '') {
  try {
    const url = new URL(cleanText(value, 500));
    return ['http:', 'https:'].includes(url.protocol) ? url.href : fallback;
  } catch {
    return fallback;
  }
}

function parseTaipeiDate(value) {
  const normalized = cleanText(value, 40).replace(' ', 'T');
  const date = new Date(`${normalized}+08:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatOfficialDate(start, end) {
  const dateFormat = new Intl.DateTimeFormat('zh-TW', {
    timeZone: 'Asia/Taipei', month: 'long', day: 'numeric', weekday: 'short'
  });
  const timeFormat = new Intl.DateTimeFormat('zh-TW', {
    timeZone: 'Asia/Taipei', hour: '2-digit', minute: '2-digit', hour12: false
  });
  const sameDay = start.toLocaleDateString('en-CA', { timeZone: 'Asia/Taipei' }) === end.toLocaleDateString('en-CA', { timeZone: 'Asia/Taipei' });
  return {
    date: sameDay ? dateFormat.format(start) : `${dateFormat.format(start)}－${dateFormat.format(end)}`,
    time: sameDay ? `${timeFormat.format(start)}–${timeFormat.format(end)}` : '各場次時間請查看主辦資訊'
  };
}

function normalizeOfficialActivity(item) {
  const start = parseTaipeiDate(item?.SessionStartDate || item?.StartDate);
  const end = parseTaipeiDate(item?.SessionEndDate || item?.EndDate);
  if (!start || !end || end.getTime() < Date.now() || cleanText(item?.City, 20) !== '臺北市') return null;
  const { date, time } = formatOfficialDate(start, end);
  const sourceUrl = safeHttpUrl(item?.WebsiteLink || item?.RelatedLink || item?.TicketPurchaseLink, cultureSource.datasetUrl);
  const ticketType = cleanText(item?.TicketType, 30);
  const ticketPrice = cleanText(item?.TicketPrice, 100);
  const price = ticketType.includes('免費') ? '免費' : ticketPrice || ticketType || '費用未提供';
  return {
    id: `culture-${cleanText(item?.ID, 80)}-${start.getTime()}`,
    sourceId: cleanText(item?.ID, 80),
    title: cleanText(item?.Caption, 120),
    category: cleanText(item?.Category, 40) || '藝文活動',
    organizer: cleanText(item?.Company, 100) || '主辦單位未提供',
    date,
    time,
    startsAt: start.toISOString(),
    endsAt: end.toISOString(),
    area: cleanText(item?.Area, 30) || '行政區未提供',
    venue: cleanText(item?.Venue, 120) || '場地未提供',
    address: cleanText(item?.Address, 160) || '地址未提供',
    price,
    ticketType: ticketType || '票價類型未提供',
    registrationUrl: safeHttpUrl(item?.TicketPurchaseLink),
    officialSourceUrl: sourceUrl,
    sourceUpdatedAt: cleanText(item?.CreateDate, 40) || '更新時間未提供',
    eligibility: '主辦單位未提供高齡資格',
    accessibility: '主辦單位未提供步行與無障礙資訊'
  };
}

async function fetchOfficialActivities(force = false) {
  const age = Date.now() - officialActivityCache.fetchedAt;
  if (!force && officialActivityCache.activities.length && age < officialActivityCacheTtl) {
    return { activities: officialActivityCache.activities, cache: 'fresh' };
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12_000);
  try {
    const upstream = await fetch(cultureSource.endpoint, {
      signal: controller.signal,
      headers: { Accept: 'application/json', 'User-Agent': 'LebanPrototype/0.7 (+local-prototype)' }
    });
    if (!upstream.ok) throw new Error(`UPSTREAM_${upstream.status}`);
    const payload = await upstream.json();
    if (!Array.isArray(payload)) throw new Error('INVALID_SOURCE_PAYLOAD');
    const activities = payload.map(normalizeOfficialActivity).filter(item => item?.sourceId && item.title);
    const unique = [...new Map(activities.map(item => [item.id, item])).values()].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
    if (!unique.length) throw new Error('EMPTY_SOURCE_PAYLOAD');
    officialActivityCache.activities = unique;
    officialActivityCache.fetchedAt = Date.now();
    return { activities: unique, cache: 'live' };
  } catch (error) {
    if (officialActivityCache.activities.length) return { activities: officialActivityCache.activities, cache: 'stale' };
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

function openAiOutputText(apiResponse) {
  if (typeof apiResponse.output_text === 'string') return apiResponse.output_text;
  for (const output of apiResponse.output || []) {
    for (const content of output.content || []) {
      if (content.type === 'output_text' && typeof content.text === 'string') return content.text;
    }
  }
  return '';
}

function geminiOutputText(apiResponse) {
  return (apiResponse.candidates || [])
    .flatMap(candidate => candidate?.content?.parts || [])
    .map(part => typeof part?.text === 'string' ? part.text : '')
    .join('');
}

function upstreamError(provider, statusCode, payload) {
  const upstreamMessage = cleanText(payload?.error?.message, 240);
  if (statusCode === 400 && provider === 'gemini' && (payload?.error?.status === 'API_KEY_INVALID' || /api key.*(invalid|not valid)/i.test(upstreamMessage))) {
    return 'Gemini API key 無效或已失效，請回到「我的」重新設定。';
  }
  if (statusCode === 401) return 'API key 無效或已失效，請回到「我的」重新設定。';
  if (statusCode === 429) return 'API 使用量已達限制，請稍後再試或檢查帳戶額度。';
  if (statusCode === 403) return '這組 API key 沒有使用所選模型的權限。';
  if (statusCode >= 500) return `${provider === 'gemini' ? 'Gemini' : 'OpenAI'} 服務暫時無法回應，已保留原本的示意推薦。`;
  return upstreamMessage || 'LLM 請求失敗，請稍後再試。';
}

function recommendationSchema(ids) {
  return {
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
}

function validatedRecommendations(result, ids) {
  if (!result || typeof result !== 'object' || !Array.isArray(result.recommendations)) {
    throw new Error('LLM 回傳格式不完整，已改用原本的示意推薦。');
  }
  const seen = new Set();
  const recommendations = result.recommendations
    .filter(item => item && ids.includes(item.id) && typeof item.reason === 'string' && item.reason.trim())
    .filter(item => !seen.has(item.id) && seen.add(item.id))
    .slice(0, 3)
    .map(item => ({ id: item.id, reason: cleanText(item.reason, 300) }));
  if (!recommendations.length) throw new Error('LLM 沒有選出可顯示的活動。');
  return {
    understoodQuery: cleanText(result.understoodQuery, 300),
    conditions: {
      time: cleanText(result.conditions?.time, 100),
      area: cleanText(result.conditions?.area, 100),
      budget: cleanText(result.conditions?.budget, 100),
      mobility: cleanText(result.conditions?.mobility, 100)
    },
    recommendations,
    clarifyingQuestion: cleanText(result.clarifyingQuestion, 240)
  };
}

async function openAiRecommendations({ query, preferences, activities, schema, signal }) {
  const upstream = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST', signal,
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
          content: [{ type: 'input_text', text: JSON.stringify({ request: query, userPreferences: preferences, availableActivities: activities }) }]
        }
      ],
      text: { format: { type: 'json_schema', name: 'activity_recommendations', strict: true, schema } }
    })
  });
  const payload = await upstream.json().catch(() => ({}));
  if (!upstream.ok) {
    const error = new Error(upstreamError('openai', upstream.status, payload));
    error.statusCode = upstream.status === 429 ? 429 : 502;
    throw error;
  }
  return { text: openAiOutputText(payload), responseId: payload.id || null };
}

async function geminiRecommendations({ query, preferences, activities, schema, signal }) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(llmConfig.model)}:generateContent`;
  const upstream = await fetch(endpoint, {
    method: 'POST', signal,
    headers: { 'x-goog-api-key': llmConfig.apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{
          text: '你是台灣在地活動資訊整理助手。只可從提供的活動清單選擇，不得新增活動、時間、價格、資格或交通事實。使用台灣繁體中文，最多推薦 3 個，理由必須直接對應使用者條件與清單欄位。資訊不足時在 clarifyingQuestion 提出一個簡短問題，否則回傳空字串。'
        }]
      },
      contents: [{
        role: 'user',
        parts: [{ text: JSON.stringify({ request: query, userPreferences: preferences, availableActivities: activities }) }]
      }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseJsonSchema: schema,
        maxOutputTokens: 800
      }
    })
  });
  const payload = await upstream.json().catch(() => ({}));
  if (!upstream.ok) {
    const error = new Error(upstreamError('gemini', upstream.status, payload));
    error.statusCode = upstream.status === 429 ? 429 : 502;
    throw error;
  }
  return { text: geminiOutputText(payload), responseId: payload.responseId || null };
}

async function recommendActivities({ query, preferences, activities }) {
  const ids = activities.map(activity => activity.id);
  const schema = recommendationSchema(ids);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);
  try {
    const response = llmConfig.provider === 'gemini'
      ? await geminiRecommendations({ query, preferences, activities, schema, signal: controller.signal })
      : await openAiRecommendations({ query, preferences, activities, schema, signal: controller.signal });
    const text = response.text;
    if (!text) throw new Error('LLM 沒有回傳可讀取的推薦結果。');
    const result = validatedRecommendations(JSON.parse(text), ids);
    return { result, responseId: response.responseId, provider: llmConfig.provider, model: llmConfig.model };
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

async function handleApi(request, response, requestUrl) {
  const { pathname } = requestUrl;
  if (!isLocalRequest(request)) {
    sendJson(response, 403, { error: '只接受來自本機 Prototype 的請求。' });
    return;
  }
  if (request.method === 'GET' && pathname === '/api/activities') {
    try {
      const area = cleanText(requestUrl.searchParams.get('area'), 30);
      const force = requestUrl.searchParams.get('refresh') === '1';
      const result = await fetchOfficialActivities(force);
      const matching = area ? result.activities.filter(item => item.area === area) : result.activities;
      sendJson(response, 200, {
        source: { id: cultureSource.id, name: cultureSource.name, url: cultureSource.datasetUrl, official: true },
        fetchedAt: new Date(officialActivityCache.fetchedAt).toISOString(),
        cache: result.cache,
        area: area || '臺北市',
        activities: matching.slice(0, 12)
      });
    } catch {
      sendJson(response, 502, { error: '臺北市官方活動來源暫時無法讀取，請稍後再試。' });
    }
    return;
  }
  if (request.method === 'GET' && pathname === '/api/llm/status') {
    sendJson(response, 200, {
      connected: Boolean(llmConfig.apiKey), provider: llmConfig.provider, model: llmConfig.model,
      source: llmConfig.apiKey ? llmConfig.source : 'none'
    });
    return;
  }
  if (request.method === 'POST' && pathname === '/api/llm/config') {
    try {
      const body = await readJson(request, 24_000);
      const provider = cleanText(body.provider, 20).toLowerCase() || 'openai';
      const apiKey = cleanText(body.apiKey, 300);
      if (!supportedModels[provider]) {
        sendJson(response, 400, { error: '不支援這個 LLM 供應商。' });
        return;
      }
      const model = cleanText(body.model, 60) || defaultModels[provider];
      if (provider === 'openai' && !/^sk-[A-Za-z0-9_-]{20,}$/.test(apiKey)) {
        sendJson(response, 400, { error: 'API key 格式不正確。請輸入以 sk- 開頭的 OpenAI API key。' });
        return;
      }
      if (provider === 'gemini' && !/^[A-Za-z0-9_-]{20,}$/.test(apiKey)) {
        sendJson(response, 400, { error: 'Gemini API key 格式不正確，請從 Google AI Studio 複製完整 key。' });
        return;
      }
      if (!supportedModels[provider].has(model)) {
        sendJson(response, 400, { error: '不支援這個模型選項。' });
        return;
      }
      llmConfig = { provider, apiKey, model, source: 'runtime' };
      sendJson(response, 200, { connected: true, provider, model, storage: 'server_memory_only' });
    } catch (error) {
      sendJson(response, error.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400, { error: '無法讀取設定內容。' });
    }
    return;
  }
  if (request.method === 'DELETE' && pathname === '/api/llm/config') {
    llmConfig = { provider: 'openai', apiKey: '', model: defaultModels.openai, source: 'runtime' };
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
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);
  const pathname = decodeURIComponent(requestUrl.pathname);
  if (pathname.startsWith('/api/')) {
    requestUrl.pathname = pathname;
    await handleApi(request, response, requestUrl);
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
  console.log(`LLM：${llmConfig.apiKey ? `${llmConfig.provider}/${llmConfig.model} 已設定（${llmConfig.source}）` : '尚未設定，可在 App「我的」頁連線'}`);
});
