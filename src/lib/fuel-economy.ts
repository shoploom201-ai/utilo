// 연비 단위 변환·여행 연료비 계산. 내부 기준은 "100km당 리터(L/100km)".
export const KM_PER_MILE = 1.609344;
export const L_PER_US_GAL = 3.785411784; // 231 in³ × (25.4 mm)³
export const L_PER_UK_GAL = 4.54609;

export type EffUnit = 'l100' | 'kml' | 'mpgus' | 'mpguk';
export type DistUnit = 'km' | 'mi';
export type PriceUnit = 'l' | 'usgal' | 'ukgal';

/** 입력한 연비 → L/100km (0 이하·비정상이면 null) */
export function toL100(value: number, unit: EffUnit): number | null {
  if (!Number.isFinite(value) || value <= 0) return null;
  switch (unit) {
    case 'l100': return value;
    case 'kml': return 100 / value;
    case 'mpgus': return (100 * L_PER_US_GAL) / (KM_PER_MILE * value);
    case 'mpguk': return (100 * L_PER_UK_GAL) / (KM_PER_MILE * value);
  }
}

export function fromL100(l100: number, unit: EffUnit): number {
  switch (unit) {
    case 'l100': return l100;
    case 'kml': return 100 / l100;
    case 'mpgus': return (100 * L_PER_US_GAL) / (KM_PER_MILE * l100);
    case 'mpguk': return (100 * L_PER_UK_GAL) / (KM_PER_MILE * l100);
  }
}

export const toKm = (d: number, u: DistUnit) => (u === 'mi' ? d * KM_PER_MILE : d);
export const litersPerPriceUnit = (u: PriceUnit) => (u === 'l' ? 1 : u === 'usgal' ? L_PER_US_GAL : L_PER_UK_GAL);

/** 주행 거리와 연료량으로 연비(L/100km) 구하기 */
export function efficiencyFromTrip(distance: number, dist: DistUnit, fuel: number, fuelUnit: PriceUnit): number | null {
  if (!(distance > 0) || !(fuel > 0)) return null;
  return (fuel * litersPerPriceUnit(fuelUnit) * 100) / toKm(distance, dist);
}

export type TripResult = { liters: number; cost: number | null; costPerKm: number | null };

/** 거리 + 연비(L/100km) + 가격(리터당 환산) → 필요한 연료와 비용 */
export function trip(distance: number, dist: DistUnit, l100: number, price: number | null, priceUnit: PriceUnit): TripResult | null {
  if (!(distance >= 0) || !Number.isFinite(distance)) return null;
  const km = toKm(distance, dist);
  const liters = (km * l100) / 100;
  if (price === null || !(price >= 0)) return { liters, cost: null, costPerKm: null };
  const cost = (liters / litersPerPriceUnit(priceUnit)) * price;
  return { liters, cost, costPerKm: km > 0 ? cost / km : null };
}
