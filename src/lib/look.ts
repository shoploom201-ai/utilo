// 화면 꾸밈용: 도구별 아이콘, 분야별 색, 홈 상단 작은 문구 (8개 언어)
import type { Locale } from '../i18n';
import type { Category, ToolId } from '../tools';

export const toolIcon: Record<ToolId, string> = {
  'char-count': '✍️',
  'text-compare': '🆚',
  metronome: '🥁',
  tuner: '🎸',
  sudoku: '🧩',
  'focus-timer': '⏱️',
  'date-calculator': '📅',
  'typing-practice': '⌨️',
  'vat-calculator': '🧾',
  'us-paycheck': '💵',
  'jp-takehome': '💴',
  mortgage: '🏠',
  'debt-payoff': '📉',
  'self-employed-tax': '🧮',
  'saas-cost': '☁️',
  'import-cost': '📦',
  'loan-calculator': '🏦',
  'compound-interest-calculator': '📈',
  'image-compressor': '🗜️',
  'image-to-pdf': '📄',
  'qr-code': '🔳',
  'car-diagnosis': '🚗',
  'fuel-economy': '⛽',
  phrasebook: '💬',
  'transit-cards': '🚇',
  trekking: '🥾',
  laundromat: '🧺',
  'time-zone-converter': '🌍',
  'personality-test': '🧠',
  saju: '🔮',
  'spin-wheel': '🎡',
  'password-generator': '🔑',
};

/** 분야마다 하나의 색 (보라 계열은 쓰지 않음) */
export const categoryTone: Record<Category | 'radio', string> = {
  writing: '#b45309',
  study: '#2f5bff',
  puzzle: '#ff5a36',
  fun: '#f0386b',
  music: '#0ea5a4',
  tax: '#e08a00',
  finance: '#16a34a',
  business: '#0284c7',
  travel: '#0891b2',
  car: '#dc2626',
  image: '#65a30d',
  radio: '#ff5a36',
};

export const heroUi: Record<Locale, { tools: string; langs: string; free: string; browse: string }> = {
  ko: { tools: '개 무료 도구', langs: '8개 언어', free: '가입·설치 없음', browse: '분야별로 보기' },
  en: { tools: ' free tools', langs: '8 languages', free: 'No sign-up, no install', browse: 'Browse by topic' },
  ja: { tools: '個の無料ツール', langs: '8言語', free: '登録・インストール不要', browse: 'ジャンルから探す' },
  es: { tools: ' herramientas gratis', langs: '8 idiomas', free: 'Sin registro ni instalación', browse: 'Explorar por tema' },
  de: { tools: ' kostenlose Tools', langs: '8 Sprachen', free: 'Ohne Anmeldung und Installation', browse: 'Nach Thema stöbern' },
  fr: { tools: ' outils gratuits', langs: '8 langues', free: 'Sans inscription ni installation', browse: 'Parcourir par thème' },
  'zh-hant': { tools: ' 個免費工具', langs: '8 種語言', free: '免註冊・免安裝', browse: '依主題瀏覽' },
  hi: { tools: ' मुफ़्त टूल', langs: '8 भाषाएँ', free: 'साइन-अप या इंस्टॉल नहीं', browse: 'विषय के अनुसार देखें' },
};
