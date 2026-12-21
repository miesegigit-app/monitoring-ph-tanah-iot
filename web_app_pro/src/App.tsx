import { useEffect, useState } from 'react';
import { Home, BarChart2, Award, CalendarDays, Sprout, Radio, Gauge, Volume2, ArrowLeft } from 'lucide-react';
import { calculateDolomiteKg, getCropMatches } from './data/crops';
import { fetchHistoryReadings, fetchLatestReading, saveLahanConfig, SoilReading } from './services/firebase';

type Screen = 'beranda' | 'analisis' | 'rekomendasi' | 'riwayat';
type Lang = 'id' | 'jv' | 'su';
const ORDER: Screen[] = ['beranda', 'analisis', 'rekomendasi', 'riwayat'];

const I18N: Record<Lang, { greet: string; checkBtn: string; score: string }> = {
  id: { greet: 'Halo, Pak Tani', checkBtn: 'Mulai Cek Tanah', score: 'Skor Kesehatan Tanah' },
  jv: { greet: 'Sugeng Rawuh, Pak Tani', checkBtn: 'Wiwiwiti Nliti Lemah', score: 'Skor Kesehatan Lemah' },
  su: { greet: 'Wilujeng Sumping, Pak Tani', checkBtn: 'Mimitian Mariksa Taneuh', score: 'Skor Kasehatan Taneuh' },
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('beranda');
  const [lang, setLang] = useState<Lang>('id');
  const [deviceId, setDeviceId] = useState('SAHABAT-001');
  const [dirClass, setDirClass] = useState<'morph-right' | 'morph-left'>('morph-right');
  const [demoMode, setDemoMode] = useState(false);
  const [online, setOnline] = useState(false);
  const [data, setData] = useState<SoilReading>({
    ph: 6.5, status: 'Netral', suhu: 27.4, kelembapan: 68, ec: 120, n: 'Cukup', p: 'Sedang', k: 'Tinggi', petak: 'Petak Utara',
  });
  const [area, setArea] = useState(100);
  const [unit, setUnit] = useState<'m2' | 'tumbak'>('m2');
  const [soilType, setSoilType] = useState('lempung');
  const [phase, setPhase] = useState('vegetatif');
  const [lahanList, setLahanList] = useState(['Petak Utara', 'Petak Selatan', 'Petak Timur', 'Petak Barat', 'Petak Tengah']);
  const [newPlot, setNewPlot] = useState('');
  const [historySummary, setHistorySummary] = useState<Record<string, { sum: number; count: number }>>({});

  const switchScreen = (next: Screen) => {
    setDirClass(ORDER.indexOf(next) >= ORDER.indexOf(screen) ? 'morph-right' : 'morph-left');
    setScreen(next);
  };

  useEffect(() => {
    if (demoMode) return;
    let lastJson = '';
    let lastTime = Date.now();
    const timer = setInterval(async () => {
      try {
        const latest = await fetchLatestReading();
        if (latest && latest.ph !== undefined) {
          const j = JSON.stringify(latest);
          if (j !== lastJson) {
            lastJson = j;
            lastTime = Date.now();
            setOnline(true);
            setData((prev) => ({ ...prev, ...latest }));
          } else if (Date.now() - lastTime > 10000) {
            setOnline(false);
          }
        }
      } catch {
        setOnline(false);
      }
    }, 1500);
    return () => clearInterval(timer);
  }, [demoMode]);

  const loadHistory = async () => {
    try {
      const h = await fetchHistoryReadings();
      if (!h) return;
      const groups: Record<string, { sum: number; count: number }> = {};
      Object.values(h).forEach((item) => {
        const p = item.petak || 'Petak Utama';
        if (!groups[p]) groups[p] = { sum: 0, count: 0 };
        groups[p].sum += Number(item.ph);
        groups[p].count += 1;
      });
      setHistorySummary(groups);
    } catch { /* ignore */ }
  };

  useEffect(() => { loadHistory(); }, []);

  const ph = Number(data.ph);
  const moist = Number(data.kelembapan ?? data.moisture ?? 65);
  const suhu = Number(data.suhu ?? 27.4);
  const ec = Number(data.ec ?? 120);
  const score = Math.max(15, Math.min(98, Math.round(95 - Math.abs(ph - 6.5) * 15 - (moist < 40 || moist > 85 ? 12 : 0))));
  const phAngle = ((Math.max(0, Math.min(14, ph)) - 7) / 7) * 80;
  const ecAngle = (Math.max(0, Math.min(500, ec)) / 500) * 160 - 80;
  const mFillH = (Math.max(0, Math.min(100, moist)) / 100) * 36;
  const matches = getCropMatches(ph);

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-6 lg:p-8 pb-28">
      <div className="w-full max-w-md md:max-w-4xl lg:max-w-6xl space-y-4">
        {screen === 'beranda' && (
          <main key="beranda" className={`space-y-4 ${dirClass}`}>
            <header className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center"><Sprout className="w-5 h-5" /></div>
                <div>
                  <h1 className="text-base font-extrabold text-emerald-900">Sahabat Tani Pro</h1>
                  <p className="text-[11px] text-slate-500">{I18N[lang].greet} • {deviceId}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <select value={lang} onChange={(e) => setLang(e.target.value as Lang)} className="px-2 py-1 rounded-full text-[11px] font-bold bg-white border border-stone-200">
                  <option value="id">ID</option>
                  <option value="jv">Jawa</option>
                  <option value="su">Sunda</option>
                </select>
                <button onClick={() => { setDemoMode(!demoMode); setOnline(!demoMode); }} className="px-3 py-1.5 rounded-full text-[11px] font-bold bg-white border border-stone-200">
                  {demoMode ? 'Demo: Aktif' : 'Demo: Mati'}
                </button>
              </div>
            </header>

            <div onClick={() => switchScreen('analisis')} className="cursor-pointer bg-white border border-stone-200 rounded-2xl p-3.5 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><Radio className="w-5 h-5" /></div>
                <div>
                  <p className="text-xs font-bold text-slate-800">{online ? 'Sensor Tanah Terhubung' : 'Alat Tidak Terhubung'}</p>
                  <p className="text-[11px] text-slate-500">Wi-Fi Firebase • {data.petak}</p>
                </div>
              </div>
              <span className={`w-2.5 h-2.5 rounded-full ${online ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
            </div>

            <div className="bg-gradient-to-br from-emerald-800 to-emerald-600 text-white rounded-3xl p-5 shadow-md space-y-3">
              <h2 className="text-lg font-extrabold">Mulai Cek Tanah</h2>
              <p className="text-xs text-emerald-100">Uji pH, Kelembapan & Nutrisi NPK secara Real-time</p>
              <button onClick={() => switchScreen('analisis')} className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 font-bold text-xs">Mulai Cek Tanah</button>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              <button onClick={() => switchScreen('analisis')} className="bg-white border border-stone-200 rounded-2xl p-2.5 flex flex-col items-center gap-1"><Gauge className="w-5 h-5 text-emerald-700" /><span className="text-[10px] font-semibold">Uji Sensor</span></button>
              <button onClick={() => switchScreen('riwayat')} className="bg-white border border-stone-200 rounded-2xl p-2.5 flex flex-col items-center gap-1"><CalendarDays className="w-5 h-5 text-emerald-700" /><span className="text-[10px] font-semibold">Riwayat</span></button>
              <button onClick={() => switchScreen('rekomendasi')} className="bg-white border border-stone-200 rounded-2xl p-2.5 flex flex-col items-center gap-1"><Award className="w-5 h-5 text-emerald-700" /><span className="text-[10px] font-semibold">Rekomendasi</span></button>
              <button onClick={() => { const u = new SpeechSynthesisUtterance(`Nilai pH ${ph.toFixed(1)}, kelembapan ${moist} persen`); u.lang = 'id-ID'; window.speechSynthesis.speak(u); }} className="bg-white border border-stone-200 rounded-2xl p-2.5 flex flex-col items-center gap-1"><Volume2 className="w-5 h-5 text-emerald-700" /><span className="text-[10px] font-semibold">Suara</span></button>
            </div>
          </main>
        )}

        {screen === 'analisis' && (
          <main key="analisis" className={`space-y-3.5 ${dirClass}`}>
            <div className="flex items-center gap-2">
              <button onClick={() => switchScreen('beranda')} className="p-1.5 rounded-xl bg-white border border-stone-200"><ArrowLeft className="w-4 h-4" /></button>
              <div><h2 className="text-sm font-extrabold">Hasil Analisis Tanah</h2><p className="text-[11px] text-slate-500">{data.petak}</p></div>
            </div>

            <div className="bg-gradient-to-r from-emerald-800 to-emerald-600 text-white rounded-3xl p-4 shadow-md">
              <p className="text-xs text-emerald-100">Skor Kesehatan Tanah</p>
              <div className="flex items-baseline gap-2 mt-1"><span className="text-4xl font-black">{score}</span><span className="text-sm">/100</span></div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-white border border-stone-200 rounded-2xl p-4 flex items-center justify-between">
                <div><p className="text-xs text-slate-500">pH Tanah</p><p className="text-2xl md:text-3xl font-black">{ph.toFixed(1)}</p></div>
                <svg viewBox="0 0 48 32" className="w-12 h-9"><path d="M6 26 A18 18 0 0 1 18 10" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" /><path d="M18 10 A18 18 0 0 1 30 10" fill="none" stroke="#22c55e" strokeWidth="5" /><path d="M30 10 A18 18 0 0 1 42 26" fill="none" stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" /><circle cx="24" cy="26" r="2.5" fill="#1e293b" /><line x1="24" y1="26" x2="24" y2="11" stroke="#1e293b" strokeWidth="2" style={{ transformOrigin: '24px 26px', transform: `rotate(${phAngle}deg)`, transition: 'transform 0.5s ease-out' }} /></svg>
              </div>
              <div className="bg-white border border-stone-200 rounded-2xl p-4 flex items-center justify-between">
                <div><p className="text-xs text-slate-500">Kelembapan</p><p className="text-2xl md:text-3xl font-black">{moist}%</p></div>
                <svg viewBox="0 0 36 44" className="w-9 h-11"><defs><clipPath id="dc"><path d="M18 4 C18 4 6 19 6 28 A12 12 0 0 0 30 28 C30 19 18 4 18 4 Z" /></clipPath></defs><path d="M18 4 C18 4 6 19 6 28 A12 12 0 0 0 30 28 C30 19 18 4 18 4 Z" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" /><rect x="0" y={40 - mFillH} width="36" height={mFillH} fill="#38bdf8" clipPath="url(#dc)" /></svg>
              </div>
              <div className="bg-white border border-stone-200 rounded-2xl p-4 flex items-center justify-between">
                <div><p className="text-xs text-slate-500">Suhu Tanah</p><p className="text-2xl md:text-3xl font-black">{suhu.toFixed(1)} °C</p></div>
                <svg viewBox="0 0 28 48" className="w-8 h-12"><rect x="10" y="4" width="8" height="30" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" /><circle cx="14" cy="38" r="7" fill="#ef4444" /><rect x="12" y="16" width="4" height="18" rx="2" fill="#ef4444" /></svg>
              </div>
              <div className="bg-white border border-stone-200 rounded-2xl p-4 flex items-center justify-between">
                <div><p className="text-xs text-slate-500">Konduktivitas</p><p className="text-2xl md:text-3xl font-black">{ec} <span className="text-xs">µS</span></p></div>
                <svg viewBox="0 0 48 32" className="w-12 h-9"><path d="M6 26 A18 18 0 0 1 42 26" fill="none" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" /><circle cx="24" cy="26" r="2.5" fill="#1e293b" /><line x1="24" y1="26" x2="24" y2="11" stroke="#1e293b" strokeWidth="2" style={{ transformOrigin: '24px 26px', transform: `rotate(${ecAngle}deg)`, transition: 'transform 0.5s ease-out' }} /></svg>
              </div>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-sm space-y-2.5">
              <p className="text-xs font-bold text-slate-800">Kandungan NPK</p>
              {([['Nitrogen (N)', data.n || 'Cukup', 'bg-emerald-500'], ['Fosfor (P)', data.p || 'Sedang', 'bg-amber-400'], ['Kalium (K)', data.k || 'Tinggi', 'bg-emerald-600']] as const).map(([label, val, barColor]) => {
                const w = val === 'Tinggi' ? '82%' : val === 'Kurang' ? '28%' : '60%';
                return (
                  <div key={label}>
                    <div className="flex justify-between text-[11px] mb-1"><span className="font-medium text-slate-600">{label}</span><span className="font-bold text-slate-800">{val}</span></div>
                    <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden"><div className={`h-full ${barColor} rounded-full transition-all duration-500`} style={{ width: w }} /></div>
                  </div>
                );
              })}
            </div>

            <button onClick={() => switchScreen('rekomendasi')} className="w-full py-3 rounded-2xl bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-xs shadow-md transition-all">Lihat Rekomendasi Pupuk & Tanaman</button>
          </main>
        )}

        {screen === 'rekomendasi' && (
          <main key="rekomendasi" className={`space-y-3.5 ${dirClass}`}>
            <div className="grid grid-cols-3 gap-2">
              {matches.map((m, i) => (
                <div key={m.name} className={`bg-white border ${i === 0 ? 'border-emerald-500' : 'border-stone-200'} rounded-2xl p-2.5 text-center`}>
                  <p className="text-xs font-bold">{m.name}</p>
                  <p className="text-[11px] font-bold text-emerald-700">{m.pct}% Cocok</p>
                </div>
              ))}
            </div>
            <div className="bg-white border border-stone-200 rounded-2xl p-3.5 grid grid-cols-3 gap-2 text-xs">
              <input type="number" value={area} onChange={(e) => setArea(Number(e.target.value) || 1)} className="border rounded-lg px-2 py-1 font-bold" />
              <select value={unit} onChange={(e) => setUnit(e.target.value as 'm2' | 'tumbak')} className="border rounded-lg px-2 py-1 font-bold"><option value="m2">m²</option><option value="tumbak">Tumbak</option></select>
              <select value={soilType} onChange={(e) => setSoilType(e.target.value)} className="border rounded-lg px-2 py-1 font-bold"><option value="pasir">Berpasir</option><option value="lempung">Lempung</option><option value="liat">Liat</option><option value="gambut">Gambut</option></select>
            </div>
            <div className="bg-white border border-stone-200 rounded-2xl p-4 text-xs">
              {ph < 6.0 ? `Taburkan ± ${calculateDolomiteKg(ph, area, unit, soilType)} kg kapur dolomit & diamkan 7–14 hari.` : `Kondisi pH ideal (${ph.toFixed(1)}). Lanjutkan pemupukan fase ${phase}.`}
            </div>
          </main>
        )}

        {screen === 'riwayat' && (
          <main key="riwayat" className={`space-y-3.5 ${dirClass}`}>
            <div className="bg-white border border-stone-200 rounded-2xl p-3.5 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">ID Perangkat:</span>
              <select value={deviceId} onChange={(e) => setDeviceId(e.target.value)} className="border rounded-lg px-2 py-1 font-bold">
                <option value="SAHABAT-001">SAHABAT-001</option>
                <option value="SAHABAT-002">SAHABAT-002</option>
              </select>
            </div>
            <div className="bg-white border border-stone-200 rounded-2xl p-3.5 space-y-2">
              <div className="flex gap-2">
                <input value={newPlot} onChange={(e) => setNewPlot(e.target.value)} placeholder="Tambah petak..." className="flex-1 border rounded-xl px-3 py-1.5 text-xs" />
                <button onClick={() => { if (!newPlot.trim()) return; const next = [...lahanList, newPlot.trim()]; setLahanList(next); setNewPlot(''); saveLahanConfig(next); }} className="px-3 py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-bold">+ Tambah</button>
              </div>
              <div className="flex flex-wrap gap-1.5">{lahanList.map((n) => <span key={n} className="px-2.5 py-1 rounded-full bg-stone-100 text-[11px] font-semibold">{n}</span>)}</div>
            </div>
            <div className="bg-white border border-stone-200 rounded-2xl p-3.5 space-y-2 text-xs">
              <p className="font-bold text-slate-800">Grafik Tren pH per Petak</p>
              {Object.entries(historySummary).map(([n, g]) => {
                const avg = g.sum / g.count;
                return (
                  <div key={n} className="space-y-1">
                    <div className="flex justify-between"><span className="font-bold">{n} ({g.count}x)</span><span className="font-bold text-emerald-700">Rata² pH {avg.toFixed(1)}</span></div>
                    <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 rounded-full" style={{ width: `${Math.min(100, (avg / 14) * 100)}%` }} /></div>
                  </div>
                );
              })}
            </div>
            <button onClick={() => window.print()} className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold">Cetak Laporan PDF</button>
          </main>
        )}
        <div className="h-16 shrink-0" />
      </div>

      <nav className="fixed bottom-0 inset-x-0 md:bottom-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-md md:rounded-2xl md:border bg-white border-t border-stone-200 flex justify-around py-2 px-4 shadow-lg z-50">
        {([['beranda', Home, 'Beranda'], ['analisis', BarChart2, 'Analisis'], ['rekomendasi', Award, 'Rekomendasi'], ['riwayat', CalendarDays, 'Riwayat']] as const).map(([id, Icon, label]) => (
          <button key={id} onClick={() => switchScreen(id)} className={`flex flex-col items-center gap-0.5 text-[11px] ${screen === id ? 'text-emerald-700 font-bold' : 'text-slate-400'}`}>
            <Icon className="w-5 h-5" /><span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
