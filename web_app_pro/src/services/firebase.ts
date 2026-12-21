export const FIREBASE_DB_URL =
  'https://monitoring-ph-tanah-iot-default-rtdb.asia-southeast1.firebasedatabase.app';

export interface SoilReading {
  ph: number;
  status?: string;
  suhu?: number;
  kelembapan?: number;
  moisture?: number;
  ec?: number;
  n?: string;
  p?: string;
  k?: string;
  petak?: string;
}

export async function fetchLatestReading(): Promise<SoilReading | null> {
  const res = await fetch(`${FIREBASE_DB_URL}/soil_ph/latest.json`);
  return res.json();
}

export async function fetchHistoryReadings(): Promise<Record<string, SoilReading> | null> {
  const res = await fetch(`${FIREBASE_DB_URL}/soil_ph/history.json`);
  return res.json();
}

export async function saveLahanConfig(lahanList: string[]): Promise<void> {
  await fetch(`${FIREBASE_DB_URL}/soil_ph/config/lahan.json`, {
    method: 'PUT',
    body: JSON.stringify(lahanList),
  });
}
