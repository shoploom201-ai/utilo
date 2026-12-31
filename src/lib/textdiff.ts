// 텍스트 비교(diff). 화면(src/widgets/TextDiff.astro)과 검증 스크립트가 같이 씁니다.
// 두 글을 줄·단어·글자 단위로 나눠 가장 긴 공통 부분열(LCS)로 "그대로/지운 것/새로 넣은 것"을 구합니다.

export type Mode = 'line' | 'word' | 'char';
export type Op = 'eq' | 'del' | 'ins';
export type Piece = { op: Op; text: string };
export type Options = { mode: Mode; ignoreCase: boolean; ignoreSpace: boolean };

/** 비교 칸 수(원문 조각 × 새 글 조각)의 상한. 넘으면 null 을 돌려줍니다. */
export const MAX_CELLS = 6_000_000;

const segCache = new Map<string, Intl.Segmenter>();
function segments(text: string, granularity: 'grapheme' | 'word'): string[] {
  if (typeof Intl === 'undefined' || !('Segmenter' in Intl)) return granularity === 'word' ? text.split(/(\s+)/u).filter(Boolean) : [...text];
  let seg = segCache.get(granularity);
  if (!seg) segCache.set(granularity, (seg = new Intl.Segmenter(undefined, { granularity })));
  return Array.from(seg.segment(text), (s) => s.segment);
}

/** 글을 조각으로 나눕니다. 줄 단위는 줄바꿈을 조각 끝에 붙여 두어 다시 이어 붙이면 원문이 됩니다. */
export function tokenize(text: string, mode: Mode): string[] {
  if (mode === 'line') return text.match(/[^\n]*\n|[^\n]+$/gu) ?? [];
  if (mode === 'char') return segments(text, 'grapheme');
  return segments(text, 'word');
}

function key(tok: string, o: Options): string {
  let k = tok;
  if (o.ignoreSpace) k = o.mode === 'line' ? k.replace(/\r?\n$/u, '').trim().replace(/\s+/gu, ' ') : k.replace(/\s+/gu, ' ');
  else if (o.mode === 'line') k = k.replace(/\r?\n$/u, '');
  if (o.ignoreCase) k = k.toLowerCase();
  return k;
}

/** 두 조각 목록의 LCS 로 편집 목록을 만듭니다. 너무 크면 null. */
export function diffTokens(a: string[], b: string[], ka: string[], kb: string[]): Piece[] | null {
  let s = 0;
  while (s < a.length && s < b.length && ka[s] === kb[s]) s++;
  let ea = a.length, eb = b.length;
  while (ea > s && eb > s && ka[ea - 1] === kb[eb - 1]) { ea--; eb--; }
  const n = ea - s, m = eb - s;
  if ((n + 1) * (m + 1) > MAX_CELLS) return null;
  const w = m + 1;
  const dp = new Uint32Array((n + 1) * w);
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i * w + j] = ka[s + i] === kb[s + j] ? dp[(i + 1) * w + j + 1] + 1 : Math.max(dp[(i + 1) * w + j], dp[i * w + j + 1]);
  const out: Piece[] = [];
  for (let i = 0; i < s; i++) out.push({ op: 'eq', text: b[i] });
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && ka[s + i] === kb[s + j]) { out.push({ op: 'eq', text: b[s + j] }); i++; j++; }
    else if (i < n && (j === m || dp[(i + 1) * w + j] >= dp[i * w + j + 1])) { out.push({ op: 'del', text: a[s + i] }); i++; }
    else { out.push({ op: 'ins', text: b[s + j] }); j++; }
  }
  for (let k = eb; k < b.length; k++) out.push({ op: 'eq', text: b[k] });
  return out;
}

/** 같은 종류가 이어지면 하나로 합칩니다. */
export function merge(pieces: Piece[]): Piece[] {
  const out: Piece[] = [];
  for (const p of pieces) {
    const last = out[out.length - 1];
    if (last && last.op === p.op) last.text += p.text;
    else out.push({ ...p });
  }
  return out;
}

export function compare(original: string, changed: string, o: Options): Piece[] | null {
  const norm = (s: string) => s.replace(/\r\n?/gu, '\n');
  const a = tokenize(norm(original), o.mode), b = tokenize(norm(changed), o.mode);
  const ka = a.map((x) => key(x, o)), kb = b.map((x) => key(x, o));
  const d = diffTokens(a, b, ka, kb);
  return d ? merge(d) : null;
}

/** 지운 조각과 새로 넣은 조각이 한 쌍이면, 그 안에서 단어 단위로 한 번 더 비교합니다 (줄 단위용). */
export function refine(del: string, ins: string, o: Options): Piece[] | null {
  const sub: Options = { ...o, mode: 'word' };
  return compare(del, ins, sub);
}

export function summarize(pieces: Piece[], mode: Mode): { added: number; removed: number; same: number } {
  let added = 0, removed = 0, same = 0;
  for (const p of pieces) {
    const n = tokenize(p.text, mode).length;
    if (p.op === 'ins') added += n; else if (p.op === 'del') removed += n; else same += n;
  }
  return { added, removed, same };
}
