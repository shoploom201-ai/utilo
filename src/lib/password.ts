// 비밀번호 생성. 난수는 브라우저 crypto.getRandomValues 만 사용하고 서버로 보내지 않습니다.
export type PwOptions = { length: number; lower: boolean; upper: boolean; digits: boolean; symbols: boolean; noAmbiguous: boolean };

export const SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?/~',
} as const;
/** 헷갈리기 쉬운 글자: 소문자 i·l·o, 대문자 I·L·O, 숫자 0·1 */
export const AMBIGUOUS = 'ilLIoO01';

export type RandInt = (maxExclusive: number) => number;

/** 편향 없는 0 ≤ n < max 난수 (거절 샘플링) */
export const cryptoInt: RandInt = (max) => {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  for (;;) {
    crypto.getRandomValues(buf);
    if (buf[0] < limit) return buf[0] % max;
  }
};

export function activeSets(o: PwOptions): string[] {
  const strip = (s: string) => (o.noAmbiguous ? [...s].filter((c) => !AMBIGUOUS.includes(c)).join('') : s);
  const out: string[] = [];
  if (o.lower) out.push(strip(SETS.lower));
  if (o.upper) out.push(strip(SETS.upper));
  if (o.digits) out.push(strip(SETS.digits));
  if (o.symbols) out.push(strip(SETS.symbols));
  return out;
}

export const poolSize = (o: PwOptions) => activeSets(o).reduce((n, s) => n + s.length, 0);

/** 어림 엔트로피(비트) = 길이 × log2(후보 글자 수) */
export const entropyBits = (o: PwOptions) => {
  const p = poolSize(o);
  return p > 1 ? o.length * Math.log2(p) : 0;
};

/** 선택한 종류가 모두 한 글자 이상 들어가도록 만든 뒤 섞습니다. 종류가 없으면 빈 문자열. */
export function generate(o: PwOptions, rand: RandInt = cryptoInt): string {
  const sets = activeSets(o);
  if (!sets.length) return '';
  const len = Math.max(o.length, sets.length);
  const pool = sets.join('');
  const chars: string[] = sets.map((s) => s[rand(s.length)]);
  while (chars.length < len) chars.push(pool[rand(pool.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

export type Strength = 'weak' | 'fair' | 'good' | 'strong';
/** 이 도구의 단순 기준: 40 미만 약함, 60 미만 보통, 80 미만 좋음, 그 이상 매우 좋음 */
export const strengthOf = (bits: number): Strength => (bits < 40 ? 'weak' : bits < 60 ? 'fair' : bits < 80 ? 'good' : 'strong');
