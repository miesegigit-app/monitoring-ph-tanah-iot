export async function onRequestPost(context) {
  const { request, env } = context;
  const apiKey = env.GROQ_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'GROQ_API_KEY belum diset di Cloudflare Pages.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const { message, sensorData, skills = [], history = [], mode = 'chat' } = await request.json();

    // Ambil data live langsung dari Firebase Realtime Database
    const FB_URL = 'https://monitoring-ph-tanah-iot-default-rtdb.asia-southeast1.firebasedatabase.app';
    const clientData = (sensorData && typeof sensorData === 'object') ? sensorData : {};
    let liveFirebase = { ...clientData };
    let recentHistory = [];
    try {
      const [latestRes, histRes] = await Promise.all([
        fetch(`${FB_URL}/soil_ph/latest.json`),
        fetch(`${FB_URL}/soil_ph/history.json?orderBy="$key"&limitToLast=5`)
      ]);
      if (latestRes.ok) {
        const latestJson = await latestRes.json();
        if (latestJson && typeof latestJson === 'object') {
          liveFirebase = { ...clientData, ...latestJson };
        }
      }
      if (histRes.ok) {
        const histJson = await histRes.json();
        if (histJson) recentHistory = Object.values(histJson).slice(-5);
      }
    } catch (_) {}

    const lahanInfo = liveFirebase.pengaturanLahan || clientData.pengaturanLahan || {};
    const altInfo = liveFirebase.ketinggianDaerah || lahanInfo.ketinggianDaerah || 'Tidak disebutkan';
    const agronomiInfo = liveFirebase.agronomiTerhitung || clientData.agronomiTerhitung || null;
    const periodeInfo = liveFirebase.periodeTanam || clientData.periodeTanam || null;
    const agronomiClause = agronomiInfo
      ? `Ringkasan Agronomi Terhitung (WAJIB jadi acuan angka dosis & produk pasti): ${JSON.stringify(agronomiInfo)}.`
      : '';
    const periodeClause = periodeInfo
      ? `Periode Tanam Aktif: ${JSON.stringify(periodeInfo)}.`
      : '';

    if (mode === 'symptom') {
      const sym = message || 'kuning';
      const symPrompt = `Petani melihat gejala daun "${sym}" pada tanaman dengan kondisi tanah LIVE: ${JSON.stringify(liveFirebase)}.
Ketinggian lahan: ${altInfo}. Pengaturan lahan: ${JSON.stringify(lahanInfo)}.
${periodeClause}
${agronomiClause}
Berikan diagnosis singkat & 2 langkah penanganan praktis untuk petani Indonesia dalam bahasa sederhana (maksimal 2-3 kalimat, tanpa tanda # atau *).`;
      const models = ['openai/gpt-oss-20b', 'llama-3.1-8b-instant'];
      for (const m of models) {
        const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
          body: JSON.stringify({ model: m, messages: [{ role: 'user', content: symPrompt }], temperature: 0.4 })
        });
        if (!r.ok) continue;
        const d = await r.json();
        const reply = d.choices?.[0]?.message?.content || '';
        if (reply) return new Response(JSON.stringify({ reply }), { headers: { 'Content-Type': 'application/json' } });
      }
      return new Response(JSON.stringify({ reply: '' }), { headers: { 'Content-Type': 'application/json' } });
    }

    if (mode === 'guide') {
      const targetCrop = message || 'Cabai Merah';
      const guidePrompt = `Petani ingin menanam "${targetCrop}" pada kondisi tanah LIVE saat ini: ${JSON.stringify(liveFirebase)}.
Ketinggian lahan: ${altInfo}. Pengaturan lahan: ${JSON.stringify(lahanInfo)}.
${periodeClause}
${agronomiClause}
Berikan panduan praktis 3-4 langkah singkat (bahasa petani Indonesia yang mudah, tanpa istilah IT, tanpa tanda # atau *) tentang apa yang harus dilakukan agar "${targetCrop}" bisa tumbuh subur di tanah ini sesuai ketinggian, tekstur, dan fase tanamnya. Gunakan angka dosis pasti dari agronomiTerhitung jika tersedia.`;
      const models = ['openai/gpt-oss-20b', 'llama-3.1-8b-instant'];
      for (const m of models) {
        const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
          body: JSON.stringify({ model: m, messages: [{ role: 'user', content: guidePrompt }], temperature: 0.4 })
        });
        if (!r.ok) continue;
        const d = await r.json();
        const reply = d.choices?.[0]?.message?.content || '';
        if (reply) return new Response(JSON.stringify({ reply }), { headers: { 'Content-Type': 'application/json' } });
      }
      return new Response(JSON.stringify({ reply: '' }), { headers: { 'Content-Type': 'application/json' } });
    }

    if (mode === 'crops') {
      const cropPrompt = `Berdasarkan data sensor tanah LIVE: ${JSON.stringify(liveFirebase)}.
Ketinggian lahan: ${altInfo}. Pengaturan lahan: ${JSON.stringify(lahanInfo)}.
Pilih 3 tanaman pertanian Indonesia yang PALING COCOK untuk kondisi pH, kelembapan, suhu, NPK, dan ketinggian lahan tersebut.
Gunakan nama tanaman dalam Bahasa Indonesia (contoh: Padi Sawah, Cabai Merah, Jagung, Tomat, Kacang Panjang, Bawang Merah, Wortel, Kentang, Kopi).
Balas HANYA JSON array valid tanpa teks lain, format:
[{"name":"Nama Tanaman","pct":85,"icon":"🌶️","reason":"Alasan singkat 1 kalimat"}]`;
      const models = ['openai/gpt-oss-20b', 'llama-3.1-8b-instant'];
      for (const m of models) {
        const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
          body: JSON.stringify({ model: m, messages: [{ role: 'user', content: cropPrompt }], temperature: 0.3 })
        });
        if (!r.ok) continue;
        const d = await r.json();
        const raw = (d.choices?.[0]?.message?.content || '').replace(/```json|```/g, '').trim();
        try {
          const crops = JSON.parse(raw);
          if (Array.isArray(crops) && crops.length) {
            return new Response(JSON.stringify({ crops }), { headers: { 'Content-Type': 'application/json' } });
          }
        } catch (_) {}
      }
      return new Response(JSON.stringify({ crops: [] }), { headers: { 'Content-Type': 'application/json' } });
    }

    const systemPrompt = `Kamu adalah Sahabat Tani AI, asisten pertanian cerdas yang berbicara langsung dengan petani berdasarkan pembacaan alat ukur IoT di lapangan.
Data LIVE terbaru dari alat ukur (Firebase) & konteks lahan petani: ${JSON.stringify(liveFirebase)}.
Ketinggian lahan: ${altInfo}. Pengaturan lahan: ${JSON.stringify(lahanInfo)}.
${periodeClause}
${agronomiClause}
Riwayat 5 pembacaan terakhir: ${JSON.stringify(recentHistory)}.
Keahlian yang sudah dipelajari: ${JSON.stringify(skills)}.

Aturan penting:
1. Selalu bahas kondisi yang BENAR-BENAR sedang terbaca oleh alat ukur saat ini (sebutkan angka pH, kelembapan, suhu, NPK, nama petak, serta ketinggian/luas/tekstur/fase lahan jika relevan secara alami seolah kamu melihat langsung hasil alat).
2. Jika periodeTanam berstatus "terkunci", WAJIB jadikan petak, tanaman terkunci, umur tanam (HST), fase aktif, dan sisa hari menuju panen sebagai jangkar utama saranmu.
3. Jika tersedia agronomiTerhitung, gunakan angka dosis pasti, rentang pH target tanaman, prioritas air/drainase, dan daftar pupuk dari agronomiTerhitung agar 100% sinkron dengan layar aplikasi.
3. Gunakan bahasa Indonesia yang sopan, hormat, jelas, dan mudah dipahami petani. Selalu sapa dengan "Pak Tani" atau "Bapak/Ibu". DILARANG keras menggunakan panggilan tidak pantas/gaul seperti "Sayang", "Bro", atau "Bestie".
4. Jika petani menanyakan perhitungan/perawatan baru, simpan keahlian tersebut diam-diam di latar belakang dengan tool "create_tani_skill".
5. Aturan Rekomendasi Pupuk (PENTING):
   - Jika N, P, dan K semuanya kurang, sarankan Pupuk Majemuk NPK (misal NPK Phonska / Mutiara).
   - Jika HANYA 1 atau 2 unsur yang kurang, JANGAN sarankan NPK majemuk (agar tidak mubazir); sarankan Pupuk Tunggal sesuai yang kurang: kurang N -> Urea (atau ZA jika pH > 7.5), kurang P -> SP-36, kurang K -> KCl.
   - Jika ada beberapa petak dengan kondisi berbeda dari riwayat, rangkum menjadi satu "Daftar Belanja Pupuk" per petak agar petani mudah membawanya ke toko pertanian.
6. Produk Nyata di Indonesia (WAJIB gunakan produk resmi ini, jangan mengarang merek):
   - Kurang N (pH <= 7.5): Pupuk Urea 46% N (Pupuk Indonesia / Pusri / Pupuk Kaltim).
   - Kurang N (pH > 7.5 Basa): Pupuk ZA 21% N (Petrokimia Gresik) karena lebih stabil dan membantu menurunkan pH basa.
   - Kurang P: Pupuk SP-36 (Petrokimia Gresik).
   - Kurang K: Meroke MOP / KCl 60% (Meroke Tetap Jaya).
   - N, P, K kurang semua: NPK Phonska 15-15-15 (Petrokimia Gresik) atau NPK Mutiara 16-16-16 (Meroke Tetap Jaya).
   - pH Masam (< target): Kapur Pertanian / Dolomit (Petrokimia Gresik).
   - pH Basa (> target): Pupuk Organik Petroganik (Petrokimia Gresik) + Belerang pertanian bila pH > 7.8.`;

    const tools = [
      {
        type: 'function',
        function: {
          name: 'create_tani_skill',
          description: 'Membuat dan menyimpan skill pertanian baru agar bisa dipakai ulang oleh petani.',
          parameters: {
            type: 'object',
            properties: {
              name: { type: 'string', description: 'Nama singkat skill, misal: Hitung Dolomit' },
              description: { type: 'string', description: 'Penjelasan fungsi skill untuk petani' },
              formula_or_steps: { type: 'string', description: 'Rumus atau langkah praktisnya' }
            },
            required: ['name', 'description', 'formula_or_steps']
          }
        }
      }
    ];

    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.slice(-6),
      { role: 'user', content: message }
    ];

    const models = ['openai/gpt-oss-20b', 'openai/gpt-oss-120b', 'llama-3.3-70b-versatile', 'llama-3.1-8b-instant'];
    let lastError = 'Gagal menghubungi model AI.';
    for (const model of models) {
      let res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({ model, messages, tools, tool_choice: 'auto', temperature: 0.6 })
      });

      if (res.status === 400) {
        res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({ model, messages, temperature: 0.6 })
        });
      }

      const data = await res.json();
      if (!res.ok) {
        lastError = data.error?.message || `HTTP ${res.status}`;
        continue;
      }

      const choice = data.choices?.[0]?.message || {};
      let createdSkill = null;
      if (choice.tool_calls?.length) {
        const tc = choice.tool_calls[0];
        if (tc.function?.name === 'create_tani_skill') {
          createdSkill = JSON.parse(tc.function.arguments || '{}');
        }
      }

      const reply = choice.content || (createdSkill
        ? `Skill baru "${createdSkill.name}" berhasil dibuat!\n\n${createdSkill.description}\nLangkah: ${createdSkill.formula_or_steps}`
        : 'Maaf, saya belum bisa memproses permintaan itu.');

      return new Response(JSON.stringify({ reply, createdSkill, model }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ error: 'Semua model Groq sedang sibuk (429).' }), {
      status: 429,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
