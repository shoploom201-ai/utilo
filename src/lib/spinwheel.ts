// 돌림판 계산 (화면: src/widgets/SpinWheel.astro). 결과는 돌기 전에 공정하게 먼저 뽑고,
// 그 칸에 멈추도록 회전 각도를 계산합니다. 각도는 라디안, 시계 방향, 0 = 12시(바늘 위치)에서 첫 칸 시작.

export type Entry = { label: string; weight: number };
const TAU = Math.PI * 2;

/** "피자 *3", "Pizza ×3" → 비중 3 ("iPhone X2" 같은 이름은 그대로). 빈 줄은 무시. 비중은 1~100. */
export function parseEntries(text: string): Entry[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const m = line.match(/^(.*?)\s*[*×]\s*(\d{1,3})$/u);
      if (m && m[1].trim()) return { label: m[1].trim(), weight: Math.min(100, Math.max(1, Number(m[2]))) };
      return { label: line, weight: 1 };
    });
}

/** 각 칸의 [시작, 끝) 각도 */
export function spans(entries: Entry[]): [number, number][] {
  const total = entries.reduce((n, e) => n + e.weight, 0);
  let acc = 0;
  return entries.map((e) => {
    const start = acc;
    acc += (e.weight / total) * TAU;
    return [start, acc];
  });
}

/** r: [0, 1) 난수 → 비중에 맞춰 칸 번호 */
export function pickIndex(entries: Entry[], r: number): number {
  const total = entries.reduce((n, e) => n + e.weight, 0);
  let x = r * total;
  for (let i = 0; i < entries.length; i++) {
    x -= entries[i].weight;
    if (x < 0) return i;
  }
  return entries.length - 1;
}

/** 돌림판이 rotation 만큼 돌아 있을 때 바늘(12시)이 가리키는 칸 */
export function indexAt(entries: Entry[], rotation: number): number {
  const a = ((-rotation % TAU) + TAU) % TAU;
  const s = spans(entries);
  const i = s.findIndex(([from, to]) => a >= from && a < to);
  return i === -1 ? entries.length - 1 : i;
}

/** 지금 각도에서 시작해 최소 turns 바퀴 돈 뒤 index 칸 안(가장자리 15% 제외)에 멈추는 각도. offset: [0,1) 난수 */
export function targetRotation(entries: Entry[], index: number, current: number, turns: number, offset: number): number {
  const [from, to] = spans(entries)[index];
  const inside = from + (to - from) * (0.15 + 0.7 * offset);
  const base = -inside;
  const k = Math.ceil((current - base) / TAU);
  return base + TAU * (k + turns);
}

/** 브라우저 암호 난수 [0, 1) */
export function secureRandom(): number {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0] / 2 ** 32;
}
