// 사주(四柱) 계산. 모두 브라우저 안에서 계산.
// - 연주·월주: 태양 황경(절기) 기준. 연주는 입춘(315°)에, 월주는 12절(節)마다 바뀜
// - 일주·시주: 태어난 곳의 평균 태양시 기준 (예: 서울은 시계보다 약 32분 늦음). 서머타임·옛 표준시는 Intl 시간대 자료로 자동 반영
// - 날짜는 자정에 바뀜. 23~24시(야자시)는 일주는 그날, 시주의 천간만 다음 날 기준
// 운세 점수는 전통 규칙(십성·합충·신살)을 단순화한 것이며 재미용.

export type Pillar = { stem: number; branch: number };
export interface Chart {
  year: Pillar;
  month: Pillar;
  day: Pillar;
  hour: Pillar | null;
}
/** 0 목 1 화 2 토 3 금 4 수 (서로 생하는 순서) */
export type El = 0 | 1 | 2 | 3 | 4;
/** 0 비겁 1 식상 2 재성 3 관성 4 인성 */
export type Group = 0 | 1 | 2 | 3 | 4;
export type Relation = 'noble' | 'peach' | 'union' | 'trine' | 'horse' | 'clash';

export const STEMS = '甲乙丙丁戊己庚辛壬癸';
export const BRANCHES = '子丑寅卯辰巳午未申酉戌亥';
export const STEMS_KO = '갑을병정무기경신임계';
export const BRANCHES_KO = '자축인묘진사오미신유술해';
/** 지지의 본기(대표 천간) */
const MAIN_STEM = [9, 5, 0, 1, 4, 2, 3, 5, 6, 7, 4, 8];

const mod = (n: number, m: number) => ((n % m) + m) % m;
export const stemEl = (s: number) => (s >> 1) as El;
export const branchEl = (b: number) => stemEl(MAIN_STEM[b]);
const pillar = (i: number): Pillar => ({ stem: mod(i, 10), branch: mod(i, 12) });

/** 태양의 겉보기 황경(도). 주요 행성 섭동까지 반영 */
export function sunLongitude(utcMs: number): number {
  const jd = utcMs / 86400000 + 2440587.5 + 65 / 86400;
  const T = (jd - 2415020) / 36525;
  const r = Math.PI / 180;
  const L = 279.69668 + 36000.76892 * T + 0.0003025 * T * T;
  const M = (358.47583 + 35999.04975 * T - 0.00015 * T * T) * r;
  const C =
    (1.91946 - 0.004789 * T - 0.000014 * T * T) * Math.sin(M) + (0.020094 - 0.0001 * T) * Math.sin(2 * M) + 0.000293 * Math.sin(3 * M);
  const planets =
    0.00134 * Math.cos((153.23 + 22518.7541 * T) * r) +
    0.00154 * Math.cos((216.57 + 45037.5082 * T) * r) +
    0.002 * Math.cos((312.69 + 32964.3577 * T) * r) +
    0.00179 * Math.sin((350.74 + 445267.1142 * T) * r) +
    0.00178 * Math.sin((231.19 + 20.2 * T) * r);
  return mod(L + C + planets - 0.00569 - 0.00479 * Math.sin((259.18 - 1934.142 * T) * r), 360);
}

/** 어떤 순간의 연주·월주. y·m 은 그곳 달력의 연·월 */
function yearMonthPillars(utcMs: number, y: number, m: number) {
  const lon = sunLongitude(utcMs);
  const year = pillar((m <= 2 && lon < 315 ? y - 1 : y) - 4); // 입춘 전이면 전년도
  const i = Math.floor(mod(lon - 315, 360) / 30); // 0 = 인월(입춘~)
  return { year, month: { stem: mod(year.stem * 2 + 2 + i, 10), branch: mod(i + 2, 12) } };
}

export const dayPillar = (y: number, m: number, d: number) => pillar(Date.UTC(y, m - 1, d) / 86400000 + 2440588 + 49);

/** 시간대의 UTC 차이(ms) */
function offsetAt(utcMs: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-u-ca-gregory-nu-latn', {
    timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
  }).formatToParts(utcMs);
  const g = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  return Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute'), g('second')) - utcMs;
}

/** 그 지역 시계 시각 → UTC */
export function wallToUtc(wallMs: number, timeZone: string): number {
  const first = wallMs - offsetAt(wallMs, timeZone);
  return wallMs - offsetAt(first, timeZone);
}

export interface Birth {
  y: number;
  m: number;
  d: number;
  /** 자정부터 몇 분. 모르면 null */
  minutes: number | null;
  timeZone: string;
  /** 동경 + / 서경 - */
  longitude: number;
}

