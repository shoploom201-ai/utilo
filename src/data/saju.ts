// 한국 운세 시스템(사주) 화면 문구와 공통 자료. 계산은 src/lib/saju.ts, 언어별 문구는 src/data/saju/<lang>.ts
import type { Locale } from '../i18n';
import type { Relation } from '../lib/saju';
import en from './saju/en';
import ko from './saju/ko';
import ja from './saju/ja';
import es from './saju/es';
import de from './saju/de';
import fr from './saju/fr';
import zhHant from './saju/zh-hant';
import hi from './saju/hi';

export interface SajuText {
  ui: {
    birth: string;
    year: string;
    month: string;
    day: string;
    /** 음력 선택: 음력 생일을 쓰는 언어(ko·zh-hant)만 */
    lunar?: { solar: string; lunar: string; leap: string };
    time: string;
    timeHint: string;
    place: string;
    submit: string;
    badDate: string;
    badTime: string;
    chart: string;
    /** 연·월·일·시 기둥 */
    pillars: [string, string, string, string];
    unknown: string;
    balance: string;
    me: string;
    love: string;
    money: string;
    work: string;
    health: string;
    lucky: string;
    /** {el} */
    luckyIntro: string;
    direction: string;
    colors: string;
    numbers: string;
    cities: string;
    home: string;
    world: string;
    /** {colors} */
    avoid: string;
    yearly: string;
    firstHalf: string;
    secondHalf: string;
    allYear: string;
    /** {year} */
    monthly: string;
    /** {months} */
    bestMonths: string;
    timing: string;
    bestLove: string;
    bestMoney: string;
    bestWork: string;
    match: string;
    /** {type} {animals} */
    matchText: string;
    copy: string;
    copied: string;
    disclaimer: string;
    allTypes: string;
  };
  /** 목 화 토 금 수 */
  elements: { name: string; colors: string; dir: string; home: string; world: string; why: string; tip: string }[];
  /** 쥐 ~ 돼지 */
  animals: string[];
  /** 갑 ~ 계: 태어난 날의 천간으로 보는 10가지 유형 */
  stems: { nick: string; me: string; love: string; money: string; work: string }[];
  /** 월운 한 줄: 비견 겁재 식신 상관 편재 정재 편관 정관 편인 정인 */
  gods: string[];
  /** 연운: 비겁 식상 재성 관성 인성 */
  groups: { title: string; text: string; love: string; money: string; work: string; health: string }[];
  rel: Record<Relation, { label: string; text: string }>;
  /** 점수 78+ / 68+ / 56+ / 그 아래 */
  verdicts: { label: string; text: string }[];
}

export const SAJU: Record<Locale, SajuText> = { en, ko, ja, es, de, fr, 'zh-hant': zhHant, hi };

export const STEM_EMOJI = ['🌳', '🌿', '☀️', '🕯️', '⛰️', '🌾', '⚔️', '💎', '🌊', '🌧️'];
export const ANIMAL_EMOJI = ['🐭', '🐮', '🐯', '🐰', '🐲', '🐍', '🐴', '🐑', '🐵', '🐔', '🐶', '🐷'];
/** 오행 색(흰 글자 배경용)과 행운 색 견본 */
export const EL_COLOR = ['#2f7d4f', '#c53030', '#8f5d12', '#5f6b7a', '#2b5ea8'];
export const EL_SWATCH = [['#2f9e5b', '#3bb8a5'], ['#e03e3e', '#f2762e', '#f28ab2'], ['#e0b83a', '#c9a27c', '#8a5a33'], ['#ffffff', '#c3c9d1', '#d8b24a'], ['#1b2a4a', '#2f6fd0', '#16181c']];
export const EL_ARROW = ['→', '↓', '◎', '←', '↑'];
export const EL_NUMBERS = ['3, 8', '2, 7', '5, 10', '4, 9', '1, 6'];

