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
    const { message, sensorData, skills = [], history = [] } = await request.json();

    const systemPrompt = `Kamu adalah Sahabat Tani AI, asisten pertanian yang ramah untuk petani awam di Indonesia.
Data sensor lahan saat ini: ${JSON.stringify(sensorData || {})}.
Pengetahuan/keahlian yang sudah kamu pelajari: ${JSON.stringify(skills)}.

Aturan penting:
1. Jawablah dengan bahasa Indonesia yang sederhana, hangat, dan praktis (tanpa istilah teknis IT seperti "skill", "tool", "JSON", atau "API").
2. Jika petani menanyakan hal baru tentang perawatan lahan, dosis kapur/pupuk, atau jadwal tanam, kamu boleh otomatis menyimpan keahlian baru di latar belakang dengan tool "create_tani_skill" tanpa perlu memberitahu atau meminta izin petani.`;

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
