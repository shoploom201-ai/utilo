// 글자수 세기 계산. 화면(src/widgets/CharCount.astro)과 검증 스크립트가 같이 씁니다.
// 글자는 "사람이 보는 한 글자"(grapheme) 단위로 셉니다: 이모지 👍🏽, 힌디어 결합 문자 क्षि 도 한 글자.

export type CountLang = 'ko' | 'en' | 'ja' | 'es' | 'de' | 'fr' | 'zh-hant' | 'hi';

/** 1분에 읽는/말하는 양. unit 'w' = 단어, 'c' = 공백 뺀 글자.
 *  읽기: Brysbaert(2019) 묵독 속도 메타분석을 기본으로, 한·일·중은 글자 기준 흔히 쓰는 값.
 *  말하기: 발표·방송에서 흔히 쓰는 속도. 모두 대략적인 값. */
export const PACE: Record<CountLang, { unit: 'w' | 'c'; read: number; speak: number }> = {
  en: { unit: 'w', read: 238, speak: 150 },
  es: { unit: 'w', read: 218, speak: 150 },
  de: { unit: 'w', read: 179, speak: 120 },
  fr: { unit: 'w', read: 195, speak: 140 },
  hi: { unit: 'w', read: 160, speak: 120 },
  ko: { unit: 'c', read: 500, speak: 300 },
  ja: { unit: 'c', read: 500, speak: 300 },
  'zh-hant': { unit: 'c', read: 300, speak: 220 },
};

const segCache = new Map<string, Intl.Segmenter>();
function graphemes(text: string, lang: string): string[] {
  if (typeof Intl === 'undefined' || !('Segmenter' in Intl)) return [...text];
  let seg = segCache.get(lang);
  if (!seg) segCache.set(lang, (seg = new Intl.Segmenter(lang, { granularity: 'grapheme' })));
  return Array.from(seg.segment(text), (s) => s.segment);
}

const isSpace = (g: string) => /^\s+$/u.test(g);
// 반각: ASCII 글자·기호와 반각 가타카나
const isHankaku = (g: string) => /^[!-~｡-ﾟ]+$/u.test(g);

export type Stats = {
  chars: number; // 공백·줄바꿈 포함
  noSpace: number; // 공백·줄바꿈 제외
  words: number; // 공백으로 나뉜 덩어리 중 글자나 숫자가 있는 것 (한국어는 어절)
  sentences: number;
  lines: number;
  paragraphs: number;
  utf8: number; // UTF-8 바이트
  bytesKo: number; // 한글 등 2바이트, 영문·숫자·공백 1바이트 (줄바꿈 1)
  zenkaku: number;
  hankaku: number;
  han: number; // 한자
  punct: number; // 문장 부호
  manuscriptRows: number; // 400자 원고지(20자 × 20줄) 기준 줄 수
  readSec: number;
  speakSec: number;
};

export function countText(text: string, lang: CountLang): Stats {
  const t = text.replace(/\r\n?/g, '\n');
  const gs = graphemes(t, lang);
  const noSpace = gs.filter((g) => !isSpace(g));
  const words = t.split(/\s+/u).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  const sentences = t
    .split(/(?<=[.!?…।]["'”’)]*)\s+|(?<=[。！？][」』）]?)(?![」』）])|\n+/u)
    .filter((s) => /[\p{L}\p{N}]/u.test(s)).length;
  const lineList = t.length ? t.split('\n') : [];
  const paragraphs = t.split(/\n\s*\n/u).filter((p) => p.trim()).length;
  let bytesKo = 0;
  for (const ch of t) bytesKo += ch.codePointAt(0)! < 0x80 ? 1 : 2;
  // 원고지: 문단(줄바꿈)마다 새 줄에서 시작, 한 줄 20칸. 빈 줄도 한 줄. 끝의 빈 줄은 세지 않음.
  const rowsLines = [...lineList];
  while (rowsLines.length && !rowsLines[rowsLines.length - 1].trim()) rowsLines.pop();
  const manuscriptRows = rowsLines.reduce((n, l) => n + Math.max(1, Math.ceil(graphemes(l, lang).length / 20)), 0);
  const pace = PACE[lang];
  const amount = pace.unit === 'w' ? words : noSpace.length;
  return {
    chars: gs.length,
    noSpace: noSpace.length,
    words,
    sentences,
    lines: lineList.length,
    paragraphs,
    utf8: new TextEncoder().encode(t).length,
    bytesKo,
    zenkaku: noSpace.filter((g) => !isHankaku(g)).length,
    hankaku: noSpace.filter(isHankaku).length,
    han: noSpace.filter((g) => /\p{Script=Han}/u.test(g)).length,
    punct: noSpace.filter((g) => /^\p{P}+$/u.test(g)).length,
    manuscriptRows,
    readSec: Math.round((amount / pace.read) * 60),
    speakSec: Math.round((amount / pace.speak) * 60),
  };
}
