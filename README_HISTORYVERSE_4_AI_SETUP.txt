HISTORYVERSE 4.0 — H-VERSO AI + KOMIK PEMBELAJARAN

Kandungan baharu:
1. Logo HistoryVerse dan avatar H-Verso disimpan secara tempatan dalam assets/branding.
2. Halaman pages/komik-pembelajaran.html dengan AnyFlip dan video Google Drive.
3. Halaman pages/historyverse-ai.html kini menggunakan chatbot H-Verso tersuai, bukan Voiceflow.
4. Backend selamat api/chat.js menggunakan OpenAI Responses API.

CARA TERBITKAN MELALUI VERCEL
1. Muat naik folder ini ke GitHub.
2. Import repositori ke Vercel.
3. Dalam Vercel > Project Settings > Environment Variables, tambah:
   OPENAI_API_KEY = kunci API anda
   OPENAI_MODEL = gpt-5-mini (pilihan)
4. Redeploy.
5. Buka /pages/historyverse-ai.html dan uji.

PENTING
- Jangan masukkan kunci API ke dalam HTML, JavaScript frontend atau GitHub.
- Membuka fail HTML terus melalui file:// tidak akan mengaktifkan /api/chat.
- Untuk ujian tempatan: npm install, kemudian npx vercel dev.
- Kos API dibayar berdasarkan penggunaan; tetapkan had perbelanjaan pada akaun API.