export function buildChart(b: Birth): Chart {
  const utc = wallToUtc(Date.UTC(b.y, b.m - 1, b.d, 0, b.minutes ?? 720), b.timeZone);
  const { year, month } = yearMonthPillars(utc, b.y, b.m);
  if (b.minutes === null) return { year, month, day: dayPillar(b.y, b.m, b.d), hour: null };
  const solar = new Date(utc + b.longitude * 240000);
  const day = dayPillar(solar.getUTCFullYear(), solar.getUTCMonth() + 1, solar.getUTCDate());
  const h = solar.getUTCHours();
  const hb = Math.floor((h + 1) / 2) % 12;
  const baseStem = h === 23 ? day.stem + 1 : day.stem;
  return { year, month, day, hour: { stem: mod(baseStem * 2 + hb, 10), branch: hb } };
}

// 1920~2040 음력표. 한 해 = 36진수 4글자: 아래 4비트 = 윤달 번호(0 없음), 그 위 = 달마다 30일이면 1. 윤달은 그 달 바로 뒤.
// 한국(한국천문연구원 기준)과 중화권은 윤달·초하루가 다른 해가 있어 따로 둠 (예: 2012년 한국 윤3월 / 중화권 윤4월)
const LUNAR = {
  dangi: '16w015jk2b4l0ti808k01wic0lkw17682lgi1a1s15k60ga80wog1n510yao0lkw1ac30n0w1zcn0xf40gc00wqe0tsg102o2edg10sg0zo02bzm0xg01uwn0gcw0xqo1vol17a817402kk316002c0o0xgg0gv40xue0y8g0lk01aac1aa8195s13s30xio1vfr0h400zv421ph0n4w0mkw1ygk0wj41n0808gg0h4g102e176816w02dsk15jk2b4q0wo008kg1wie0lkw17682lgl1a1s15k00wo30wog1n540zvk0lkw1aqd0n0w0ks01uus0gc00wq81vhe0asg2edz10sg0zo02bzp0xg00gcw0wr70xqo1wh50ie8174g2kkl16000xg01uxg0gv40xu81wgy0lk01aae1aa8195s13s513u80gww0y8j102821pn0n4w0z801ygm0wj40er40gxh0h5c',
  chinese: '1a1s15jk2b4l0wo008kg1wlw0lkw1ac02oma1a1s15k60gc00wog1n510zvk0lkw1aqb0n0w1zcn0xf40gc00wqe0xqo0h402edw10sg0zo02bzm0xg01uxj0ggw0xqo1wh10i00174g2kkj16000xg80xgw0gv40xue0y8g0lk01aac1aa80jvk13sj0xio1vhj0h40102821ph0zs00z801ygk0wj41tbs08gg0h5c102e176816w02k4415jk2b4q0wo008kg0i1i0llc1ac02omd1a1s15k00wo30wog1tuw0alc0llc200l0n0w0ks01uwk0gc00wq81vhe0h402edz10sg0zo02bzp0xg00gcw0xqs0xu81wh50ie8174g2kkm160013rk1uxw0gv40xu81wki0lk01aae0mkw0jw013sl141c0gww0y8z102821pn0zs00z802b3q0wj40er40gxh0hxs',
};
export const LUNAR_FROM = 1920;
export const LUNAR_TO = 2040;

/** 음력 → 양력. 없는 날짜면 null */
export function lunarToSolar(y: number, m: number, d: number, leap: boolean, calendar: keyof typeof LUNAR) {
  if (y < LUNAR_FROM || y > LUNAR_TO) return null;
  let t = Date.UTC(1920, 1, 20); // 음력 1920-01-01
  for (let yy = LUNAR_FROM; yy <= y; yy++) {
    const v = parseInt(LUNAR[calendar].slice((yy - LUNAR_FROM) * 4, (yy - LUNAR_FROM) * 4 + 4), 36);
    const leapMonth = v & 15;
    for (let i = 0; i < (leapMonth ? 13 : 12); i++) {
      const days = (v >> (4 + i)) & 1 ? 30 : 29;
      const isLeap = leapMonth > 0 && i === leapMonth;
      const month = leapMonth && i >= leapMonth ? i : i + 1;
      if (yy === y && month === m && isLeap === leap) {
        if (d < 1 || d > days) return null;
        const s = new Date(t + (d - 1) * 86400000);
        return { y: s.getUTCFullYear(), m: s.getUTCMonth() + 1, d: s.getUTCDate() };
      }
      t += days * 86400000;
    }
  }
  return null;
}

// ───────── 해석 ─────────

/** 일간에서 본 오행의 관계 */
export const groupOf = (dayStem: number, el: El) => mod(el - stemEl(dayStem), 5) as Group;
/** 십성 0~9: 비견 겁재 식신 상관 편재 정재 편관 정관 편인 정인 */
export const tenGod = (dayStem: number, stem: number) => groupOf(dayStem, stemEl(stem)) * 2 + ((dayStem ^ stem) & 1);

export interface Reading {
  counts: number[];
  strong: boolean;
  lucky: El;
  avoid: El;
  /** 오행별 도움 정도 -2.5 ~ 2.5 */
  favor: number[];
}

