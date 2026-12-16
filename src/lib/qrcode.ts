// QR 코드 만들기: 계산은 qrcode-generator(MIT)에 맡기고, 여기서는 내용 만들기·이미지(SVG) 변환·색 대비만 다룹니다.
// Wi-Fi 형식 출처: ZXing 위키 "Barcode Contents" (WIFI:T:…;S:…;P:…;H:…;;, 특수문자 \ ; , " : 는 앞에 \ 를 붙임)
import qrcode from 'qrcode-generator';

// 라이브러리 기본값은 글자를 1바이트로 잘라 한글·일본어가 깨지므로 UTF-8 로 바꿉니다.
qrcode.stringToBytes = (s: string) => Array.from(new TextEncoder().encode(s));

export type Ecc ='L' | 'M' | 'Q' | 'H';
export type Matrix = boolean[][];

/** 글자를 QR 격자로 만듭니다. 너무 길어서 담을 수 없으면 null. */
export function makeMatrix(text: string, ecc: Ecc): Matrix | null {
  if (!text) return null;
  try {
    const qr = qrcode(0, ecc);
    qr.addData(text);
    qr.make();
    const n = qr.getModuleCount();
    return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => qr.isDark(r, c)));
  } catch {
    return null;
  }
}

/** Wi-Fi 값에서 \ ; , " : 앞에 \ 를 붙입니다. */
export const escapeWifi = (s: string) => s.replace(/[\\;,":]/g, (m) => '\\' + m);

export type WifiSecurity = 'WPA' | 'WEP' | 'nopass';

export function wifiPayload(o: { ssid: string; password: string; security: WifiSecurity; hidden: boolean }): string {
  if (!o.ssid) return '';
  let s = `WIFI:T:${o.security};S:${escapeWifi(o.ssid)};`;
  if (o.security !== 'nopass' && o.password) s += `P:${escapeWifi(o.password)};`;
  if (o.hidden) s += 'H:true;';
  return s + ';';
}

/** vCard 3.0 값에서 \ ; , 와 줄바꿈을 escape 합니다. */
const vEsc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

export function vcardPayload(o: { name: string; phone: string; email: string; org: string }): string {
  if (!o.name && !o.phone && !o.email) return '';
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${vEsc(o.name)}`, `N:${vEsc(o.name)};;;;`];
  if (o.org) lines.push(`ORG:${vEsc(o.org)}`);
  if (o.phone) lines.push(`TEL:${vEsc(o.phone)}`);
  if (o.email) lines.push(`EMAIL:${vEsc(o.email)}`);
  lines.push('END:VCARD');
  return lines.join('\r\n');
}

/** 격자를 SVG 글자로. margin 은 격자 칸 수(조용한 구역). 인접한 칸은 가로로 이어 붙여 파일을 작게 만듭니다. */
export function toSvg(m: Matrix, o: { margin: number; fg: string; bg: string }): string {
  const n = m.length;
  const total = n + o.margin * 2;
  let d = '';
  for (let r = 0; r < n; r++) {
    let c = 0;
    while (c < n) {
      if (!m[r][c]) { c++; continue; }
      let e = c;
      while (e < n && m[r][e]) e++;
      d += `M${c + o.margin} ${r + o.margin}h${e - c}v1h-${e - c}z`;
      c = e;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="${o.bg}"/><path d="${d}" fill="${o.fg}"/></svg>`;
}

/** PNG 한 칸 크기(정수 픽셀): 요청한 크기에 가장 가깝게, 최소 1 */
export const cellSizeFor = (targetPx: number, modules: number, margin: number) => Math.max(1, Math.floor(targetPx / (modules + margin * 2)));

const hex = /^#([0-9a-f]{6})$/i;
const lum = (h: string) => {
  const v = hex.exec(h)![1];
  const [r, g, b] = [0, 2, 4].map((i) => {
    const x = parseInt(v.slice(i, i + 2), 16) / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** 두 색의 밝기 비율(WCAG 대비 공식) 1~21, 그리고 글자색이 배경보다 밝은지(반전) */
export function contrast(fg: string, bg: string) {
  if (!hex.test(fg) || !hex.test(bg)) return { ratio: 21, inverted: false };
  const a = lum(fg), b = lum(bg);
  return { ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), inverted: a > b };
}
