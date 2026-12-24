// 시간대 변환 로직. 시간대 규칙은 브라우저 내장 Intl(IANA 시간대 데이터)에 맡기고, 여기서는 "그 시각의 UTC 오프셋"만 구한다.
export const zones = [
  'Pacific/Honolulu', 'America/Anchorage', 'America/Los_Angeles', 'America/Vancouver', 'America/Denver', 'America/Chicago',
  'America/Mexico_City', 'America/New_York', 'America/Toronto', 'America/Bogota', 'America/Lima', 'America/Santiago',
  'America/Sao_Paulo', 'America/Argentina/Buenos_Aires', 'Atlantic/Reykjavik', 'UTC', 'Europe/London', 'Europe/Lisbon',
  'Europe/Madrid', 'Europe/Paris', 'Europe/Berlin', 'Europe/Rome', 'Europe/Amsterdam', 'Europe/Zurich', 'Europe/Athens',
  'Europe/Istanbul', 'Europe/Moscow', 'Africa/Cairo', 'Africa/Lagos', 'Africa/Johannesburg', 'Africa/Nairobi',
  'Asia/Dubai', 'Asia/Karachi', 'Asia/Kolkata', 'Asia/Dhaka', 'Asia/Bangkok', 'Asia/Jakarta', 'Asia/Ho_Chi_Minh',
  'Asia/Singapore', 'Asia/Kuala_Lumpur', 'Asia/Manila', 'Asia/Hong_Kong', 'Asia/Taipei', 'Asia/Shanghai', 'Asia/Seoul',
  'Asia/Tokyo', 'Australia/Perth', 'Australia/Sydney', 'Pacific/Auckland',
] as const;

const fmtCache = new Map<string, Intl.DateTimeFormat>();
function parts(utcMs: number, tz: string) {
  let f = fmtCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
    });
    fmtCache.set(tz, f);
  }
  const o: Record<string, number> = {};
  for (const p of f.formatToParts(new Date(utcMs))) if (p.type !== 'literal') o[p.type] = +p.value;
  return o;
}

/** 그 순간 tz 의 UTC 오프셋(분). 예: Asia/Seoul → 540 */
export function offsetMinutes(utcMs: number, tz: string): number {
  const p = parts(Math.floor(utcMs / 60000) * 60000, tz);
  const d = new Date(0);
  d.setUTCFullYear(p.year, p.month - 1, p.day);
  d.setUTCHours(p.hour, p.minute, 0, 0);
  return Math.round((d.getTime() - Math.floor(utcMs / 60000) * 60000) / 60000);
}

export type Wall = { y: number; m: number; d: number; h: number; mi: number };

/** tz 의 "벽시계 시각"을 UTC 밀리초로. 서머타임으로 없는 시각이면 null, 두 번 있는 시각이면 이른 쪽(서머타임) */
export function wallToUtc(w: Wall, tz: string): { ms: number; ambiguous: boolean } | null {
  const d = new Date(0);
  d.setUTCFullYear(w.y, w.m - 1, w.d);
  d.setUTCHours(w.h, w.mi, 0, 0);
  const naive = d.getTime();
  const found = new Set<number>();
  for (const off of new Set([offsetMinutes(naive - 86_400_000, tz), offsetMinutes(naive + 86_400_000, tz), offsetMinutes(naive, tz)])) {
    const ms = naive - off * 60000;
    if (offsetMinutes(ms, tz) === off) found.add(ms);
  }
  if (found.size === 0) return null;
  const list = [...found].sort((a, b) => a - b);
  return { ms: list[0], ambiguous: list.length > 1 };
}

/** 분 → "UTC+5:30" */
export function offsetLabel(min: number): string {
  const s = min < 0 ? '-' : '+';
  const a = Math.abs(min);
  const h = Math.floor(a / 60), m = a % 60;
  return `UTC${s}${h}${m ? ':' + String(m).padStart(2, '0') : ''}`;
}

/** IANA 이름에서 도시 이름(영문). America/Argentina/Buenos_Aires → Buenos Aires */
export const cityName = (tz: string) => (tz === 'UTC' ? 'UTC' : tz.split('/').pop()!.replace(/_/g, ' '));

/** 현지 업무 시간(9:00~18:00 미만)인지, 밤(22:00~7:00 미만)인지 */
export function dayPart(hour: number): 'work' | 'night' | 'other' {
  if (hour >= 9 && hour < 18) return 'work';
  if (hour >= 22 || hour < 7) return 'night';
  return 'other';
}