export function read(c: Chart): Reading {
  const ds = c.day.stem;
  const all = [c.year, c.month, c.day, c.hour].filter((p): p is Pillar => !!p);
  const counts = [0, 0, 0, 0, 0];
  all.forEach((p) => {
    counts[stemEl(p.stem)]++;
    counts[branchEl(p.branch)]++;
  });
  // 신강·신약: 태어난 달(월지)에 가장 큰 비중
  let mine = 0;
  let total = 0;
  const add = (el: El, w: number) => {
    total += w;
    const g = groupOf(ds, el);
    if (g === 0 || g === 4) mine += w;
  };
  add(branchEl(c.month.branch), 3);
  add(branchEl(c.day.branch), 1.5);
  add(branchEl(c.year.branch), 1);
  add(stemEl(c.year.stem), 1);
  add(stemEl(c.month.stem), 1);
  if (c.hour) {
    add(branchEl(c.hour.branch), 1);
    add(stemEl(c.hour.stem), 1);
  }
  const strong = mine / total >= 0.5;
  const byGroup = strong ? [-1.5, 1.5, 1.5, 1, -1.5] : [1, -1, -1, -1.5, 1.5];
  // 겨울생은 따뜻한 화, 여름생은 시원한 수를 보탬
  const winter = [11, 0, 1].includes(c.month.branch);
  const summer = [5, 6, 7].includes(c.month.branch);
  const favor = [0, 1, 2, 3, 4].map((el) => {
    let v = byGroup[groupOf(ds, el as El)];
    if (winter) v += el === 1 ? 1 : el === 4 ? -1 : 0;
    if (summer) v += el === 4 ? 1 : el === 1 ? -1 : 0;
    return v;
  });
  const rank = favor.map((v, el) => ({ el: el as El, v: v - counts[el] * 0.3 })).sort((a, b) => b.v - a.v);
  return { counts, strong, lucky: rank[0].el, avoid: rank[4].el, favor };
}

/** 삼합 무리(지지 % 4: 0 신자진, 1 사유축, 2 인오술, 3 해묘미)별 도화·역마 */
const PEACH = [9, 6, 3, 0];
const HORSE = [2, 11, 8, 5];
/** 일간별 천을귀인 */
const NOBLE = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]];

export function relations(c: Chart, branch: number): Relation[] {
  const db = c.day.branch;
  const out: Relation[] = [];
  const diff = mod(branch - db, 12);
  if (diff === 6) out.push('clash');
  if (mod(branch + db, 12) === 1) out.push('union');
  if (diff === 4 || diff === 8) out.push('trine');
  if (NOBLE[c.day.stem].includes(branch)) out.push('noble');
  if (PEACH[db % 4] === branch || PEACH[c.year.branch % 4] === branch) out.push('peach');
  if (HORSE[db % 4] === branch || HORSE[c.year.branch % 4] === branch) out.push('horse');
  return out;
}

export interface Luck {
  pillar: Pillar;
  /** 천간의 십성(0~9) */
  god: number;
  stemGroup: Group;
  branchGroup: Group;
  rel: Relation[];
  total: number;
  love: number;
  money: number;
  work: number;
  health: number;
}

export function luck(c: Chart, r: Reading, p: Pillar): Luck {
  const ds = c.day.stem;
  const sg = groupOf(ds, stemEl(p.stem));
  const bg = groupOf(ds, branchEl(p.branch));
  const rel = relations(c, p.branch);
  const has = (x: Relation) => (rel.includes(x) ? 1 : 0);
  const base =
    66 + r.favor[stemEl(p.stem)] * 4 + r.favor[branchEl(p.branch)] * 5 - has('clash') * 8 + has('noble') * 5 + has('union') * 4 + has('trine') * 3;
  // [비겁, 식상, 재성, 관성, 인성]
  const by = (w: number[]) => (w[sg] + w[bg]) / 2;
  const clamp = (n: number) => Math.round(Math.min(97, Math.max(35, n)));
  const love = clamp(base + by([-5, 4, 7, 7, -2]) + has('peach') * 9 + has('union') * 5);
  const money = clamp(base + by([-9, 6, 12, 0, -2]));
  const work = clamp(base + by([-3, 3, 3, 10, 6]) + has('horse') * 3);
  const health = clamp(base + by([4, -2, -3, -7, 7]) - has('clash') * 4 - has('horse') * 2);
  return { pillar: p, god: tenGod(ds, p.stem), stemGroup: sg, branchGroup: bg, rel, love, money, work, health, total: Math.round((love + money + work + health) / 4) };
}

/** 그해(입춘부터)의 연주 */
export const yearPillar = (y: number) => pillar(y - 4);
/** 달력 월의 대표 월주 (20일 기준: 그달 초에 시작하는 절기 월) */
export const monthPillar = (y: number, m: number) => yearMonthPillars(Date.UTC(y, m - 1, 20), y, m).month;

/** 잘 맞는 사람: 천간합 일간 + 삼합·육합 띠 */
export function match(c: Chart) {
  const b = c.year.branch;
  return { stem: mod(c.day.stem + 5, 10), animals: [mod(b + 4, 12), mod(b + 8, 12), mod(1 - b, 12)] };
}