/** 태어난 곳: [나라, 시간대, 대표 경도]. 이름은 Intl 로 각 언어 표기. 한 나라에 여러 시간대면 시간대 이름을 붙임 */
export const PLACES: [string, string, number][] = [
  ['KR', 'Asia/Seoul', 127], ['JP', 'Asia/Tokyo', 139.7], ['TW', 'Asia/Taipei', 121.5], ['HK', 'Asia/Hong_Kong', 114.2], ['CN', 'Asia/Shanghai', 116.4],
  ['IN', 'Asia/Kolkata', 78], ['SG', 'Asia/Singapore', 103.8], ['MY', 'Asia/Kuala_Lumpur', 101.7], ['TH', 'Asia/Bangkok', 100.5], ['VN', 'Asia/Ho_Chi_Minh', 106.7],
  ['PH', 'Asia/Manila', 121], ['ID', 'Asia/Jakarta', 106.8], ['NP', 'Asia/Kathmandu', 85.3], ['BD', 'Asia/Dhaka', 90.4], ['PK', 'Asia/Karachi', 70],
  ['AE', 'Asia/Dubai', 55.3], ['SA', 'Asia/Riyadh', 46.7], ['TR', 'Europe/Istanbul', 29], ['IL', 'Asia/Jerusalem', 35],
  ['US', 'America/New_York', -76], ['US', 'America/Chicago', -90], ['US', 'America/Denver', -106], ['US', 'America/Los_Angeles', -119], ['US', 'America/Anchorage', -149.9], ['US', 'Pacific/Honolulu', -157.8],
  ['CA', 'America/Toronto', -77], ['CA', 'America/Winnipeg', -97], ['CA', 'America/Edmonton', -113.7], ['CA', 'America/Vancouver', -123], ['CA', 'America/Halifax', -63.6],
  ['MX', 'America/Mexico_City', -99.1], ['GT', 'America/Guatemala', -90.5], ['CR', 'America/Costa_Rica', -84.1], ['PA', 'America/Panama', -79.5], ['CU', 'America/Havana', -82.4], ['DO', 'America/Santo_Domingo', -69.9],
  ['CO', 'America/Bogota', -74.1], ['VE', 'America/Caracas', -66.9], ['EC', 'America/Guayaquil', -79], ['PE', 'America/Lima', -77], ['BO', 'America/La_Paz', -68.1], ['CL', 'America/Santiago', -70.7],
  ['AR', 'America/Argentina/Buenos_Aires', -58.4], ['UY', 'America/Montevideo', -56.2], ['PY', 'America/Asuncion', -57.6], ['BR', 'America/Sao_Paulo', -46.6],
  ['GB', 'Europe/London', -0.1], ['IE', 'Europe/Dublin', -6.3], ['FR', 'Europe/Paris', 2.3], ['BE', 'Europe/Brussels', 4.4], ['NL', 'Europe/Amsterdam', 4.9], ['LU', 'Europe/Luxembourg', 6.1],
  ['DE', 'Europe/Berlin', 10], ['AT', 'Europe/Vienna', 16.4], ['CH', 'Europe/Zurich', 8.5], ['ES', 'Europe/Madrid', -3.7], ['ES', 'Atlantic/Canary', -15.6], ['PT', 'Europe/Lisbon', -9.1], ['IT', 'Europe/Rome', 12.5],
  ['PL', 'Europe/Warsaw', 21], ['CZ', 'Europe/Prague', 14.4], ['HU', 'Europe/Budapest', 19], ['RO', 'Europe/Bucharest', 26.1], ['GR', 'Europe/Athens', 23.7], ['UA', 'Europe/Kiev', 30.5],
  ['SE', 'Europe/Stockholm', 18.1], ['NO', 'Europe/Oslo', 10.8], ['DK', 'Europe/Copenhagen', 12.6], ['FI', 'Europe/Helsinki', 24.9], ['RU', 'Europe/Moscow', 37.6],
  ['MA', 'Africa/Casablanca', -7.6], ['DZ', 'Africa/Algiers', 3.1], ['TN', 'Africa/Tunis', 10.2], ['SN', 'Africa/Dakar', -17.4], ['CI', 'Africa/Abidjan', -4], ['EG', 'Africa/Cairo', 31.2], ['NG', 'Africa/Lagos', 3.4], ['KE', 'Africa/Nairobi', 36.8], ['ZA', 'Africa/Johannesburg', 28],
  ['AU', 'Australia/Sydney', 151.2], ['AU', 'Australia/Brisbane', 153], ['AU', 'Australia/Adelaide', 138.6], ['AU', 'Australia/Perth', 115.9], ['NZ', 'Pacific/Auckland', 174.8],
];
export const DEFAULT_ZONE: Record<Locale, string> = {
  en: 'America/New_York', ko: 'Asia/Seoul', ja: 'Asia/Tokyo', es: 'Europe/Madrid', de: 'Europe/Berlin', fr: 'Europe/Paris', 'zh-hant': 'Asia/Taipei', hi: 'Asia/Kolkata',
};
