export interface CropInfo {
  name: string;
  min: number;
  max: number;
}

export const CROPS_DATA: CropInfo[] = [
  { name: 'Padi Sawah',   min: 5.5, max: 6.5 },
  { name: 'Cabai Merah',  min: 6.0, max: 6.8 },
  { name: 'Jagung',       min: 5.8, max: 7.0 },
  { name: 'Tomat',        min: 6.0, max: 6.8 },
  { name: 'Sayuran Daun', min: 6.0, max: 7.0 },
  { name: 'Bawang Merah', min: 5.6, max: 6.5 },
  { name: 'Kedelai',      min: 6.0, max: 6.8 },
  { name: 'Kelapa Sawit', min: 4.5, max: 6.0 },
];

export function getCropMatches(ph: number) {
  return CROPS_DATA.map((c) => {
    const diff = ph < c.min ? c.min - ph : ph > c.max ? ph - c.max : 0;
    const pct = Math.max(40, Math.round(98 - diff * 22));
    return { ...c, pct };
  })
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 3);
}

export function calculateDolomiteKg(ph: number, areaVal: number, unit: 'm2' | 'tumbak', soilType: string): number {
  const areaM2 = unit === 'tumbak' ? areaVal * 14 : areaVal;
  const factors: Record<string, number> = { pasir: 0.7, lempung: 1.0, liat: 1.3, gambut: 1.6 };
  const factor = factors[soilType] ?? 1.0;
  return Number((Math.max(0.1, 6.0 - ph) * 0.2 * factor * areaM2).toFixed(1));
}
