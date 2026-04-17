import { translationCache } from '../utils/cache.js';
import { sanitizeForTranslation } from '../utils/text.js';

function normalizeLocaleToDeepL(locale) {
  if (!locale || typeof locale !== 'string') return 'EN';
  const lc = locale.replace('_', '-');

  // DeepL expects specific codes; keep common region variants where meaningful.
  const lower = lc.toLowerCase();
  if (lower === 'en-us') return 'EN-US';
  if (lower === 'en-gb') return 'EN-GB';
  if (lower === 'pt-br') return 'PT-BR';
  if (lower === 'pt-pt' || lower === 'pt') return 'PT-PT';
  if (lower.startsWith('zh')) return 'ZH';
  if (lower.startsWith('nb') || lower.startsWith('no')) return 'NB';

  const base = lower.split('-')[0];
  const map = {
    ar: 'AR',
    bg: 'BG',
    cs: 'CS',
    da: 'DA',
    de: 'DE',
    el: 'EL',
    en: 'EN',
    es: 'ES',
    et: 'ET',
    fi: 'FI',
    fr: 'FR',
    hu: 'HU',
    id: 'ID',
    it: 'IT',
    ja: 'JA',
    ko: 'KO',
    lt: 'LT',
    lv: 'LV',
    nl: 'NL',
    pl: 'PL',
    ro: 'RO',
    ru: 'RU',
    sk: 'SK',
    sl: 'SL',
    sv: 'SV',
    tr: 'TR',
    uk: 'UK',
    vi: 'VI',
    hi: 'HI',
  };
  return map[base] ?? 'EN';
}

function primaryLang(code) {
  if (!code) return '';
  return String(code).split('-')[0].toUpperCase();
}

async function deeplTranslate({ text, targetLang, apiKey }) {
  const isFree = true; // default to free endpoint; most keys used there
  const baseUrl = isFree ? 'https://api-free.deepl.com' : 'https://api.deepl.com';
  const url = `${baseUrl}/v2/translate`;

  const body = new URLSearchParams();
  body.set('text', text);
  body.set('target_lang', targetLang);

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `DeepL-Auth-Key ${apiKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
  });

  const raw = await res.text();
  if (!res.ok) {
    const hint = raw?.slice(0, 500);
    throw new Error(`DeepL API error (${res.status}): ${hint}`);
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error('DeepL API returned invalid JSON.');
  }

  const first = data?.translations?.[0];
  const translatedText = first?.text;
  const detectedSource = first?.detected_source_language;
  if (!translatedText) throw new Error('DeepL API returned no translation.');

  return { translatedText, detectedSource };
}

function normalizeLocaleToGoogle(locale) {
  if (!locale || typeof locale !== 'string') return 'en';
  return locale.replace('_', '-').toLowerCase().split('-')[0] || 'en';
}

async function googleTranslate({ text, targetLocale }) {
  const tl = normalizeLocaleToGoogle(targetLocale);
  const url =
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(tl)}` +
    `&dt=t&q=${encodeURIComponent(text)}`;

  const res = await fetch(url, { method: 'GET' });
  const raw = await res.text();
  if (!res.ok) {
    const hint = raw?.slice(0, 500);
    throw new Error(`Google Translate API error (${res.status}): ${hint}`);
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error('Google Translate API returned invalid JSON.');
  }

  const segments = data?.[0];
  const detectedSource = data?.[2];
  const translatedText = Array.isArray(segments)
    ? segments.map((s) => (Array.isArray(s) ? s[0] : '')).join('')
    : '';

  if (!translatedText) throw new Error('Google Translate API returned no translation.');
  return { translatedText, detectedSource };
}

export async function translateText({ text, messageId, targetLocale }) {
  const apiKey = process.env.DEEPL_API_KEY;
  if (!text || !text.trim()) {
    throw new Error('No text to translate.');
  }

  const cleaned = sanitizeForTranslation(text);
  if (!cleaned || cleaned.trim().length < 2) {
    throw new Error('No translatable text (only URL/code/whitespace).');
  }

  const targetLang = normalizeLocaleToDeepL(targetLocale ?? 'en');
  const cacheKey = `${messageId ?? 'adhoc'}:${targetLang}`;
  const cached = translationCache.get(cacheKey);
  if (cached) return cached;

  let translatedText;
  let detectedSource;

  if (apiKey) {
    try {
      ({ translatedText, detectedSource } = await deeplTranslate({
        text: cleaned,
        targetLang,
        apiKey,
      }));
    } catch {
      // fallback
      ({ translatedText, detectedSource } = await googleTranslate({ text: cleaned, targetLocale }));
    }
  } else {
    ({ translatedText, detectedSource } = await googleTranslate({ text: cleaned, targetLocale }));
  }

  const result = {
    targetLang,
    detectedSource,
    translatedText,
    alreadyInTargetLanguage:
      primaryLang(detectedSource) !== '' && primaryLang(detectedSource) === primaryLang(targetLang),
  };

  translationCache.set(cacheKey, result);
  return result;
}

