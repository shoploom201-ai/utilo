// 날짜 계산 로직. 모든 날짜는 UTC 자정 기준 "일 번호"로 다루어 서머타임·시간대 영향을 받지 않는다.
export type YMD = { y: number; m: number; d: number };

const DAY = 86_400_000;

/** "YYYY-MM-DD" → YMD (잘못된 날짜면 null) */
export function parseISO(s: string): YMD | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const v = { y: +m[1], m: +m[2], d: +m[3] };
  const back = fromDayNumber(toDayNumber(v));
  return back.y === v.y && back.m === v.m && back.d === v.d ? v : null;
}

export function toDayNumber({ y, m, d }: YMD): number {
  const dt = new Date(0);
  dt.setUTCFullYear(y, m - 1, d); // Date.UTC 는 0~99년을 1900년대로 바꾸므로 쓰지 않는다
  return Math.round(dt.getTime() / DAY);
}

export function fromDayNumber(n: number): YMD {
  const dt = new Date(n * DAY);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
}

export function toISO({ y, m, d }: YMD): string {
  return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

/** 요일 번호 (일요일 0 … 토요일 6) */
export function weekday(n: number): number {
  return (((n + 4) % 7) + 7) % 7; // 1970-01-01(일 번호 0)은 목요일
}

export function daysInMonth(y: number, m: number): number {
  return fromDayNumber(toDayNumber({ y, m: m + 1, d: 1 }) - 1).d;
}

/** 월 단위로 더하기. 도착한 달에 그 날짜가 없으면 말일로 맞춘다 (1월 31일 + 1개월 = 2월 말일) */
export function addMonths(date: YMD, months: number): YMD {
  const total = date.y * 12 + (date.m - 1) + months;
  const y = Math.floor(total / 12);
  const m = total - y * 12 + 1;
  return { y, m, d: Math.min(date.d, daysInMonth(y, m)) };
}

/** 앞 날짜 a 에서 뒤 날짜 b 까지 (a ≤ b): 만 년·개월·일 */
export function ymdDiff(a: YMD, b: YMD): { years: number; months: number; days: number } {
  const bn = toDayNumber(b);
  let k = (b.y - a.y) * 12 + (b.m - a.m);
  while (k > 0 && toDayNumber(addMonths(a, k)) > bn) k--;
  return { years: Math.floor(k / 12), months: k % 12, days: bn - toDayNumber(addMonths(a, k)) };
}

/** 두 일 번호 사이의 평일(월~금) 수. 시작일 포함, 끝일은 inclusive 일 때만 포함. 공휴일은 고려하지 않는다. */
export function businessDays(from: number, to: number, inclusive: boolean): number {
  const end = inclusive ? to + 1 : to; // [from, end)
  const len = end - from;
  if (len <= 0) return 0;
  const weeks = Math.floor(len / 7);
  let count = weeks * 5;
  for (let n = from + weeks * 7; n < end; n++) {
    const w = weekday(n);
    if (w !== 0 && w !== 6) count++;
  }
  return count;
}

/** 평일(월~금)만 세며 n 일 뒤(음수면 이전) 날짜. 공휴일은 고려하지 않는다. */
export function addBusinessDays(start: number, n: number): number {
  const step = n < 0 ? -1 : 1;
  let cur = start;
  for (let left = Math.abs(n); left > 0; ) {
    cur += step;
    const w = weekday(cur);
    if (w !== 0 && w !== 6) left--;
  }
  return cur;
}
