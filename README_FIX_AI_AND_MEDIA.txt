HISTORYVERSE 4.1 — H-VERSO AI HYBRID + LAGU PEMBELAJARAN
=========================================================

APA YANG TELAH DIBAIKI
1. Avatar H-Verso telah diganti dengan imej H-Verso-Photoroom yang baharu.
2. H-Verso kini mempunyai dua mod:
   - Mod AI penuh: menggunakan OpenAI API melalui Vercel.
   - Mod sandaran: jawapan asas sejarah tetap berfungsi walaupun API/key/kredit bermasalah.
3. Kesilapan API tidak lagi memaparkan mesej kosong "H-Verso tidak dapat menjawab sekarang".
4. Lagu Pembelajaran ditambah pada halaman utama dan menu.
5. Halaman Lagu Pembelajaran mengandungi:
   - Pembentukan Malaysia
   - Lahirnya Malaysia

PUNCA MASALAH SEBELUM INI
Paparan "H-Verso tidak dapat menjawab sekarang" bermaksud permintaan ke /api/chat gagal.
Punca lazim:
- Folder dibuka terus sebagai fail HTML dan bukan melalui Vercel.
- OPENAI_API_KEY belum ditambah dalam Vercel.
- Akaun OpenAI API belum mempunyai kredit/billing.
- Projek belum di-Redeploy selepas menambah Environment Variable.
- Model yang dipilih tidak tersedia untuk akaun API tersebut.

CARA AKTIFKAN MOD AI PENUH
1. Deploy keseluruhan folder ini ke Vercel.
2. Vercel > Project > Settings > Environment Variables.
3. Tambah OPENAI_API_KEY dan masukkan API key OpenAI anda.
4. Pilihan: tambah OPENAI_MODEL = gpt-5-mini.
5. Pastikan akaun OpenAI Platform mempunyai kredit API. ChatGPT Plus tidak termasuk kredit API.
6. Redeploy projek selepas menyimpan Environment Variable.
7. Buka pages/historyverse-ai.html melalui URL Vercel, bukan dengan double-click fail HTML.

UJIAN
- Jika status menunjukkan "AI aktif", OpenAI API berfungsi.
- Jika status menunjukkan "Mod sandaran", laman masih berfungsi tetapi API tidak tersedia.

KESELAMATAN
Jangan letakkan API key di dalam index.html, hverso-chat.js, GitHub atau Google Sites.
